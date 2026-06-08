import { GeneratedContent } from "./contentGenerator";

export function downloadAsPDF(content: GeneratedContent, topic: string) {
  // Create a printable HTML document and trigger print/save as PDF
  const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Content Magic Lab - ${topic}</title>
  <style>
    body { font-family: 'Segoe UI', system-ui, sans-serif; max-width: 800px; margin: 0 auto; padding: 40px 20px; color: #1a1a2e; }
    h1 { color: #6d28d9; border-bottom: 2px solid #6d28d9; padding-bottom: 8px; }
    h2 { color: #4338ca; margin-top: 32px; }
    .section { background: #f8f7ff; border-radius: 12px; padding: 20px; margin: 16px 0; border-left: 4px solid #6d28d9; }
    .tweet { background: #fff; border: 1px solid #e5e7eb; border-radius: 8px; padding: 12px; margin: 8px 0; }
    .hashtags span { display: inline-block; background: #ede9fe; color: #6d28d9; padding: 4px 12px; border-radius: 20px; margin: 4px; font-size: 14px; }
    pre { white-space: pre-wrap; font-family: inherit; margin: 0; }
    .footer { margin-top: 40px; text-align: center; color: #9ca3af; font-size: 12px; }
  </style>
</head>
<body>
  <h1>🚀 Content Magic Lab</h1>
  <p><strong>Topic:</strong> ${topic}</p>

  <h2>🎯 Viral Hook</h2>
  <div class="section"><pre>${content.viralHook}</pre></div>

  <h2>🎬 YouTube Shorts Script</h2>
  <div class="section"><pre>${content.youtubeScript}</pre></div>

  <h2>📸 Instagram Caption</h2>
  <div class="section"><pre>${content.instagramCaption}</pre></div>

  <h2>💼 LinkedIn Post</h2>
  <div class="section"><pre>${content.linkedinPost}</pre></div>

  <h2>🐦 Twitter/X Thread</h2>
  ${content.twitterThread.map((t, i) => `<div class="tweet"><strong>Tweet ${i + 1}:</strong><br><pre>${t}</pre></div>`).join("")}

  <h2>#️⃣ Hashtags</h2>
  <div class="hashtags">${content.hashtags.map((h) => `<span>${h}</span>`).join("")}</div>

  <div class="footer">Generated with Content Magic Lab</div>
</body>
</html>`;

  const blob = new Blob([html], { type: "text/html" });
  const url = URL.createObjectURL(blob);
  const win = window.open(url, "_blank");
  if (win) {
    win.onload = () => {
      win.print();
      URL.revokeObjectURL(url);
    };
  }
}
