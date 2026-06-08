import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const validGoals = new Set([
  "growth",
  "authority",
  "leads",
  "community",
  "sales",
]);

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { audience, goal, niche, platforms, startDate } = await req.json();

    if (!niche || typeof niche !== "string" || niche.trim().length === 0) {
      return new Response(JSON.stringify({ error: "niche is required" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    if (!validGoals.has(goal)) {
      return new Response(JSON.stringify({ error: "valid goal is required" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    const cleanPlatforms = Array.isArray(platforms) && platforms.length > 0
      ? platforms.join(", ")
      : "Instagram, LinkedIn, YouTube Shorts, X";

    const systemPrompt = `You are a senior social media strategist and content calendar planner.

Create a high-value 30-day content calendar that is trend-aware for 2026 organic content behavior. Do not browse. Infer current trend patterns from platform behavior: short-form retention hooks, educational carousels, founder-led storytelling, AI workflows, objection handling, proof posts, saves/shares, community prompts, search-led topics, and repurposable content series.

Make the calendar specific to the niche, audience, goal, and platforms. Avoid generic topics like "tips for success". Each day must feel publishable.

Return ONLY valid JSON (no markdown, no code fences) with this exact structure:
{
  "title": "Short title for the calendar",
  "items": [
    {
      "day": 1,
      "date": "02 Jun",
      "platform": "LinkedIn",
      "pillar": "Pain point",
      "format": "Text post",
      "topic": "Specific post topic",
      "hook": "Scroll-stopping first line",
      "trendReason": "Why this fits current platform/content trends",
      "captionAngle": "How to frame the caption or script",
      "cta": "Clear CTA",
      "productionChecklist": ["Write the hook", "Add one proof point", "Publish", "Reply to comments"]
    }
  ]
}

Rules:
- Return exactly 30 items.
- Spread posts across the requested platforms.
- Include a balanced mix of pillars: pain point, myth, framework, checklist, proof, story, trend, FAQ, objection, comparison.
- productionChecklist must have 4-6 practical tasks for each post.
- Date format must be "DD MMM" starting from the requested start date.
- Hooks must be concise and specific.
- trendReason must explain the algorithm/audience psychology in one sentence.
- Caption angle must tell the user what to say, not just the topic.`;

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
              content: `Generate a 30-day content calendar.
Niche: ${niche.trim()}
Audience: ${audience?.trim() || "not specified"}
Primary goal: ${goal}
Platforms: ${cleanPlatforms}
Start date: ${startDate || new Date().toISOString().slice(0, 10)}`,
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
    const calendar = JSON.parse(cleaned);

    if (!Array.isArray(calendar.items) || calendar.items.length !== 30) {
      throw new Error("AI returned an invalid calendar");
    }

    return new Response(JSON.stringify(calendar), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("generate-calendar error:", e);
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
