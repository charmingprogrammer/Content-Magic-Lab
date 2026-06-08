import { useRef, useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import Navbar from "@/components/Navbar";
import GeneratorTool from "@/components/GeneratorTool";
import TrendingTopics from "@/components/TrendingTopics";
import OutputCard from "@/components/OutputCard";
import TwitterThreadCard from "@/components/TwitterThreadCard";
import HashtagsCard from "@/components/HashtagsCard";
import HistoryPanel from "@/components/HistoryPanel";
import { Button } from "@/components/ui/button";
import { GeneratedContent, Tone, Language } from "@/lib/contentGenerator";
import { downloadAsPDF } from "@/lib/pdfExport";
import { Download, ImageIcon } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useContentHistory } from "@/hooks/useContentHistory";
import { notifyGenerationUsageUpdated } from "@/hooks/useGenerationUsage";
import Footer from "@/components/Footer";

const CURRENT_CONTENT_STORAGE_KEY = "contentflow-current-content";

interface CurrentContentDraft {
  topic: string;
  content: GeneratedContent;
}

interface GenerationUsagePayload {
  freeGenerationsUsed?: number;
  freeGenerationsRemaining?: number;
  free_generations_used?: number;
  free_generations_remaining?: number;
}

type GeneratedContentResponse = GeneratedContent & {
  _usage?: GenerationUsagePayload;
};

