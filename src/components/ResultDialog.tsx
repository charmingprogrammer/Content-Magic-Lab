import { ReactNode, useState } from "react";
import { Check, Copy, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "sonner";

interface ResultDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  icon: string;
  copyText: string;
  children: ReactNode;
}

const ResultDialog = ({
  open,
  onOpenChange,
  title,
  icon,
  copyText,
  children,
}: ResultDialogProps) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(copyText);
    setCopied(true);
    toast.success("Copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="flex h-[100dvh] max-h-[100dvh] w-screen max-w-none flex-col gap-0 overflow-hidden rounded-none border-0 bg-background p-0 sm:rounded-none [&>button]:hidden">
        <DialogHeader className="shrink-0 border-b border-primary/10 bg-card/90 px-4 py-3 backdrop-blur-xl sm:px-8 sm:py-4">
          <div className="mx-auto flex w-full max-w-5xl items-center gap-3">
            <DialogTitle className="flex min-w-0 flex-1 items-center gap-3 text-left text-base leading-tight sm:text-xl">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg gradient-bg text-2xl text-primary-foreground shadow-sm shadow-primary/25">
                {icon}
              </span>
              <span className="truncate">{title}</span>
            </DialogTitle>

            <div className="flex shrink-0 items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                className="h-10 w-10 rounded-full border-primary/20 bg-background/80 text-foreground shadow-sm backdrop-blur hover:bg-primary/10"
                onClick={handleCopy}
                aria-label={copied ? "Copied" : "Copy result"}
              >
                {copied ? (
                  <Check className="h-4 w-4 text-green-500" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </Button>

              <DialogClose asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className="h-10 w-10 rounded-full border-primary/20 bg-background/80 text-foreground shadow-sm backdrop-blur hover:bg-primary/10"
                  aria-label="Close result dialog"
                >
                  <X className="h-4 w-4" />
                </Button>
              </DialogClose>
            </div>
          </div>
        </DialogHeader>

        <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto bg-[linear-gradient(180deg,hsl(var(--primary)/0.08),hsl(var(--accent)/0.06)_45%,transparent)] px-4 py-6 sm:px-8">
          <div className="mx-auto max-w-5xl rounded-lg border border-border bg-card p-5 shadow-sm sm:p-8">
            {children}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ResultDialog;
