import { useEffect, useMemo, useRef, useState } from "react";
import {
  Check,
  Copy,
  CopyMinusIcon,
  CopyPlus,
  Download,
  Image as ImageIcon,
  LayoutTemplate,
  Palette,
  RefreshCw,
  Sparkles,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { GeneratedContent } from "@/lib/contentGenerator";
import { toast } from "sonner";

type PlatformId =
  | "instagram-square"
  | "instagram-story"
  | "linkedin"
  | "x"
  | "pinterest"
  | "youtube"
  | "facebook"
  | "twitter-card"
  | "tiktok";

type SourceId =
  | "viralHook"
  | "instagramCaption"
  | "linkedinPost"
  | "twitterThread"
  | "youtubeScript"
  | "blogPost";

type LayoutId =
  | "bold"
  | "quote"
  | "checklist"
  | "centered"
  | "minimal"
  | "sideAccent"
  | "overlay"
  | "stacked"
  | "headlineAccent";

type TextAlign = "left" | "center" | "right";
type TextTransform = "none" | "uppercase" | "capitalize";

type ThemeId =
  | "ink"
  | "sunrise"
  | "mint"
  | "rose"
  | "paper"
  | "ocean"
  | "mono"
  | "violet";

interface ImagePostBuilderProps {
  content: GeneratedContent;
  topic: string;
}

interface PlatformPreset {
  id: PlatformId;
  label: string;
  size: string;
  width: number;
  height: number;
}

interface ThemePreset {
  id: ThemeId;
  label: string;
  swatch: string;
  background: [string, string, string];
  foreground: string;
  muted: string;
  accent: string;
  panel: string;
}

const platforms: PlatformPreset[] = [
  {
    id: "instagram-square",
    label: "Instagram Post",
    size: "1080 x 1080",
    width: 1080,
    height: 1080,
  },
  {
    id: "instagram-story",
    label: "Story / Reel",
    size: "1080 x 1920",
    width: 1080,
    height: 1920,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    size: "1200 x 627",
    width: 1200,
    height: 627,
  },
  {
    id: "x",
    label: "X / Twitter",
    size: "1600 x 900",
    width: 1600,
    height: 900,
  },
  {
    id: "pinterest",
    label: "Pinterest",
    size: "1000 x 1500",
    width: 1000,
    height: 1500,
  },
  {
    id: "youtube",
    label: "YouTube Community",
    size: "1280 x 720",
    width: 1280,
    height: 720,
  },
  {
    id: "facebook",
    label: "Facebook Post",
    size: "1200 x 1200",
    width: 1200,
    height: 1200,
  },
  {
    id: "twitter-card",
    label: "Twitter Card",
    size: "1200 x 675",
    width: 1200,
    height: 675,
  },
  {
    id: "tiktok",
    label: "TikTok Story",
    size: "1080 x 1920",
    width: 1080,
    height: 1920,
  },
];

const sources: { id: SourceId; label: string }[] = [
  { id: "viralHook", label: "Viral Hook" },
  { id: "instagramCaption", label: "Instagram Caption" },
  { id: "linkedinPost", label: "LinkedIn Post" },
  { id: "twitterThread", label: "Tweet Thread" },
  { id: "youtubeScript", label: "YouTube Script" },
  { id: "blogPost", label: "Blog Post" },
];

const layouts: { id: LayoutId; label: string }[] = [
  { id: "bold", label: "Bold Hook" },
  { id: "quote", label: "Quote Card" },
  { id: "checklist", label: "Checklist" },
  { id: "centered", label: "Centered" },
  { id: "minimal", label: "Minimal Editorial" },
  { id: "sideAccent", label: "Side Accent" },
  { id: "overlay", label: "Overlay" },
  { id: "stacked", label: "Stacked" },
  { id: "headlineAccent", label: "Accent Header" },
];

const storageKey = "image-post-builder-v1";

const themes: ThemePreset[] = [
  {
    id: "ink",
    label: "Ink",
    swatch: "linear-gradient(135deg, #111827, #2563eb)",
    background: ["#111827", "#172554", "#020617"],
    foreground: "#f8fafc",
    muted: "#cbd5e1",
    accent: "#60a5fa",
    panel: "rgba(255,255,255,0.1)",
  },
  {
    id: "sunrise",
    label: "Sunrise",
    swatch: "linear-gradient(135deg, #f97316, #facc15)",
    background: ["#fff7ed", "#fef3c7", "#ffffff"],
    foreground: "#111827",
    muted: "#7c2d12",
    accent: "#ea580c",
    panel: "rgba(255,255,255,0.72)",
  },
  {
    id: "mint",
    label: "Mint",
    swatch: "linear-gradient(135deg, #14b8a6, #dcfce7)",
    background: ["#ecfeff", "#dcfce7", "#ffffff"],
    foreground: "#052e2b",
    muted: "#115e59",
    accent: "#0d9488",
    panel: "rgba(255,255,255,0.76)",
  },
  {
    id: "rose",
    label: "Rose",
    swatch: "linear-gradient(135deg, #e11d48, #fbcfe8)",
    background: ["#fff1f2", "#fce7f3", "#ffffff"],
    foreground: "#3f0f1d",
    muted: "#9f1239",
    accent: "#e11d48",
    panel: "rgba(255,255,255,0.74)",
  },
  {
    id: "paper",
    label: "Paper",
    swatch: "linear-gradient(135deg, #fafaf9, #d6d3d1)",
    background: ["#fafaf9", "#f5f5f4", "#e7e5e4"],
    foreground: "#1c1917",
    muted: "#57534e",
    accent: "#78716c",
    panel: "rgba(28,25,23,0.1)",
  },
  {
    id: "ocean",
    label: "Ocean",
    swatch: "linear-gradient(135deg, #075985, #67e8f9)",
    background: ["#082f49", "#0e7490", "#ecfeff"],
    foreground: "#f0fdfa",
    muted: "#cffafe",
    accent: "#67e8f9",
    panel: "rgba(255,255,255,0.16)",
  },
  {
    id: "mono",
    label: "Mono",
    swatch: "linear-gradient(135deg, #030712, #9ca3af)",
    background: ["#030712", "#111827", "#374151"],
    foreground: "#f9fafb",
    muted: "#d1d5db",
    accent: "#e5e7eb",
    panel: "rgba(255,255,255,0.12)",
  },
  {
    id: "violet",
    label: "Violet",
    swatch: "linear-gradient(135deg, #4c1d95, #c4b5fd)",
    background: ["#2e1065", "#4c1d95", "#111827"],
    foreground: "#faf5ff",
    muted: "#ddd6fe",
    accent: "#c4b5fd",
    panel: "rgba(255,255,255,0.12)",
  },
];

function cleanText(value: string): string {
  return value
    .replace(/\[[^\]]+\]/g, " ")
    .replace(/https?:\/\/\S+/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function firstSentences(value: string, maxLength: number): string {
  const text = cleanText(value);
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength).replace(/\s+\S*$/, "")}...`;
}

function transformText(value: string, transform: TextTransform): string {
  if (transform === "uppercase") return value.toUpperCase();
  if (transform === "capitalize")
    return value.replace(/(^|\s)\S/g, (char) => char.toUpperCase());
  return value;
}

function getSourceText(content: GeneratedContent, source: SourceId): string {
  if (source === "twitterThread") return content.twitterThread.join("\n\n");
  return content[source] || content.viralHook;
}

function getPlatformTextLimits(platformId: PlatformId) {
  switch (platformId) {
    case "instagram-story":
    case "tiktok":
      return { headlineMax: 90, bodyMax: 260, headlineLines: 6, bodyLines: 9 };
    case "pinterest":
      return { headlineMax: 100, bodyMax: 280, headlineLines: 7, bodyLines: 10 };
    case "linkedin":
      return { headlineMax: 80, bodyMax: 190, headlineLines: 6, bodyLines: 6 };
    case "x":
    case "twitter-card":
      return { headlineMax: 72, bodyMax: 170, headlineLines: 5, bodyLines: 5 };
    case "youtube":
      return { headlineMax: 76, bodyMax: 180, headlineLines: 6, bodyLines: 6 };
    case "facebook":
      return { headlineMax: 80, bodyMax: 210, headlineLines: 6, bodyLines: 6 };
    default:
      return { headlineMax: 84, bodyMax: 200, headlineLines: 6, bodyLines: 6 };
  }
}

function getDraftFromSource(
  content: GeneratedContent,
  source: SourceId,
  topic: string,
  platformId: PlatformId,
) {
  const sourceText = getSourceText(content, source);
  const limits = getPlatformTextLimits(platformId);
  const fallback = topic || "Your next big idea";

  const headline =
    source === "viralHook"
      ? firstSentences(sourceText, limits.headlineMax)
      : firstSentences(sourceText, limits.headlineMax) || fallback;

  const bodySource =
    source === "viralHook"
      ? content.instagramCaption || content.linkedinPost || sourceText
      : sourceText;

  return {
    headline: headline || fallback,
    body: firstSentences(bodySource, limits.bodyMax),
  };
}

function getChecklistItems(value: string): string[] {
  const cleaned = cleanText(value)
    .replace(/(\d+[).])/g, "|$1")
    .replace(/[->]+/g, "|");

  return cleaned
    .split(/[|.]/)
    .map((item) => item.replace(/^\d+[).]?\s*/, "").trim())
    .filter(Boolean)
    .slice(0, 4);
}

function wrapText(
  context: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let line = "";

  words.forEach((word) => {
    const testLine = line ? `${line} ${word}` : word;
    if (context.measureText(testLine).width <= maxWidth) {
      line = testLine;
      return;
    }

    if (line) lines.push(line);
    line = word;
  });

  if (line) lines.push(line);
  return lines;
}

function drawRoundRect(
  context: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
) {
  context.beginPath();
  context.moveTo(x + radius, y);
  context.lineTo(x + width - radius, y);
  context.quadraticCurveTo(x + width, y, x + width, y + radius);
  context.lineTo(x + width, y + height - radius);
  context.quadraticCurveTo(
    x + width,
    y + height,
    x + width - radius,
    y + height,
  );
  context.lineTo(x + radius, y + height);
  context.quadraticCurveTo(x, y + height, x, y + height - radius);
  context.lineTo(x, y + radius);
  context.quadraticCurveTo(x, y, x + radius, y);
  context.closePath();
}

function drawTextBlock(
  context: CanvasRenderingContext2D,
  lines: string[],
  x: number,
  y: number,
  lineHeight: number,
  maxLines: number,
) {
  lines.slice(0, maxLines).forEach((line, index) => {
    const isLast = index === maxLines - 1 && lines.length > maxLines;
    context.fillText(
      isLast ? `${line.replace(/\s+\S*$/, "")}...` : line,
      x,
      y + index * lineHeight,
    );
  });
}

const ImagePostBuilder = ({ content, topic }: ImagePostBuilderProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  type PageState = {
    id: string;
    platformId: PlatformId;
    sourceId: SourceId;
    layoutId: LayoutId;
    themeId: ThemeId;
    headline: string;
    body: string;
    watermark: string;
    includeHashtags: boolean;
    textAlign: TextAlign;
    textTransform: TextTransform;
    headlineScale: number;
    bodyScale: number;
    headlineColor: string;
    bodyColor: string;
    imageDataUrl?: string | null;
  };

  const makePage = (overrides?: Partial<PageState>): PageState => ({
    id: crypto.randomUUID(),
    platformId: "instagram-square",
    sourceId: "viralHook",
    layoutId: "bold",
    themeId: "ink",
    headline: "",
    body: "",
    watermark: "Content Magic Lab",
    includeHashtags: true,
    textAlign: "left",
    textTransform: "none",
    headlineScale: 1,
    bodyScale: 1,
    headlineColor: "",
    bodyColor: "",
    imageDataUrl: null,
    ...(overrides || {}),
  });

  const [pages, setPages] = useState<PageState[]>(() => {
    try {
      const stored = localStorage.getItem(storageKey);
      if (!stored) return [makePage()];
      const parsed = JSON.parse(stored) as PageState[];
      if (!Array.isArray(parsed)) return [makePage()];
      return parsed.map((page) => ({ ...makePage(), ...page }));
    } catch {
      return [makePage()];
    }
  });

  const [currentPage, setCurrentPage] = useState<number>(() => {
    try {
      const stored = localStorage.getItem(`${storageKey}-current-page`);
      const parsed = Number(stored);
      return Number.isInteger(parsed) && parsed >= 0 ? parsed : 0;
    } catch {
      return 0;
    }
  });

  const [copied, setCopied] = useState(false);

  const currentPlatform = pages[currentPage]
    ? (platforms.find((item) => item.id === pages[currentPage].platformId) ??
      platforms[0])
    : platforms[0];
  const currentTheme = pages[currentPage]
    ? (themes.find((item) => item.id === pages[currentPage].themeId) ??
      themes[0])
    : themes[0];

  const updateCurrentPage = (patch: Partial<PageState>) => {
    setPages((prev) => {
      const next = [...prev];
      next[currentPage] = { ...next[currentPage], ...patch };
      return next;
    });
  };

  const handleSourceChange = (sourceId: SourceId) => {
    setPages((prev) => {
      const next = [...prev];
      const page = next[currentPage];
      const draft = getDraftFromSource(
        content,
        sourceId,
        topic,
        page.platformId,
      );
      next[currentPage] = {
        ...page,
        sourceId,
        headline: draft.headline,
        body: draft.body,
      };
      return next;
    });
  };

  useEffect(() => {
    const page = pages[currentPage];
    const draft = getDraftFromSource(
      content,
      page.sourceId,
      topic,
      page.platformId,
    );
    const updates: Partial<PageState> = {};

    if (!page.headline) updates.headline = draft.headline;
    if (!page.body) updates.body = draft.body;

    if (Object.keys(updates).length > 0) {
      updateCurrentPage(updates);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [content, currentPage, topic]);

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(pages));
    } catch {
      // ignore write errors
    }
  }, [pages]);

  useEffect(() => {
    try {
      localStorage.setItem(`${storageKey}-current-page`, String(currentPage));
    } catch {
      // ignore write errors
    }
  }, [currentPage]);

  useEffect(() => {
    setCurrentPage((prev) => Math.min(prev, pages.length - 1));
  }, [pages.length]);

  const renderPageOnCanvas = async (
    canvas: HTMLCanvasElement,
    page: PageState,
  ) => {
    const context = canvas.getContext("2d");
    if (!context) return;

    const platform =
      platforms.find((p) => p.id === page.platformId) ?? platforms[0];
    const theme = themes.find((t) => t.id === page.themeId) ?? themes[0];
    const { width, height } = platform;
    canvas.width = width;
    canvas.height = height;

    const minSide = Math.min(width, height);
    const margin = Math.round(minSide * 0.085);
    const framePadding = Math.round(minSide * 0.075);
    const maxWidth = width - margin * 2;
    const innerX = margin + framePadding;
    const innerWidth = width - innerX * 2;

    // draw background image if provided
    if (page.imageDataUrl) {
      const img = new Image();
      img.src = page.imageDataUrl;
      await new Promise<void>((res) => {
        img.onload = () => res();
        img.onerror = () => res();
      });
      try {
        context.drawImage(img, 0, 0, width, height);
      } catch {}
    } else {
      const gradient = context.createLinearGradient(0, 0, width, height);
      gradient.addColorStop(0, theme.background[0]);
      gradient.addColorStop(0.56, theme.background[1]);
      gradient.addColorStop(1, theme.background[2]);
      context.fillStyle = gradient;
      context.fillRect(0, 0, width, height);
    }

    // overlay frame
    context.globalAlpha = 0.28;
    context.strokeStyle = theme.accent;
    context.lineWidth = Math.max(2, minSide * 0.006);
    drawRoundRect(context, margin, margin, maxWidth, height - margin * 2, 34);
    context.stroke();
    context.globalAlpha = 1;

    const headlineText = transformText(page.headline, page.textTransform);
    const bodyText = transformText(page.body, page.textTransform);
    const headlineColor = page.headlineColor || theme.foreground;
    const bodyColor = page.bodyColor || theme.muted;

    context.textBaseline = "top";

    const headlineSizeBase =
      page.layoutId === "quote"
        ? minSide * 0.075
        : page.layoutId === "minimal" || page.layoutId === "sideAccent"
          ? minSide * 0.058
          : page.layoutId === "centered"
            ? minSide * 0.064
            : minSide * 0.07;
    const headlineSize = Math.round(headlineSizeBase * page.headlineScale);
    context.font = `800 ${headlineSize}px Inter, Arial, sans-serif`;
    context.fillStyle = headlineColor;
    const headlineLines = wrapText(context, headlineText, innerWidth);

    const bodySize = Math.round(minSide * 0.031 * page.bodyScale);
    const bodyLineHeight = bodySize * 1.48;
    const headlineLineHeight = headlineSize * 1.08;
    const contentX =
      page.textAlign === "right"
        ? width - innerX
        : page.textAlign === "center"
          ? width / 2
          : innerX;
    const contentTop = margin + framePadding * 0.82;
    const platformLimits = getPlatformTextLimits(page.platformId);
    const headlineMaxLines = platformLimits.headlineLines;
    const bodyMaxLines = platformLimits.bodyLines;
    let contentY =
      page.layoutId === "centered"
        ? height * 0.22
        : page.layoutId === "bold"
          ? contentTop + minSide * 0.02
          : page.layoutId === "quote"
            ? contentTop + minSide * 0.07
            : contentTop + minSide * 0.015;

    if (page.layoutId === "centered") {
      context.textAlign = page.textAlign;
      drawTextBlock(
        context,
        headlineLines,
        contentX,
        contentY,
        headlineLineHeight,
        headlineMaxLines,
      );
      contentY +=
        Math.min(headlineLines.length, headlineMaxLines) * headlineLineHeight +
        minSide * 0.055;
      context.fillStyle = bodyColor;
      context.font = `500 ${bodySize}px Inter, Arial, sans-serif`;
      drawTextBlock(
        context,
        wrapText(context, bodyText, innerWidth * 0.86),
        contentX,
        contentY,
        bodyLineHeight,
        bodyMaxLines,
      );
    } else {
      context.textAlign = page.textAlign;
      drawTextBlock(
        context,
        headlineLines,
        contentX,
        contentY,
        headlineLineHeight,
        headlineMaxLines,
      );
      contentY +=
        Math.min(headlineLines.length, headlineMaxLines) * headlineLineHeight +
        minSide * 0.045;
      context.fillStyle = bodyColor;
      context.font = `500 ${bodySize}px Inter, Arial, sans-serif`;
      drawTextBlock(
        context,
        wrapText(context, bodyText, innerWidth),
        contentX,
        contentY,
        bodyLineHeight,
        bodyMaxLines,
      );
    }

    const footerY = height - margin - framePadding * 0.65;
    context.textBaseline = "middle";
    context.fillStyle = theme.muted;
    context.font = `600 ${Math.round(minSide * 0.021)}px Inter, Arial, sans-serif`;
    context.textAlign = "right";
    if (page.watermark?.trim()) {
      context.fillText(page.watermark.trim(), width - innerX, footerY);
    }
    context.textAlign = "left";
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const page = pages[currentPage];
    renderPageOnCanvas(canvas, page);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pages, currentPage]);

  const caption = useMemo(() => {
    const page = pages[currentPage];
    const base = getSourceText(content, page.sourceId);
    const tags = page.includeHashtags
      ? `\n\n${content.hashtags.slice(0, 8).join(" ")}`
      : "";
    return `${base}${tags}`;
  }, [content, pages, currentPage]);

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement("a");
    const fileTopic = (topic || "content-post")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 48);
    link.download = `${fileTopic || "content-post"}-${currentPlatform.id}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
    toast.success("Image post downloaded!");
  };

  const handleCopyCaption = () => {
    navigator.clipboard.writeText(caption);
    setCopied(true);
    toast.success("Caption copied!");
    setTimeout(() => setCopied(false), 1800);
  };

  const handleRefreshText = () => {
    const page = pages[currentPage];
    const draft = getDraftFromSource(
      content,
      page.sourceId,
      topic,
      page.platformId,
    );
    updateCurrentPage({ headline: draft.headline, body: draft.body });
    toast.success("Post text refreshed");
  };

  const handleUploadFile = (file: File | null) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      updateCurrentPage({ imageDataUrl: String(reader.result) });
      toast.success("Image uploaded");
    };
    reader.readAsDataURL(file);
  };

  const handleAddPage = () => {
    setPages((prev) => {
      const next = [...prev, makePage()];
      return next;
    });
    setCurrentPage((i) => i + 1);
  };

  const handleRemovePage = () => {
    setPages((prev) => {
      if (prev.length <= 1) return [makePage()];
      const next = prev.filter((_, idx) => idx !== currentPage);
      return next;
    });
    setCurrentPage((i) => Math.max(0, i - 1));
  };

  const handleDownloadAll = async () => {
    const temp = document.createElement("canvas");
    for (let i = 0; i < pages.length; i++) {
      const p = pages[i];
      await renderPageOnCanvas(temp, p);
      const link = document.createElement("a");
      const fileTopic = (topic || "content-post")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "")
        .slice(0, 48);
      link.download = `${fileTopic || "content-post"}-page-${i + 1}-${p.platformId}.png`;
      link.href = temp.toDataURL("image/png");
      link.click();
      await new Promise((r) => setTimeout(r, 200));
    }
    toast.success("All pages downloaded");
  };

  return (
    <div className="mb-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-border bg-card/80 p-4 shadow-sm backdrop-blur-sm sm:p-6">
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="ml-1">
            <div className="mb-1 flex items-center gap-2 text-sm font-semibold text-primary">
              <ImageIcon className="h-4 w-4" />
              Image Post Studio
            </div>
            <h3 className="text-xl font-bold">
              Turn this result into a platform-ready image
            </h3>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(320px,1.05fr)]">
          <div className="rounded-xl border border-border bg-background p-4 shadow-sm sm:p-5">
            <div className="mb-4">
              <h4 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                Design Settings
              </h4>
              <p className="mt-1 text-sm text-muted-foreground">
                Choose the size, source text, layout, and brand mark for this
                post.
              </p>
            </div>

            <div className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="space-y-2.5">
                  <span className="block text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Platform Size
                  </span>
                  <Select
                    value={pages[currentPage].platformId}
                    onValueChange={(value) =>
                      updateCurrentPage({ platformId: value as PlatformId })
                    }
                  >
                    <SelectTrigger className="h-11 rounded-lg bg-card">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {platforms.map((item) => (
                        <SelectItem key={item.id} value={item.id}>
                          {item.label} - {item.size}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </label>

                <label className="space-y-2.5">
                  <span className="block text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Content Source
                  </span>
                  <Select
                    value={pages[currentPage].sourceId}
                    onValueChange={(value) =>
                      handleSourceChange(value as SourceId)
                    }
                  >
                    <SelectTrigger className="h-11 rounded-lg bg-card">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {sources.map((item) => (
                        <SelectItem key={item.id} value={item.id}>
                          {item.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </label>
              </div>

              <label className="space-y-2.5">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mt-3">
                    Headline
                  </span>
                  <span className="text-xs tabular-nums text-muted-foreground mt-3">
                    {pages[currentPage].headline.length}/140
                  </span>
                </div>
                <Input
                  value={pages[currentPage].headline}
                  onChange={(event) =>
                    updateCurrentPage({ headline: event.target.value })
                  }
                  maxLength={140}
                  className="h-11 rounded-lg bg-card text-base font-medium"
                  placeholder="Write a scroll-stopping headline"
                />
              </label>

              <label className="space-y-2.5">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mt-3">
                    Supporting Text
                  </span>
                  <span className="text-xs tabular-nums text-muted-foreground mt-3">
                    {pages[currentPage].body.length}/360
                  </span>
                </div>
                <Textarea
                  value={pages[currentPage].body}
                  onChange={(event) =>
                    updateCurrentPage({ body: event.target.value })
                  }
                  className="min-h-32 resize-none rounded-lg bg-card text-sm leading-6"
                  maxLength={360}
                  placeholder="Add a short explanation or value point"
                />
              </label>

              <div className="grid gap-3 sm:grid-cols-2">
                <label className="space-y-2.5">
                  <span className="block text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Headline color
                  </span>
                  <input
                    type="color"
                    value={
                      pages[currentPage].headlineColor ||
                      currentTheme.foreground
                    }
                    onChange={(event) =>
                      updateCurrentPage({ headlineColor: event.target.value })
                    }
                    className="h-11 w-full rounded border border-border bg-card p-0"
                  />
                </label>
                <label className="space-y-2.5">
                  <span className="block text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Body color
                  </span>
                  <input
                    type="color"
                    value={pages[currentPage].bodyColor || currentTheme.muted}
                    onChange={(event) =>
                      updateCurrentPage({ bodyColor: event.target.value })
                    }
                    className="h-11 w-full rounded border border-border bg-card p-0"
                  />
                </label>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <label className="space-y-2.5">
                  <span className="block text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Headline size
                  </span>
                  <input
                    type="range"
                    min="0.75"
                    max="1.3"
                    step="0.05"
                    value={pages[currentPage].headlineScale}
                    onChange={(event) =>
                      updateCurrentPage({
                        headlineScale: Number(event.target.value),
                      })
                    }
                    className="w-full"
                  />
                  <div className="text-xs text-muted-foreground">
                    {Math.round(pages[currentPage].headlineScale * 100)}%
                  </div>
                </label>
                <label className="space-y-2.5">
                  <span className="block text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Body size
                  </span>
                  <input
                    type="range"
                    min="0.75"
                    max="1.3"
                    step="0.05"
                    value={pages[currentPage].bodyScale}
                    onChange={(event) =>
                      updateCurrentPage({
                        bodyScale: Number(event.target.value),
                      })
                    }
                    className="w-full"
                  />
                  <div className="text-xs text-muted-foreground">
                    {Math.round(pages[currentPage].bodyScale * 100)}%
                  </div>
                </label>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <label className="space-y-2.5">
                  <span className="block text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Text alignment
                  </span>
                  <Select
                    value={pages[currentPage].textAlign}
                    onValueChange={(value) =>
                      updateCurrentPage({ textAlign: value as TextAlign })
                    }
                  >
                    <SelectTrigger className="h-11 rounded-lg bg-card">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="left">Left</SelectItem>
                      <SelectItem value="center">Center</SelectItem>
                      <SelectItem value="right">Right</SelectItem>
                    </SelectContent>
                  </Select>
                </label>
                <label className="space-y-2.5">
                  <span className="block text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Text transform
                  </span>
                  <Select
                    value={pages[currentPage].textTransform}
                    onValueChange={(value) =>
                      updateCurrentPage({
                        textTransform: value as TextTransform,
                      })
                    }
                  >
                    <SelectTrigger className="h-11 rounded-lg bg-card">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">Normal</SelectItem>
                      <SelectItem value="uppercase">Uppercase</SelectItem>
                      <SelectItem value="capitalize">Capitalize</SelectItem>
                    </SelectContent>
                  </Select>
                </label>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <label className="space-y-2.5">
                  <span className="block text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Layout Style
                  </span>
                  <Select
                    value={pages[currentPage].layoutId}
                    onValueChange={(value) =>
                      updateCurrentPage({ layoutId: value as LayoutId })
                    }
                  >
                    <SelectTrigger className="h-11 rounded-lg bg-card">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {layouts.map((item) => (
                        <SelectItem key={item.id} value={item.id}>
                          {item.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </label>

                <label className="space-y-2.5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      Watermark
                    </span>
                    <span className="text-xs tabular-nums text-muted-foreground">
                      {pages[currentPage].watermark.length}/48
                    </span>
                  </div>
                  <Input
                    value={pages[currentPage].watermark}
                    onChange={(event) =>
                      updateCurrentPage({ watermark: event.target.value })
                    }
                    maxLength={48}
                    placeholder="Your brand name"
                    className="h-11 rounded-lg bg-card"
                  />
                </label>
              </div>
            </div>

            <div className="mt-5 space-y-2">
              <div className="flex items-center gap-2 text-sm font-medium">
                <Palette className="h-4 w-4 text-primary" />
                Theme
              </div>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {themes.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => updateCurrentPage({ themeId: item.id })}
                    className={`flex h-11 items-center gap-2 rounded-lg border px-3 text-sm font-medium transition-colors ${
                      pages[currentPage].themeId === item.id
                        ? "border-primary bg-primary/10"
                        : "border-border hover:bg-muted/60"
                    }`}
                  >
                    <span
                      className="h-5 w-5 rounded-full border"
                      style={{ background: item.swatch }}
                    />
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-muted/35 p-3">
              <label className="flex items-center gap-2 text-sm font-medium">
                <input
                  type="checkbox"
                  checked={pages[currentPage].includeHashtags}
                  onChange={(event) =>
                    updateCurrentPage({ includeHashtags: event.target.checked })
                  }
                  className="h-4 w-4 accent-primary"
                />
                Include hashtags when copying caption
              </label>
              <div className="flex gap-2">
                <Button variant="ghost" size="sm" onClick={handleRefreshText}>
                  <RefreshCw className="mr-2 h-4 w-4" />
                  Refresh Text
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    // duplicate page
                    setPages((prev) => {
                      const copy = [...prev];
                      const newPage = {
                        ...copy[currentPage],
                        id: crypto.randomUUID(),
                      };
                      copy.splice(currentPage + 1, 0, newPage);
                      return copy;
                    });
                    setCurrentPage((i) => i + 1);
                  }}
                >
                  Duplicate
                </Button>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            {/* Image editing tools */}
            <div className="flex items-center gap-2">
              <input
                ref={fileInputRef}
                id="image-upload-input"
                type="file"
                accept="image/*"
                onChange={(e) => handleUploadFile(e.target.files?.[0] ?? null)}
                className="hidden"
              />
              <div className="flex flex-wrap gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => fileInputRef.current?.click()}
                  type="button"
                >
                  <ImageIcon className=" h-4 w-4" />
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => updateCurrentPage({ imageDataUrl: null })}
                  disabled={!pages[currentPage].imageDataUrl}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="sm" onClick={handleAddPage}>
                  <CopyPlus className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleRemovePage()}
                >
                  <CopyMinusIcon className=" h-4 w-4" />
                </Button>
                <Button onClick={handleDownload} variant="hero" size="sm">
                  <Download className="h-4 w-4" />
                </Button>
                <Button variant="hero" size="sm" onClick={handleDownloadAll}>
                  <Download className="mr-2 h-4 w-4" />
                  Download All
                </Button>
              </div>
            </div>
            {/* Page small preview */}
            <div className="mt-0 flex items-center gap-2 overflow-x-auto py-2">
              {pages.map((p, idx) => (
                <div
                  key={p.id}
                  className={`group relative flex-shrink-0 w-20 h-20 rounded-lg border p-0 text-left overflow-hidden transition-shadow ${
                    idx === currentPage
                      ? "ring-2 ring-primary shadow-md"
                      : "hover:shadow-sm"
                  }  ml-1 bg-card`}
                >
                  <button
                    type="button"
                    onClick={() => setCurrentPage(idx)}
                    className="w-full h-full p-2 text-left"
                  >
                    {p.imageDataUrl ? (
                      <img
                        src={p.imageDataUrl}
                        alt={`page-${idx + 1}`}
                        className="w-full h-full object-cover rounded-md"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-xs text-muted-foreground p-2">
                        <div>
                          <div className="text-[11px] mt-1 truncated-text ">
                            {firstSentences(
                              p.headline || p.body || topic || "Preview",
                              12,
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      // remove specific page
                      setPages((prev) => {
                        if (prev.length <= 1) return [makePage()];
                        return prev.filter((_, i) => i !== idx);
                      });
                      setCurrentPage((cur) => {
                        if (idx < cur) return cur - 1;
                        if (idx === cur) return Math.max(0, cur - 1);
                        return cur;
                      });
                      toast.success("Page removed");
                    }}
                    className="absolute top-2 right-2 hidden items-center justify-center rounded-full bg-destructive/30 p-1 text-white group-hover:flex focus:outline-none"
                    aria-label={`Remove page ${idx + 1}`}
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </div>
              ))}
            </div>
            {/* Page preview */}
            <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.24em] text-muted-foreground">
              <LayoutTemplate className="h-3.5 w-3.5" />
              Preview {currentPlatform.size}
            </div>
            <div className="flex min-h-[360px] items-center justify-center rounded-xl border bg-muted/30 p-4">
              <canvas
                ref={canvasRef}
                className="max-h-[560px] w-full rounded-lg object-contain shadow-xl"
                style={{
                  aspectRatio: `${currentPlatform.width} / ${currentPlatform.height}`,
                }}
              />
            </div>
            <div className="flex items-center gap-2 rounded-lg border border-border bg-background p-3 text-sm text-muted-foreground">
              <Sparkles className="h-4 w-4 shrink-0 text-primary" />
              Edit the text, pick a platform size, then download a clean PNG
              ready to post.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImagePostBuilder;
