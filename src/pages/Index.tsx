import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  CalendarDays,
  Check,
  FileText,
  Hash,
  Layers3,
  Lightbulb,
  MessageSquareText,
  PenLine,
  Play,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  Wand2,
  Youtube,
} from "lucide-react";
import Footer from "@/components/Footer";
import NavbarLanding from "@/components/NavbarLanding";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useAuth } from "@/hooks/useAuth";
import { useSubscription } from "@/hooks/useSubscription";

const DEMO_VIDEO_URL =
  "https://www.youtube.com/embed/OwPyV4lqZaY?si=LagvLdxu1LudeJ-s";

const contentTypes = [
  "YouTube scripts",
  "Instagram captions",
  "LinkedIn posts",
  "Twitter/X threads",
  "Blog outlines",
  "Viral hooks",
  "Hashtag sets",
  "Newsletter ideas",
  "30-day content calendars",
];

const benefits = [
  {
    icon: Lightbulb,
    title: "Find content ideas faster",
    copy: "Discover niche-specific topics, angles, and hooks before you start writing.",
  },
  {
    icon: PenLine,
    title: "Create platform-ready content",
    copy: "Turn one idea into scripts, captions, posts, blogs, threads, and newsletters.",
  },
  {
    icon: TrendingUp,
    title: "Write for growth",
    copy: "Use stronger openings, clearer positioning, and social-first formats built to earn attention.",
  },
  {
    icon: CalendarDays,
    title: "Plan 30 days by niche",
    copy: "Generate a full month of topics, hooks, formats, platforms, and CTAs from one niche.",
  },
];

const workflow = [
  "Choose a niche, platform, or content goal.",
  "Generate ideas, hooks, outlines, and complete drafts.",
  "Edit, save, export, and publish with less blank-page time.",
];

const audiences = [
  {
    icon: Youtube,
    title: "Creators",
    copy: "Plan videos, hooks, captions, and content series without losing your voice.",
  },
  {
    icon: Target,
    title: "Founders",
    copy: "Turn product knowledge into posts, blogs, newsletters, and trust-building content.",
  },
  {
    icon: Users,
    title: "Agencies",
    copy: "Move from client brief to first draft faster while keeping output structured.",
  },
  {
    icon: BarChart3,
    title: "Marketers",
    copy: "Create SEO and social assets that support awareness, nurture, and conversion.",
  },
];

const proofPoints = [
  ["12 niches", "Idea discovery across creator and business categories."],
  [
    "8 formats",
    "Scripts, blogs, captions, hooks, hashtags, threads, and more.",
  ],
  ["1 workflow", "Research, generate, refine, save, and export in one place."],
];

const faqs = [
  {
    question: "What is Content Magic Lab?",
    answer:
      "Content Magic Lab is an AI content creation SaaS for creators, marketers, founders, and agencies who need fast ideas, hooks, scripts, captions, blogs, hashtags, and social posts.",
  },
  {
    question: "Who is this AI content generator best for?",
    answer:
      "It is built for YouTubers, Instagram creators, LinkedIn creators, small businesses, content marketers, and social media managers who publish often and need a repeatable content workflow.",
  },
  {
    question: "Can I use it for SEO content?",
    answer:
      "Yes. You can use it to plan blog topics, outlines, titles, meta-friendly angles, newsletter ideas, and social posts that support a larger SEO and content marketing strategy.",
  },
  {
    question: "Does it include an idea finder?",
    answer:
      "Yes. The Idea Finder helps you explore content ideas across niches so you can move from research to production quickly.",
  },
];

const setMetaTag = (name: string, content: string, attribute = "name") => {
  let tag = document.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${name}"]`,
  );

  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attribute, name);
    document.head.appendChild(tag);
  }

  tag.setAttribute("content", content);
};

