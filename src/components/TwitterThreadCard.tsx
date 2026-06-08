import { useState } from "react";
import { Copy, Check, Maximize2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import ResultDialog from "@/components/ResultDialog";
import { toast } from "sonner";

interface TwitterThreadCardProps {
  tweets: string[];
}

const TwitterThreadCard = ({ tweets }: TwitterThreadCardProps) => {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [open, setOpen] = useState(false);
  const threadText = tweets.join("\n\n---\n\n");

  const handleCopy = (
    text: string,
    index: number,
    event?: React.MouseEvent,
  ) => {
    event?.stopPropagation();
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    toast.success("Tweet copied!");
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const handleCopyAll = (event?: React.MouseEvent) => {
    event?.stopPropagation();
    navigator.clipboard.writeText(threadText);
    toast.success("Full thread copied!");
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
            <span className="text-xl">🐦</span>
            <h3 className="text-lg font-semibold">Twitter/X Thread</h3>
          </div>

          <div className="flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100">
            <Maximize2 className="h-4 w-4 text-muted-foreground" />
            <Button variant="ghost" size="sm" onClick={handleCopyAll}>
              <Copy className="mr-1 h-4 w-4" />
              Copy All
            </Button>
          </div>
        </div>

        <div className="space-y-3">
          {tweets.map((tweet, i) => (
            <div
              key={i}
              className="relative rounded-xl border border-border/50 bg-background/50 p-4 text-sm text-muted-foreground whitespace-pre-wrap group/tweet"
            >
              <div className="absolute right-2 top-2 opacity-0 transition-opacity group-hover/tweet:opacity-100">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7"
                  onClick={(event) => handleCopy(tweet, i, event)}
                >
                  {copiedIndex === i ? (
                    <Check className="h-3.5 w-3.5 text-green-500" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </Button>
              </div>
              {tweet}
            </div>
          ))}
        </div>
      </div>

      <ResultDialog
        open={open}
        onOpenChange={setOpen}
        title="Twitter/X Thread"
        icon="🐦"
        copyText={threadText}
      >
        <div className="space-y-4">
          {tweets.map((tweet, i) => (
            <div
              key={i}
              className="rounded-lg border border-border bg-background p-5"
            >
              <div className="mb-3 text-xs font-semibold uppercase tracking-wide text-primary">
                Tweet {i + 1}
              </div>
              <p className="whitespace-pre-wrap text-base leading-7 text-foreground">
                {tweet}
              </p>
            </div>
          ))}
        </div>
      </ResultDialog>
    </>
  );
};

export default TwitterThreadCard;
