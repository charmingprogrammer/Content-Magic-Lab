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
    const { topic, tone, language } = await req.json();

    if (!topic || typeof topic !== "string" || topic.trim().length === 0) {
      return new Response(JSON.stringify({ error: "topic is required" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    const toneDesc =
      tone === "viral"
        ? "viral, attention-grabbing, Gen-Z style with emojis"
        : tone === "professional"
          ? "professional, data-driven, LinkedIn-style"
          : tone === "hormozi"
            ? "Alex Hormozi-inspired business content style: blunt truth-bomb hook, contrarian diagnosis, short punchy lines, simple frameworks, concrete numbers, proof-driven reasoning, value-equation thinking (dream outcome, perceived likelihood, speed to result, reduced effort), and direct tactical CTA. Do not copy exact phrasing from Alex Hormozi; create original content with a similar strategic structure"
            : "casual, friendly, relatable";

    const langNote =
      language === "hinglish"
        ? "Write the YouTube Shorts Script in Hinglish (a mix of Hindi and English using Roman script)."
        : "Write everything in English.";

    const systemPrompt = `You are a world-class social media content strategist. Generate multi-platform content for a given topic. Your tone should be: ${toneDesc}. ${langNote}

Return ONLY valid JSON (no markdown, no code fences) with this exact structure:
{
  "viralHook": "A single attention-grabbing hook sentence (1-2 lines max)",
  "youtubeScript": "A 30-60 second YouTube Shorts script. IMPORTANT: Each section ([HOOK], [PROBLEM], [SOLUTION], [CTA]) MUST be separated by TWO newlines (blank line between them). Each section should start on its own line with the section label. Never put multiple sections on the same line.",
  "longVideoScript": "A 5-8 minute long-form YouTube video script. Structure it with these sections separated by TWO newlines each: [INTRO/HOOK] (30s attention grabber), [CONTEXT] (1 min background), [MAIN POINT 1] (1-2 min deep dive), [MAIN POINT 2] (1-2 min deep dive), [MAIN POINT 3] (1-2 min deep dive), [RECAP] (30s summary), [CTA] (30s call to action with subscribe/comment). Make it detailed and educational.",
  "blogPost": "A 500-800 word SEO-friendly blog post. Structure with: a compelling title on the first line, then TWO newlines before an engaging introduction paragraph, then separate sections with bold subheadings (use ** around headings), each followed by 1-2 paragraphs. End with a conclusion and call-to-action. Separate each section with TWO newlines.",
  "emailNewsletter": "A ready-to-send email newsletter about the topic. Structure with TWO newlines between sections: a catchy subject line on the first line, then a friendly greeting, then 2-3 content sections with bold headers, key insights or tips, and a clear CTA at the end. Keep it concise (300-500 words), scannable, and engaging. Include a PS line at the very end.",
  "instagramCaption": "An engaging Instagram caption with emojis, CTA, and line breaks",
  "linkedinPost": "A professional LinkedIn post with storytelling format",
  "twitterThread": ["Tweet 1 (thread opener)", "Tweet 2", "Tweet 3", "Tweet 4", "Tweet 5 (CTA)"],
  "hashtags": ["#hashtag1", "#hashtag2", "#hashtag3", "#hashtag4", "#hashtag5", "#hashtag6", "#hashtag7", "#hashtag8", "#hashtag9", "#hashtag10"]
}`;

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
              content: `Generate multi-platform content for: "${topic.trim()}"`,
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
      if (response.status === 402) {
        return new Response(
          JSON.stringify({
            error:
              "AI credits exhausted. Please add funds in Settings → Workspace → Usage.",
          }),
          {
            status: 402,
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

    if (!raw) {
      throw new Error("No content returned from AI");
    }

    // Strip markdown code fences if present
    const cleaned = raw
      .replace(/```json\s*/g, "")
      .replace(/```\s*/g, "")
      .trim();
    const content = JSON.parse(cleaned);

    return new Response(JSON.stringify(content), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("generate-content error:", e);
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
