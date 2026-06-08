import { useMemo, useState } from "react";
import { ArrowLeft, FileText, Image as ImageIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Footer from "@/components/Footer";
import ImagePostBuilder from "@/components/ImagePostBuilder";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { loadCurrentContentDraft } from "@/lib/currentContentDraft";

const ImagePostGenerator = () => {
  const navigate = useNavigate();
  const [draft] = useState(loadCurrentContentDraft);

  const sourceLabel = useMemo(() => {
    if (!draft?.topic) return "Latest generated content";
    return draft.topic.length > 90
      ? `${draft.topic.slice(0, 90)}...`
      : draft.topic;
  }, [draft?.topic]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-8">
        <div className=" mx-auto max-w-7xl">
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <Button
                variant="outline"
                size="sm"
                className="ml-8"
                onClick={() => navigate("/content-generator")}
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Content
              </Button>
            </div>
          </div>

          {draft ? (
            <ImagePostBuilder content={draft.content} topic={draft.topic} />
          ) : (
            <div className="flex min-h-[420px] items-center justify-center rounded-2xl border bg-card/70 p-6 text-center">
              <div className="max-w-md">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
                  <ImageIcon className="h-7 w-7 text-primary" />
                </div>
                <h2 className="text-xl font-bold">Generate content first</h2>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  The image tool uses your latest generated result to create
                  platform-sized PNG posts.
                </p>
                <Button
                  className="gradient-bg mt-5"
                  onClick={() => navigate("/content-generator")}
                >
                  Create Content
                </Button>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ImagePostGenerator;
