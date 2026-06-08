import { useState, useCallback, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Sparkles,
  Search,
  Lightbulb,
  TrendingUp,
  Zap,
  RefreshCw,
  Send,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  X,
  Trash2,
  Clock,
  Flame,
  Target,
  Eye,
  PenTool,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useSavedIdeas } from "@/hooks/useSavedIdeas";
import { notifyGenerationUsageUpdated } from "@/hooks/useGenerationUsage";
import { formatDistanceToNow } from "date-fns";
import Footer from "@/components/Footer";

const categories = [
  {
    id: "tech",
    label: "Technology",
    emoji: "🤖",
    color: "from-blue-500 to-cyan-400",
    description: "AI, SaaS, coding, gadgets",
  },
  {
    id: "finance",
    label: "Finance",
    emoji: "💰",
    color: "from-green-500 to-emerald-400",
    description: "Investing, crypto, money tips",
  },
  {
    id: "health",
    label: "Health & Fitness",
    emoji: "💪",
    color: "from-red-500 to-orange-400",
    description: "Workouts, nutrition, wellness",
  },
  {
    id: "marketing",
    label: "Marketing",
    emoji: "📣",
    color: "from-purple-500 to-pink-400",
    description: "Ads, funnels, copywriting",
  },
  {
    id: "lifestyle",
    label: "Lifestyle",
    emoji: "✨",
    color: "from-yellow-500 to-amber-400",
    description: "Travel, fashion, daily life",
  },
  {
    id: "education",
    label: "Education",
    emoji: "📚",
    color: "from-indigo-500 to-violet-400",
    description: "Learning, courses, skills",
  },
  {
    id: "entertainment",
    label: "Entertainment",
    emoji: "🎬",
    color: "from-pink-500 to-rose-400",
    description: "Movies, music, gaming",
  },
  {
    id: "business",
    label: "Business",
    emoji: "🏢",
    color: "from-slate-500 to-zinc-400",
    description: "Startups, entrepreneurship",
  },
  {
    id: "social_media",
    label: "Social Media",
    emoji: "📱",
    color: "from-sky-500 to-blue-400",
    description: "Growth hacks, algorithms",
  },
  {
    id: "food",
    label: "Food & Cooking",
    emoji: "🍳",
    color: "from-orange-500 to-yellow-400",
    description: "Recipes, reviews, trends",
  },
  {
    id: "motivation",
    label: "Motivation",
    emoji: "🔥",
    color: "from-amber-500 to-red-400",
    description: "Mindset, productivity, habits",
  },
  {
    id: "relationships",
    label: "Relationships",
    emoji: "❤️",
    color: "from-rose-500 to-pink-400",
    description: "Dating, family, communication",
  },
];

interface IdeaResult {
  title: string;
  hook: string;
  whyViral: string;
  platforms: string[];
  difficulty: "Easy" | "Medium" | "Hard";
}

interface GenerationUsagePayload {
  freeGenerationsUsed?: number;
  freeGenerationsRemaining?: number;
  free_generations_used?: number;
  free_generations_remaining?: number;
}

interface IdeaResultsResponse {
  ideas: IdeaResult[];
  _usage?: GenerationUsagePayload;
  error?: string;
  message?: string;
  freeGenerationsUsed?: number;
  freeGenerationsRemaining?: number;
}

const CURRENT_IDEAS_STORAGE_KEY = "contentflow-current-ideas";

interface CurrentIdeasDraft {
  selectedCategory: string | null;
  customTopic: string;
  activeLabel: string;
  ideas: IdeaResult[];
}