function loadCurrentContentDraft(): CurrentContentDraft | null {
  try {
    const raw = localStorage.getItem(CURRENT_CONTENT_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

const ContentGenerator = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [initialDraft] = useState(loadCurrentContentDraft);
  const [content, setContent] = useState<GeneratedContent | null>(
    () => initialDraft?.content ?? null,
  );
  const [isLoading, setIsLoading] = useState(false);
  const [currentTopic, setCurrentTopic] = useState(
    () => initialDraft?.topic ?? "",
  );
  const [historyOpen, setHistoryOpen] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState<string | undefined>();
  const generatorRef = useRef<HTMLDivElement>(null);
  const outputRef = useRef<HTMLDivElement>(null);
  const { history, addEntry, removeEntry, clearHistory } = useContentHistory();

  useEffect(() => {
    const idea = searchParams.get("idea");
    if (idea) {
      setSelectedTopic(idea);
      setSearchParams({}, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  useEffect(() => {
    if (!content) {
      localStorage.removeItem(CURRENT_CONTENT_STORAGE_KEY);
      return;
    }

    const draft: CurrentContentDraft = {
      topic: currentTopic,
      content,
    };

    localStorage.setItem(CURRENT_CONTENT_STORAGE_KEY, JSON.stringify(draft));
  }, [content, currentTopic]);

  const handleGenerate = async (
    input: string,
    tone: Tone,
    language: Language,
  ) => {
    setIsLoading(true);
    setCurrentTopic(input);

    setTimeout(() => {
      if (outputRef.current) {
        const yOffset = -80; // height of your navbar (adjust if needed)
        const y =
          outputRef.current.getBoundingClientRect().top +
          window.pageYOffset +
          yOffset;

        window.scrollTo({ top: y, behavior: "smooth" });
      }
    }, 100);

    try {
      const { data, error } = await supabase.functions.invoke(
        "generate-content",
        {
          body: { topic: input, tone, language },
        },
      );

      if (error) {
        console.error("Edge function error:", error);
        toast.error(
          error.message || "Failed to generate content. Please try again.",
        );
        setIsLoading(false);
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
        setIsLoading(false);
        return;
      }

      const { _usage, ...generated } = data as GeneratedContentResponse;
      setContent(generated);
      addEntry(input, generated);
      const used = _usage?.freeGenerationsUsed ?? _usage?.free_generations_used;
      const remaining =
        _usage?.freeGenerationsRemaining ?? _usage?.free_generations_remaining;
      notifyGenerationUsageUpdated({
        used,
        remaining,
        increment:
          used === undefined && remaining === undefined ? 1 : undefined,
      });
      setIsLoading(false);
    } catch (err) {
      console.error("Generation error:", err);
      toast.error("Something went wrong. Please try again.");
      setIsLoading(false);
    }
  };

  const handleDownloadPDF = () => {
    if (!content) return;
    downloadAsPDF(content, currentTopic);
    toast.success("PDF ready to save!");
  };

  const handleSelectHistory = (entry: (typeof history)[0]) => {
    setContent(entry.content);
    setCurrentTopic(entry.topic);
    setTimeout(() => {
      outputRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar
        onToggleHistory={() => setHistoryOpen((o) => !o)}
        historyCount={history.length}
      />

      {/* Generator Section */}
      <section ref={generatorRef} className="py-2 px-4" id="generator">
        <div className="container mx-auto">
          <TrendingTopics
            onSelectTopic={(topic) => {
              setSelectedTopic(topic);

              if (generatorRef.current) {
                const navbarHeight = 90;

                const elementTop =
                  generatorRef.current.getBoundingClientRect().top +
                  window.pageYOffset;

                window.scrollTo({
                  top: elementTop - navbarHeight,
                  behavior: "smooth",
                });
              }
            }}
          />
          <GeneratorTool
            onGenerate={handleGenerate}
            isLoading={isLoading}
            externalInput={selectedTopic ?? (currentTopic || undefined)}
          />
        </div>
      </section>

      {/* Loading shimmer */}
      {isLoading && (
        <section ref={outputRef} className="pb-20 px-4 mt-16">
          <div className="container mx-auto max-w-5xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="border rounded-2xl p-6 h-48 animate-shimmer"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Output Section */}
      {content && !isLoading && (
        <section ref={outputRef} className="pb-20 px-4 mt-16">
          <div className=" mx-auto max-w-5xl">
            <div className="flex items-center justify-center mb-8 flex-wrap gap-4">
              <h2 className="text-2xl md:text-3xl font-bold ">
                <span className="gradient-text">Your Content</span> is Ready ✨
              </h2>
              <div className="flex items-center gap-2">
                {/* Image Post Maker */}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => navigate("/image-post-generator")}
                >
                  <ImageIcon className="w-4 h-4 mr-2" />
                  Image Studio
                </Button>

                <Button variant="outline" onClick={handleDownloadPDF}>
                  <Download className="w-4 h-4 mr-2" />
                  Download PDF
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <OutputCard
                title="Viral Hook"
                icon="🎯"
                content={content.viralHook}
              />
              <OutputCard
                title="Shorts Script"
                icon="🎬"
                content={content.youtubeScript}
              />
              <OutputCard
                title="Long Video Script"
                icon="🎥"
                content={content.longVideoScript}
              />
              <OutputCard
                title="Blog Post"
                icon="📝"
                content={content.blogPost}
              />
              <OutputCard
                title="Email Newsletter"
                icon="📧"
                content={content.emailNewsletter}
              />
              <OutputCard
                title="Instagram Caption"
                icon="📸"
                content={content.instagramCaption}
              />
              <OutputCard
                title="LinkedIn Post"
                icon="💼"
                content={content.linkedinPost}
              />
            </div>

            <div className="mt-6 space-y-6">
              <TwitterThreadCard tweets={content.twitterThread} />
              <HashtagsCard hashtags={content.hashtags} />
            </div>
          </div>
        </section>
      )}

      {/* History Panel */}
      <HistoryPanel
        history={history}
        onSelect={handleSelectHistory}
        onRemove={removeEntry}
        onClear={clearHistory}
        isOpen={historyOpen}
        onClose={() => setHistoryOpen(false)}
      />

      {/* Overlay */}
      {historyOpen && (
        <div
          className="fixed inset-0 z-40 bg-background/60 backdrop-blur-sm"
          onClick={() => setHistoryOpen(false)}
        />
      )}

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default ContentGenerator;
