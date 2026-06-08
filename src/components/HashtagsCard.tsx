import { useState } from "react";
import { Copy, Check, Maximize2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import ResultDialog from "@/components/ResultDialog";
import { toast } from "sonner";

interface HashtagsCardProps {
  hashtags: string[];
}

const HashtagsCard = ({ hashtags }: HashtagsCardProps) => {
  const [copied, setCopied] = useState(false);
  const [open, setOpen] = useState(false);
  const hashtagsText = hashtags.join(" ");

  const handleCopy = (event?: React.MouseEvent) => {
    event?.stopPropagation();
    navigator.clipboard.writeText(hashtagsText);
    setCopied(true);
    toast.success("Hashtags copied!");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <div
        className="cursor-pointer rounded-2xl border p-6 transition-all hover:bg-muted/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 group"
        role="button"
        tabIndex={0}
        onClick={() => setOpen(true)}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            setOpen(true);
          }
        }}
      >
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl">#</span>
            <h3 className="text-lg font-semibold">Hashtags</h3>
          </div>

          <div className="flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100">
            <Maximize2 className="h-4 w-4 text-muted-foreground" />
            <Button variant="ghost" size="sm" onClick={handleCopy}>
              {copied ? (
                <Check className="h-4 w-4 text-green-500" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
            </Button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {hashtags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-primary/10 px-3 py-1.5 text-sm font-medium text-primary"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <ResultDialog
        open={open}
        onOpenChange={setOpen}
        title="Hashtags"
        icon="#"
        copyText={hashtagsText}
      >
        <div className="space-y-6">
          <div className="flex flex-wrap gap-3">
            {hashtags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-base font-medium text-primary"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="rounded-lg border border-border bg-background p-4">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Copy-ready text
            </p>
            <p className="break-words text-base leading-7 text-foreground">
              {hashtagsText}
            </p>
          </div>
        </div>
      </ResultDialog>
    </>
  );
};

export default HashtagsCard;
