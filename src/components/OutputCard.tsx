import { useState } from "react";
import { Copy, Check, Lock, Maximize2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import ResultDialog from "@/components/ResultDialog";
import { toast } from "sonner";

interface OutputCardProps {
  title: string;
  icon: string;
  content: string;
  isProLocked?: boolean;
}

const OutputCard = ({
  title,
  icon,
  content,
  isProLocked = false,
}: OutputCardProps) => {
  const [copied, setCopied] = useState(false);
  const [open, setOpen] = useState(false);

  const handleCopy = (event?: React.MouseEvent) => {
    event?.stopPropagation();
    if (isProLocked) return;

    navigator.clipboard.writeText(content);
    setCopied(true);
    toast.success("Copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleOpen = () => {
    if (isProLocked) return;
    setOpen(true);
  };

  return (
    <>
      <div
        className="group relative cursor-pointer rounded-2xl border border-border bg-card/80 p-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-muted/30 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:p-6"
        role="button"
        tabIndex={isProLocked ? -1 : 0}
        onClick={handleOpen}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            handleOpen();
          }
        }}
      >
        <div className="mb-3 flex items-center justify-between gap-3 sm:mb-4">
          <div className="flex min-w-0 items-center gap-2">
            <span className="shrink-0 text-xl">{icon}</span>
            <h3 className="truncate text-base font-semibold sm:text-lg">
              {title}
            </h3>
          </div>

          {isProLocked ? (
            <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium gradient-bg text-primary-foreground">
              <Lock className="h-3 w-3" />
              PRO
            </span>
          ) : (
            <div className="flex shrink-0 items-center gap-1 opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100">
              <Maximize2 className="hidden h-4 w-4 text-muted-foreground sm:block" />
              <Button variant="ghost" size="sm" onClick={handleCopy}>
                {copied ? (
                  <Check className="h-4 w-4 text-green-500" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </Button>
            </div>
          )}
        </div>

        <div
          className={`line-clamp-[10] whitespace-pre-wrap text-sm leading-7 text-muted-foreground sm:line-clamp-none sm:leading-relaxed ${
            isProLocked ? "pro-blur select-none" : ""
          }`}
        >
          {content}
        </div>

        {isProLocked && (
          <div className="absolute inset-0 flex items-center justify-center rounded-2xl">
            <Button
              variant="hero"
              size="sm"
              onClick={(event) => {
                event.stopPropagation();
                toast.info("Pro upgrade coming soon!");
              }}
            >
              <Lock className="mr-1 h-4 w-4" />
              Unlock with Pro
            </Button>
          </div>
        )}
      </div>

      <ResultDialog
        open={open}
        onOpenChange={setOpen}
        title={title}
        icon={icon}
        copyText={content}
      >
        <article className="whitespace-pre-wrap text-base leading-8 text-foreground sm:text-lg">
          {content}
        </article>
      </ResultDialog>
    </>
  );
};

export default OutputCard;
