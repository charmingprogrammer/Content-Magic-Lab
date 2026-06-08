import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { category, description } = await req.json();

    if (!category) {
      return new Response(JSON.stringify({ error: "category is required" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    const systemPrompt = `You are a viral content strategist and reach optimization expert. Given a category or custom topic, generate 6 unique, creative content ideas that are HIGHLY OPTIMIZED FOR MAXIMUM REACH in 2026.

Focus on:
- Algorithm-friendly formats (hooks in first 3 seconds, engagement bait, share triggers)
- SEO-optimized titles with power words and curiosity gaps
- Topics that tap into current trending conversations and search volume
- Content structures proven to maximize saves, shares, and comments
- Cross-platform repurposing potential for organic growth

Return ONLY valid JSON (no markdown, no code fences) as an array of 6 objects with this exact structure:
[
  {
    "title": "SEO-optimized catchy title with power words (max 80 chars)",
    "hook": "A scroll-stopping opening line engineered to maximize watch time and engagement",
    "whyViral": "1-2 sentences explaining the reach potential — mention algorithm signals, trending factors, or audience psychology",
    "platforms": ["Platform1", "Platform2", "Platform3"],
    "difficulty": "Easy" | "Medium" | "Hard"
  }
]

Platform options: YouTube, Instagram, TikTok, Twitter, LinkedIn, Facebook, Pinterest, Threads, Podcast, Blog.
Difficulty reflects production effort: Easy = phone + text, Medium = basic editing, Hard = professional production.
Make ideas diverse — mix formats (listicles, stories, challenges, tutorials, hot takes, behind-the-scenes). Be specific, trendy, and optimized for discoverability.`;

    const response = await fetch(
      "https://ai.gateway.lovable.dev/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${LOVABLE_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "google/gemini-3-flash-preview",
          messages: [
            { role: "system", content: systemPrompt },
            {
              role: "user",
              content: `Generate 6 viral content ideas for the "${category}" category (${description}).`,
            },
          ],
        }),
      },
    );

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(
          JSON.stringify({
            error: "Rate limit exceeded. Please try again in a moment.",
          }),
          {
            status: 429,
            headers: { ...corsHeaders, "Content-Type": "application/json" },
          },
        );
      }
      const errText = await response.text();
      console.error("AI gateway error:", response.status, errText);
      throw new Error("AI gateway error");
    }

    const data = await response.json();
    const raw = data.choices?.[0]?.message?.content;

    if (!raw) throw new Error("No content returned from AI");

    const cleaned = raw
      .replace(/```json\s*/g, "")
      .replace(/```\s*/g, "")
      .trim();
    const ideas = JSON.parse(cleaned);

    return new Response(JSON.stringify(ideas), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("generate-ideas error:", e);
    return new Response(
      JSON.stringify({
        error: e instanceof Error ? e.message : "Unknown error",
      }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      },
    );
  }
});