const Index = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { isActive, loading } = useSubscription();

  // Redirect to content generator if user is authenticated with active subscription
  useEffect(() => {
    if (!loading && user && isActive) {
      navigate("/content-generator", { replace: true });
      return;
    }
  }, [user, isActive, loading, navigate]);

  useEffect(() => {
    const title =
      "Content Magic Lab | AI Content Generator for Creators and Marketers";
    const description =
      "Create YouTube scripts, Instagram captions, LinkedIn posts, blogs, hooks, hashtags, and content ideas faster with Content Magic Lab's AI content creation tools.";

    document.title = title;
    setMetaTag("description", description);
    setMetaTag(
      "keywords",
      "AI content generator, content creation tool, YouTube script generator, Instagram caption generator, LinkedIn post generator, blog idea generator, viral hooks generator, hashtag generator",
    );
    setMetaTag("robots", "index, follow");
    setMetaTag("og:title", title, "property");
    setMetaTag("og:description", description, "property");
    setMetaTag("og:type", "website", "property");
    setMetaTag("og:image", "/logo.png", "property");
    setMetaTag("twitter:card", "summary_large_image");
    setMetaTag("twitter:title", title);
    setMetaTag("twitter:description", description);

    const structuredData = {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "Content Magic Lab",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description,
      offers: {
        "@type": "Offer",
        price: "1",
        priceCurrency: "INR",
      },
      featureList: contentTypes,
    };

    let script = document.getElementById("content-magic-lab-schema");
    if (!script) {
      script = document.createElement("script");
      script.id = "content-magic-lab-schema";
      script.setAttribute("type", "application/ld+json");
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(structuredData);
  }, []);

  // Show loading state while checking subscription
  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 rounded-full border-4 border-primary border-t-transparent animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <NavbarLanding />

      <main>
        <section className="relative isolate overflow-hidden border-b border-border/60 bg-[hsl(225_35%_98%)] dark:bg-background">
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(115deg,hsl(189_76%_96%)_0%,hsl(0_0%_100%)_32%,hsl(252_54%_96%)_68%,hsl(218_82%_94%)_100%)] dark:bg-[linear-gradient(115deg,hsl(222_35%_9%)_0%,hsl(240_18%_8%)_45%,hsl(258_32%_12%)_100%)]" />
          <div
            className="absolute inset-0 -z-10 opacity-[0.42] dark:opacity-[0.18]"
            style={{
              backgroundImage:
                "linear-gradient(hsl(var(--foreground) / 0.09) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground) / 0.09) 1px, transparent 1px)",
              backgroundSize: "44px 44px",
              maskImage:
                "linear-gradient(to bottom, black 0%, black 62%, transparent 100%)",
            }}
          />
          <div className="absolute left-1/2 top-0 -z-10 h-full w-[120vw] -translate-x-1/2 skew-y-[-8deg] bg-[linear-gradient(90deg,transparent_0%,hsl(188_86%_52%/0.14)_18%,transparent_36%,hsl(258_80%_58%/0.12)_58%,transparent_78%)] dark:bg-[linear-gradient(90deg,transparent_0%,hsl(188_86%_52%/0.16)_18%,transparent_36%,hsl(258_80%_58%/0.18)_58%,transparent_78%)]" />
          <div className="absolute right-[-12%] top-20 -z-10 hidden h-[72%] w-[58%] rotate-[-7deg] rounded-lg border border-white/70 bg-white/35 shadow-[0_40px_120px_hsl(220_50%_40%/0.18)] backdrop-blur-md dark:border-white/10 dark:bg-white/[0.04] lg:block" />
          <div className="absolute right-[-8%] top-36 -z-10 hidden h-[52%] w-[46%] rotate-[-7deg] overflow-hidden rounded-lg border border-white/70 bg-background/60 shadow-2xl backdrop-blur-xl dark:border-white/10 dark:bg-card/30 lg:block">
            <div className="h-12 border-b border-border/70 bg-card/80" />
            <div className="grid h-full grid-cols-[0.72fr_1fr] gap-5 p-6">
              <div className="space-y-3">
                <div className="h-20 rounded-md bg-primary/10" />
                <div className="h-20 rounded-md bg-cyan-500/10" />
                <div className="h-20 rounded-md bg-foreground/5" />
              </div>
              <div className="space-y-4">
                <div className="h-4 w-3/4 rounded-full bg-foreground/10" />
                <div className="h-4 w-11/12 rounded-full bg-foreground/10" />
                <div className="h-4 w-2/3 rounded-full bg-foreground/10" />
                <div className="mt-8 grid grid-cols-3 gap-3">
                  <div className="h-24 rounded-md bg-primary/10" />
                  <div className="h-24 rounded-md bg-cyan-500/10" />
                  <div className="h-24 rounded-md bg-indigo-500/10" />
                </div>
              </div>
            </div>
          </div>
          <div className="container relative mx-auto grid min-h-[calc(100vh-4rem)] gap-12 px-4 py-16 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:py-20">
            <div className="max-w-3xl">
              <div className="hero-badge-glow animate-rise-in mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-background/80 px-3 py-1 text-sm font-medium text-primary shadow-sm">
                <Sparkles className="h-4 w-4" />
                AI content creation SaaS for faster publishing
              </div>

              <h1 className="animate-rise-in text-4xl font-extrabold leading-tight tracking-normal text-foreground sm:text-5xl lg:text-6xl [animation-delay:90ms]">
                Create SEO blogs, viral hooks, captions, and scripts in minutes.
              </h1>

              <p className="animate-rise-in mt-6 max-w-2xl text-lg leading-8 text-muted-foreground [animation-delay:160ms]">
                Content Magic Lab helps creators, marketers, and founders turn
                one idea into high-quality content for YouTube, Instagram,
                LinkedIn, X, blogs, newsletters, and more.
              </p>

              <div className="animate-rise-in mt-8 flex flex-col gap-3 sm:flex-row [animation-delay:230ms]">
                <Button
                  asChild
                  variant="hero"
                  size="lg"
                  className="h-12 px-7 shadow-[0_18px_45px_hsl(var(--primary)/0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_24px_60px_hsl(var(--primary)/0.38)]"
                >
                  <Link to="/content-generator">
                    Start creating
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="hero-outline"
                  size="lg"
                  className="h-12 bg-background/70 px-7 transition-all duration-300 hover:-translate-y-0.5 hover:bg-background"
                >
                  <Link to="/content-calendar">
                    Plan 30 days
                    <CalendarDays className="h-4 w-4" />
                  </Link>
                </Button>
              </div>

              <div className="animate-rise-in mt-8 grid gap-3 text-sm text-muted-foreground sm:grid-cols-3 [animation-delay:300ms]">
                {["No blank page", "Multi-platform", "Export-ready"].map(
                  (item) => (
                    <div
                      key={item}
                      className="group flex items-center gap-2 rounded-lg border border-transparent px-2 py-1.5 transition-all duration-300 hover:border-primary/20 hover:bg-background/70 hover:text-foreground"
                    >
                      <BadgeCheck className="h-4 w-4 text-primary" />
                      {item}
                    </div>
                  ),
                )}
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-xl">
              <div className="animate-slow-float rounded-lg border border-border bg-card shadow-2xl transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_34px_90px_hsl(225_50%_35%/0.22)]">
                <div className="flex items-center justify-between border-b border-border px-5 py-4">
                  <div className="flex items-center gap-3">
                    <img
                      src="/logo.png"
                      alt="Content Magic Lab logo"
                      className="h-10 w-10 rounded-md object-contain"
                    />
                    <div>
                      <p className="text-sm font-semibold">Content workflow</p>
                      <p className="text-xs text-muted-foreground">
                        Idea to publish-ready draft
                      </p>
                    </div>
                  </div>
                  <div className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                    Live draft
                  </div>
                </div>

                <div className="space-y-4 p-5">
                  <div className="landing-card-hover rounded-lg border border-border bg-background p-4">
                    <div className="mb-3 flex items-center gap-2 text-sm font-semibold">
                      <Lightbulb className="h-4 w-4 text-primary" />
                      Topic idea
                    </div>
                    <p className="text-sm text-muted-foreground">
                      7 AI tools every solo creator should use to publish more
                      consistently.
                    </p>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="landing-card-hover rounded-lg border border-border bg-background p-4">
                      <Youtube className="mb-3 h-5 w-5 text-red-500" />
                      <p className="text-sm font-semibold">YouTube script</p>
                      <p className="mt-2 text-xs leading-5 text-muted-foreground">
                        Hook, intro, sections, CTA, and title ideas.
                      </p>
                    </div>
                    <div className="landing-card-hover rounded-lg border border-border bg-background p-4">
                      <MessageSquareText className="mb-3 h-5 w-5 text-primary" />
                      <p className="text-sm font-semibold">Social captions</p>
                      <p className="mt-2 text-xs leading-5 text-muted-foreground">
                        Instagram, LinkedIn, and X-ready variations.
                      </p>
                    </div>
                  </div>

                  <div className="landing-card-hover rounded-lg border border-primary/20 bg-primary/5 p-4">
                    <div className="mb-3 flex items-center gap-2 text-sm font-semibold">
                      <BarChart3 className="h-4 w-4 text-primary" />
                      SEO content angle
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Target keyword: AI content creation tools. Suggested blog
                      angle: workflow, use cases, and creator productivity.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="px-4 py-16 lg:py-20">
          <div className="container mx-auto">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-semibold uppercase tracking-wider text-primary">
                Built for content growth
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-normal sm:text-4xl">
                One AI content platform for ideation, writing, and publishing.
              </h2>
              <p className="mt-4 text-muted-foreground">
                Replace scattered prompts and messy notes with a focused content
                creation workflow that helps you publish more often.
              </p>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {benefits.map((benefit) => (
                <Card
                  key={benefit.title}
                  className="landing-card-hover group border-border/80"
                >
                  <CardContent className="p-6">
                    <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary transition-all duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground">
                      <benefit.icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-semibold">{benefit.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-muted-foreground">
                      {benefit.copy}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-border/70 bg-secondary/35 px-4 py-16 lg:py-20">
          <div className="container mx-auto grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-primary">
                Content formats
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-normal sm:text-4xl">
                Generate the content your audience is already searching for.
              </h2>
              <p className="mt-4 text-muted-foreground">
                Build a complete content engine from a single topic: educational
                posts, search-friendly blogs, short-form captions, video
                scripts, and promotional copy.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {contentTypes.map((type) => (
                <div
                  key={type}
                  className="landing-card-hover group flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3 text-sm font-medium shadow-sm"
                >
                  <Check className="h-4 w-4 text-primary transition-transform duration-300 group-hover:scale-125" />
                  {type}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden px-4 py-16 lg:py-24">
          <div className="absolute inset-x-0 top-1/2 -z-10 h-64 -translate-y-1/2 bg-[linear-gradient(90deg,transparent,hsl(var(--primary)/0.08),transparent)]" />
          <div className="container mx-auto grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-primary">
                Product demo
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-normal sm:text-4xl">
                Show visitors exactly how fast content gets created.
              </h2>
              <p className="mt-4 text-muted-foreground">
                Add your walkthrough video here to increase trust, explain the
                workflow, and give new users confidence before they sign up.
              </p>
              <div className="mt-7 grid gap-3 text-sm text-muted-foreground sm:grid-cols-2">
                {[
                  "Explain the Idea Finder",
                  "Show script generation",
                  "Highlight export and saving",
                  "End with a pricing CTA",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2"
                  >
                    <Check className="h-4 w-4 text-primary" />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="video-shell relative rounded-lg border border-border bg-card p-3 shadow-2xl">
              <div className="aspect-video overflow-hidden rounded-md border border-border bg-[linear-gradient(135deg,hsl(222_36%_11%),hsl(258_42%_18%),hsl(190_48%_16%))]">
                {DEMO_VIDEO_URL ? (
                  <iframe
                    className="h-full w-full"
                    src={DEMO_VIDEO_URL}
                    title="Content Magic Lab demo video"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                ) : (
                  <div className="flex h-full flex-col items-center justify-center px-6 text-center text-white">
                    <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur">
                      <Play className="ml-1 h-9 w-9 fill-white text-white" />
                    </div>
                    <p className="text-xl font-semibold">Add your demo video</p>
                    <p className="mt-2 max-w-md text-sm leading-6 text-white/72">
                      Put your YouTube, Vimeo, or hosted video embed URL in
                      DEMO_VIDEO_URL at the top of this page.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-border/70 bg-secondary/30 px-4 py-16 lg:py-20">
          <div className="container mx-auto">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-semibold uppercase tracking-wider text-primary">
                Built for every growth role
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-normal sm:text-4xl">
                Useful whether you publish for yourself or for clients.
              </h2>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {audiences.map((audience) => (
                <Card
                  key={audience.title}
                  className="landing-card-hover group border-border/80 bg-card/90"
                >
                  <CardContent className="p-5">
                    <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-lg bg-background text-primary shadow-sm transition-all duration-300 group-hover:-rotate-3 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground">
                      <audience.icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-semibold">{audience.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-muted-foreground">
                      {audience.copy}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 py-16 lg:py-20">
          <div className="container mx-auto grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-primary">
                Why it converts
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-normal sm:text-4xl">
                More useful content means more reasons for customers to find
                you.
              </h2>
              <p className="mt-4 text-muted-foreground">
                Publish search content, social content, and nurture content from
                the same core ideas so every campaign works harder.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {proofPoints.map(([value, copy]) => (
                <div
                  key={value}
                  className="landing-card-hover rounded-lg border border-border bg-card p-5 text-center"
                >
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    {value === "12 niches" ? (
                      <Layers3 className="h-5 w-5" />
                    ) : value === "8 formats" ? (
                      <Wand2 className="h-5 w-5" />
                    ) : (
                      <Sparkles className="h-5 w-5" />
                    )}
                  </div>
                  <p className="text-2xl font-bold gradient-text">{value}</p>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {copy}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 py-16 lg:py-20">
          <div className="container mx-auto grid gap-12 lg:grid-cols-2 lg:items-center">
            <div className="rounded-lg border border-border bg-card p-6 shadow-lg">
              <div className="mb-6 flex items-center gap-3">
                <FileText className="h-6 w-6 text-primary" />
                <div>
                  <p className="font-semibold">Simple publishing workflow</p>
                  <p className="text-sm text-muted-foreground">
                    Research, generate, refine, and publish.
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                {workflow.map((step, index) => (
                  <div key={step} className="flex gap-4">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                      {index + 1}
                    </div>
                    <p className="pt-1 text-sm leading-6 text-muted-foreground">
                      {step}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-primary">
                Customer acquisition
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-normal sm:text-4xl">
                Turn content production into a repeatable growth channel.
              </h2>
              <p className="mt-4 text-muted-foreground">
                Content Magic Lab helps you create the educational, searchable,
                and social content that brings prospects back to your product,
                service, newsletter, or community.
              </p>
              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                {[
                  [
                    "Search demand",
                    "Plan blogs and topics around buyer intent.",
                  ],
                  ["Social reach", "Convert ideas into platform-native posts."],
                  [
                    "Lead nurturing",
                    "Repurpose content into emails and newsletters.",
                  ],
                  ["Creator speed", "Publish more without adding more tools."],
                ].map(([title, copy]) => (
                  <div
                    key={title}
                    className="rounded-lg border border-border p-4"
                  >
                    <p className="font-semibold">{title}</p>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      {copy}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="px-4 py-16">
          <div className="container mx-auto rounded-lg border border-primary/20 bg-primary/5 px-6 py-12 text-center">
            <Hash className="mx-auto mb-4 h-8 w-8 text-primary" />
            <h2 className="mx-auto max-w-3xl text-3xl font-bold tracking-normal sm:text-4xl">
              Start with one idea. Leave with a full content plan.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              Generate ideas, scripts, captions, blogs, hashtags, and hooks for
              just INR 199/month while the launch offer is active.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button asChild variant="hero" size="lg" className="h-12 px-8">
                <Link to="/pricing">View pricing</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="h-12 px-8">
                <Link to="/content-generator">Try generator</Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="px-4 py-16 lg:py-20">
          <div className="container mx-auto max-w-4xl">
            <div className="text-center">
              <p className="text-sm font-semibold uppercase tracking-wider text-primary">
                FAQ
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-normal">
                Questions about Content Magic Lab
              </h2>
            </div>

            <div className="mt-10 space-y-4">
              {faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-lg border border-border bg-card p-5"
                >
                  <h3 className="font-semibold">{faq.question}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