function loadCurrentIdeasDraft(): CurrentIdeasDraft | null {
  try {
    const raw = localStorage.getItem(CURRENT_IDEAS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

const difficultyColor = (d: string) => {
  if (d === "Easy") return "text-green-500 bg-green-500/10";
  if (d === "Medium") return "text-yellow-500 bg-yellow-500/10";
  return "text-red-500 bg-red-500/10";
};

const platformEmoji: Record<string, string> = {
  YouTube: "▶️",
  Instagram: "📸",
  TikTok: "🎵",
  Twitter: "🐦",
  LinkedIn: "💼",
  Facebook: "📘",
  Pinterest: "📌",
  Threads: "🧵",
  Podcast: "🎙️",
  Blog: "📝",
};

const HERO_WORDS = ["Viral", "Trending", "Explosive", "Engaging", "Shareable"];

const FLOATING_ICONS = [
  { icon: Flame, x: 10, y: 18, delay: 0, size: 20 },
  { icon: Target, x: 88, y: 14, delay: 0.8, size: 18 },
  { icon: Eye, x: 7, y: 68, delay: 1.6, size: 16 },
  { icon: PenTool, x: 90, y: 62, delay: 2.4, size: 22 },
  { icon: Sparkles, x: 50, y: 6, delay: 0.4, size: 14 },
];

const IdeaFinder = () => {
  const navigate = useNavigate();
  const [initialDraft] = useState(loadCurrentIdeasDraft);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(
    () => initialDraft?.selectedCategory ?? null,
  );
  const [customTopic, setCustomTopic] = useState(
    () => initialDraft?.customTopic ?? "",
  );
  const [activeLabel, setActiveLabel] = useState(
    () => initialDraft?.activeLabel ?? "",
  );
  const [ideas, setIdeas] = useState<IdeaResult[]>(
    () => initialDraft?.ideas ?? [],
  );
  const [loading, setLoading] = useState(false);
  const [revealedCards, setRevealedCards] = useState<Set<number>>(
    () => new Set((initialDraft?.ideas ?? []).map((_, index) => index)),
  );
  const [savedPanelOpen, setSavedPanelOpen] = useState(false);
  const resultsRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const { saved, saveIdea, removeIdea, isSaved, clearAll } = useSavedIdeas();

  const [heroWordIndex, setHeroWordIndex] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (ideas.length === 0) {
      localStorage.removeItem(CURRENT_IDEAS_STORAGE_KEY);
      return;
    }

    const draft: CurrentIdeasDraft = {
      selectedCategory,
      customTopic,
      activeLabel,
      ideas,
    };

    localStorage.setItem(CURRENT_IDEAS_STORAGE_KEY, JSON.stringify(draft));
  }, [activeLabel, customTopic, ideas, selectedCategory]);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsFlipping(true);
      setTimeout(() => {
        setHeroWordIndex((i) => (i + 1) % HERO_WORDS.length);
        setIsFlipping(false);
      }, 400);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  const handleHeroMouseMove = (e: React.MouseEvent) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    setMousePos({
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * 2,
    });
  };

  const fetchIdeas = useCallback(
    async (label: string, description: string) => {
      setLoading(true);
      setIdeas([]);
      setRevealedCards(new Set());
      setActiveLabel(label);

      setTimeout(() => {
        if (resultsRef.current) {
          const yOffset = -80; // height of your navbar (adjust if needed)
          const y =
            resultsRef.current.getBoundingClientRect().top +
            window.pageYOffset +
            yOffset;

          window.scrollTo({ top: y, behavior: "smooth" });
        }
      }, 100);

      try {
        const { data, error } = await supabase.functions.invoke(
          "generate-ideas",
          {
            body: { category: label, description },
          },
        );

        if (error) {
          toast.error(error.message || "Failed to generate ideas");
          setLoading(false);
          return;
        }
        if (data?.error) {
          if (data.error === "FREE_LIMIT_REACHED") {
            notifyGenerationUsageUpdated({
              used: data.freeGenerationsUsed,
              remaining: data.freeGenerationsRemaining,
            });
            toast.error(data.message || "Please buy a plan to continue.");
            navigate("/pricing");
          } else {
            toast.error(data.error);
          }
          setLoading(false);
          return;
        }

        const responseData = data as IdeaResult[] | IdeaResultsResponse;
        const ideasData = Array.isArray(responseData)
          ? responseData
          : responseData.ideas;
        setIdeas(ideasData);
        const usage = Array.isArray(responseData)
          ? undefined
          : responseData._usage;
        const used = usage?.freeGenerationsUsed ?? usage?.free_generations_used;
        const remaining =
          usage?.freeGenerationsRemaining ?? usage?.free_generations_remaining;
        notifyGenerationUsageUpdated(
          Array.isArray(responseData)
            ? { increment: 1 }
            : {
                used,
                remaining,
                increment:
                  used === undefined && remaining === undefined ? 1 : undefined,
              },
        );
        setLoading(false);

        ideasData.forEach((_, i) => {
          setTimeout(() => {
            setRevealedCards((prev) => new Set([...prev, i]));
          }, i * 200);
        });
      } catch {
        toast.error("Something went wrong. Please try again.");
        setLoading(false);
      }
    },
    [navigate],
  );

  const generateFromCategory = useCallback(
    (categoryId: string) => {
      const cat = categories.find((c) => c.id === categoryId);
      if (!cat) return;
      setSelectedCategory(categoryId);
      setCustomTopic("");
      fetchIdeas(cat.label, cat.description);
    },
    [fetchIdeas],
  );

  const generateFromInput = useCallback(() => {
    const topic = customTopic.trim();
    if (!topic) {
      toast.error("Please enter a topic or niche");
      return;
    }
    setSelectedCategory(null);
    fetchIdeas(topic, `Custom topic: ${topic}`);
  }, [customTopic, fetchIdeas]);

  const handleSaveIdea = (idea: IdeaResult) => {
    if (isSaved(idea.title, idea.hook)) {
      toast("Already saved!");
      return;
    }
    saveIdea({ ...idea, category: activeLabel });
    toast.success("Idea saved! 🔖");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <nav className="sticky top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50">
        <div className="container mx-auto px-4 h-16 flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate("/content-generator")}
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="flex items-center gap-2 flex-1">
            <div className="w-8 h-8 rounded-lg gradient-bg flex items-center justify-center">
              <Lightbulb className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-bold text-lg">Viral Idea Finder</span>
          </div>
          <Button
            variant="outline"
            size="sm"
            className="relative"
            onClick={() => setSavedPanelOpen(true)}
          >
            <Bookmark className="w-4 h-4 mr-1.5" />
            Saved
            {saved.length > 0 && (
              <span className="ml-1.5 bg-primary text-primary-foreground text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {saved.length}
              </span>
            )}
          </Button>
        </div>
      </nav>

      {/* Custom Input */}
      <section id="idea-input-section" className="px-4 pb-8 mt-10 ">
        <div className="container mx-auto max-w-3xl">
          <div className=" border rounded-2xl p-6">
            <h2 className="text-lg font-semibold mb-3 flex items-center gap-2">
              <Send className="w-5 h-5 text-primary" />
              Enter Your Topic or Niche
            </h2>
            <p className="text-sm text-muted-foreground mb-4">
              Type any topic, niche, or keyword and get AI-generated viral ideas
              optimized for maximum reach.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                generateFromInput();
              }}
              className="flex gap-3"
            >
              <Input
                value={customTopic}
                onChange={(e) => setCustomTopic(e.target.value)}
                placeholder="e.g. AI productivity tools, vegan meal prep, side hustles for teens..."
                className="flex-1 h-12 text-base rounded-xl border-border/50 bg-background/50"
                disabled={loading}
              />
              <Button
                type="submit"
                disabled={loading || !customTopic.trim()}
                className="h-12 px-6 rounded-xl gradient-bg"
              >
                <Sparkles className="w-4 h-4 mr-2" />
                Generate
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="px-4 pb-12">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
            <Search className="w-5 h-5 text-primary" />
            Or Choose a Category
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {categories.map((cat, i) => (
              <button
                key={cat.id}
                onClick={() => generateFromCategory(cat.id)}
                disabled={loading}
                className={`group relative overflow-hidden rounded-2xl p-4 text-left transition-all duration-300 hover:scale-105 hover:shadow-xl border 
                  ${
                    selectedCategory === cat.id
                      ? "border-primary shadow-lg shadow-primary/20 ring-2 ring-primary/30"
                      : "border-border/50 hover:border-primary/40"
                  }
                  bg-card/80 backdrop-blur-sm`}
                style={{ animationDelay: `${i * 50}ms` }}
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${cat.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                />
                <span className="text-3xl block mb-2">{cat.emoji}</span>
                <p className="text-sm font-semibold leading-tight">
                  {cat.label}
                </p>
                <p className="text-[10px] text-muted-foreground mt-1 line-clamp-1">
                  {cat.description}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      <div ref={resultsRef} />
      {/* Loading */}
      {loading && (
        <section className="px-4 pb-16">
          <div className="container mx-auto max-w-5xl">
            <div className="flex items-center justify-center gap-3 mb-8">
              <RefreshCw className="w-5 h-5 text-primary animate-spin" />
              <span className="text-muted-foreground">
                Generating viral ideas for{" "}
                <span className="font-semibold text-foreground">
                  {activeLabel}
                </span>
                ...
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="border rounded-2xl p-6 h-52 animate-shimmer"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Results */}
      {ideas.length > 0 && !loading && (
        <section className="px-4 pb-20">
          <div className="container mx-auto max-w-5xl">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <TrendingUp className="w-6 h-6 text-primary" />
                <span className="gradient-text">
                  {selectedCategory
                    ? `${categories.find((c) => c.id === selectedCategory)?.emoji} `
                    : "🔍 "}
                  {activeLabel}
                </span>{" "}
                Ideas
              </h2>
              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  selectedCategory
                    ? generateFromCategory(selectedCategory)
                    : generateFromInput()
                }
              >
                <RefreshCw className="w-4 h-4 mr-1" /> Regenerate
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {ideas.map((idea, i) => {
                const alreadySaved = isSaved(idea.title, idea.hook);
                return (
                  <div
                    key={i}
                    className={`group border rounded-2xl p-5 transition-all duration-500 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1 cursor-default  justify-between flex flex-col bg-card/80 backdrop-blur-sm border-border/50
                      ${revealedCards.has(i) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
                    style={{ transitionDelay: `${i * 100}ms` }}
                  >
                    {/* Number badge + bookmark */}
                    <div className="flex items-start justify-between mb-3">
                      <div className="w-8 h-8 rounded-full gradient-bg flex items-center justify-center text-sm font-bold text-primary-foreground shrink-0">
                        {i + 1}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => handleSaveIdea(idea)}
                          className={`p-1.5 rounded-lg transition-all duration-200 ${alreadySaved ? "text-primary bg-primary/10" : "text-muted-foreground hover:text-primary hover:bg-primary/5"}`}
                          title={alreadySaved ? "Saved" : "Save idea"}
                        >
                          {alreadySaved ? (
                            <BookmarkCheck className="w-4 h-4" />
                          ) : (
                            <Bookmark className="w-4 h-4" />
                          )}
                        </button>
                        <span
                          className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${difficultyColor(idea.difficulty)}`}
                        >
                          {idea.difficulty}
                        </span>
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="font-bold text-base mb-2 leading-snug group-hover:text-primary transition-colors">
                      {idea.title}
                    </h3>

                    {/* Hook */}
                    <div className="bg-primary/5 rounded-lg p-3 mb-3 border border-primary/10">
                      <p className="text-xs font-medium text-primary mb-1 flex items-center gap-1">
                        <Sparkles className="w-3 h-3" /> Hook
                      </p>
                      <p className="text-sm text-foreground/80 italic">
                        "{idea.hook}"
                      </p>
                    </div>

                    {/* Why Viral */}
                    <p className="text-xs text-muted-foreground mb-3 leading-relaxed">
                      <span className="font-semibold text-foreground">
                        Why it goes viral:
                      </span>{" "}
                      {idea.whyViral}
                    </p>

                    {/* Platforms */}
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {idea.platforms.map((p) => (
                        <span
                          key={p}
                          className="text-[10px] bg-secondary px-2 py-0.5 rounded-full font-medium flex items-center gap-1"
                        >
                          {platformEmoji[p] || "📌"} {p}
                        </span>
                      ))}
                    </div>

                    {/* Use this idea */}
                    <Button
                      size="sm"
                      className="w-full gradient-bg text-xs mt-auto"
                      onClick={() =>
                        navigate(
                          `/content-generator?idea=${encodeURIComponent(idea.title + " — " + idea.hook)}`,
                        )
                      }
                    >
                      Use This Idea <ArrowRight className="w-3 h-3 ml-1" />
                    </Button>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Saved Ideas Panel */}
      {savedPanelOpen && (
        <div className="fixed inset-y-0 right-0 z-50 w-80 bg-background border-l border-border shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
          <div className="flex items-center justify-between p-4 border-b border-border">
            <div className="flex items-center gap-2">
              <Bookmark className="w-5 h-5 text-primary" />
              <h3 className="font-semibold">Saved Ideas</h3>
              <span className="text-xs text-muted-foreground">
                ({saved.length})
              </span>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSavedPanelOpen(false)}
            >
              <X className="w-4 h-4" />
            </Button>
          </div>

          {saved.length === 0 ? (
            <div className="flex-1 flex items-center justify-center p-6 text-center">
              <div>
                <Bookmark className="w-10 h-10 text-muted-foreground/40 mx-auto mb-3" />
                <p className="text-sm text-muted-foreground">
                  No saved ideas yet
                </p>
                <p className="text-xs text-muted-foreground/60 mt-1">
                  Bookmark ideas to save them here
                </p>
              </div>
            </div>
          ) : (
            <>
              <ScrollArea className="flex-1">
                <div className="p-2 space-y-1">
                  {saved.map((idea) => (
                    <div
                      key={idea.id}
                      className="group p-3 rounded-lg hover:bg-muted/50 transition-colors border"
                    >
                      <div className="flex items-start gap-2">
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium leading-snug">
                            {idea.title}
                          </p>
                          <p className="text-[11px] text-muted-foreground mt-0.5 italic line-clamp-2">
                            "{idea.hook}"
                          </p>
                          <div className="flex items-center gap-2 mt-1.5">
                            <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {formatDistanceToNow(new Date(idea.savedAt), {
                                addSuffix: true,
                              })}
                            </span>
                            <span
                              className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full ${difficultyColor(idea.difficulty)}`}
                            >
                              {idea.difficulty}
                            </span>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="opacity-0 group-hover:opacity-100 h-7 w-7 shrink-0"
                          onClick={() => removeIdea(idea.id)}
                        >
                          <Trash2 className="w-3.5 h-3.5 text-muted-foreground" />
                        </Button>
                      </div>
                      <Button
                        size="sm"
                        variant="outline"
                        className="w-full mt-2 text-xs h-7"
                        onClick={() => {
                          navigate(
                            `/content-generator?idea=${encodeURIComponent(idea.title + " — " + idea.hook)}`,
                          );
                          setSavedPanelOpen(false);
                        }}
                      >
                        Use This Idea <ArrowRight className="w-3 h-3 ml-1" />
                      </Button>
                    </div>
                  ))}
                </div>
              </ScrollArea>

              <div className="p-3 border-t border-border">
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full"
                  onClick={clearAll}
                >
                  <Trash2 className="w-3.5 h-3.5 mr-2" />
                  Clear All Saved
                </Button>
              </div>
            </>
          )}
        </div>
      )}

      {/* Overlay for saved panel */}
      {savedPanelOpen && (
        <div
          className="fixed inset-0 z-40 bg-background/60 backdrop-blur-sm"
          onClick={() => setSavedPanelOpen(false)}
        />
      )}

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default IdeaFinder;
