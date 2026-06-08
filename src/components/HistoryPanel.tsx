import { History, Trash2, Clock, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { HistoryEntry } from "@/hooks/useContentHistory";
import { formatDistanceToNow } from "date-fns";

interface HistoryPanelProps {
  history: HistoryEntry[];
  onSelect: (entry: HistoryEntry) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
  isOpen: boolean;
  onClose: () => void;
}

const HistoryPanel = ({ history, onSelect, onRemove, onClear, isOpen, onClose }: HistoryPanelProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-y-0 right-0 z-50 flex w-[min(100vw,20rem)] flex-col border-l border-border bg-background shadow-2xl animate-in slide-in-from-right duration-300">
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center gap-2">
          <History className="w-5 h-5 text-primary" />
          <h3 className="font-semibold">Content History</h3>
          <span className="text-xs text-muted-foreground">({history.length})</span>
        </div>
        <Button variant="ghost" size="icon" onClick={onClose}>
          <X className="w-4 h-4" />
        </Button>
      </div>

      {history.length === 0 ? (
        <div className="flex-1 flex items-center justify-center p-6 text-center">
          <div>
            <Clock className="w-10 h-10 text-muted-foreground/40 mx-auto mb-3" />
            <p className="text-sm text-muted-foreground">No history yet</p>
            <p className="text-xs text-muted-foreground/60 mt-1">Generated content will appear here</p>
          </div>
        </div>
      ) : (
        <>
          <ScrollArea className="flex-1">
            <div className="p-2 space-y-1">
              {history.map((entry) => (
                <div
                  key={entry.id}
                  className="grid grid-cols-[minmax(0,1fr)_2rem] items-start gap-2 rounded-lg p-3 transition-colors hover:bg-muted/50 cursor-pointer"
                  onClick={() => { onSelect(entry); onClose(); }}
                >
                  <div className="min-w-0 overflow-hidden pr-1">
                    <p className="text-sm font-medium truncate">{entry.topic}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {formatDistanceToNow(new Date(entry.createdAt), { addSuffix: true })}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 shrink-0 justify-self-end text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                    onClick={(e) => { e.stopPropagation(); onRemove(entry.id); }}
                    aria-label={`Delete ${entry.topic} from history`}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </Button>
                </div>
              ))}
            </div>
          </ScrollArea>

          <div className="p-3 border-t border-border">
            <Button variant="outline" size="sm" className="w-full" onClick={onClear}>
              <Trash2 className="w-3.5 h-3.5 mr-2" />
              Clear All History
            </Button>
          </div>
        </>
      )}
    </div>
  );
};

export default HistoryPanel;
