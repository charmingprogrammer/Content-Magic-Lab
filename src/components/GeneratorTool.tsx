import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Sparkles, Loader2 } from "lucide-react";
import { Tone, Language } from "@/lib/contentGenerator";

interface GeneratorToolProps {
  onGenerate: (input: string, tone: Tone, language: Language) => void;
  isLoading: boolean;
  externalInput?: string;
}

const GeneratorTool = ({
  onGenerate,
  isLoading,
  externalInput,
}: GeneratorToolProps) => {
  const [input, setInput] = useState("");
  const [tone, setTone] = useState<Tone>("viral");
  const [isHinglish, setIsHinglish] = useState(false);

  useEffect(() => {
    if (externalInput) setInput(externalInput);
  }, [externalInput]);

  const handleGenerate = () => {
    if (!input.trim()) return;
    onGenerate(input, tone, isHinglish ? "hinglish" : "english");
  };

  return (
    <div className="mx-auto max-w-3xl rounded-2xl border bg-card/80 p-4 shadow-sm backdrop-blur-sm animate-rise-in sm:p-6 md:p-8">
      <h2 className="mb-1 text-xl font-bold sm:text-2xl">Content Generator</h2>
      <p className="mb-5 text-sm leading-6 text-muted-foreground sm:mb-6">
        Enter a topic, paste a script, or drop a YouTube link
      </p>

      <Textarea
        placeholder="e.g., 'How to grow on LinkedIn in 2024' or paste your script here..."
        className="mb-4 min-h-[132px] resize-none rounded-xl bg-background/70 text-base leading-7 shadow-sm"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <div className="mb-5 flex flex-col gap-4 sm:mb-6 sm:flex-row sm:items-center">
        <div className="flex-1 w-full sm:w-auto">
          <Label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Tone
          </Label>
          <Select value={tone} onValueChange={(v) => setTone(v as Tone)}>
            <SelectTrigger className="h-11 rounded-xl bg-background/70">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="viral">🔥 Viral</SelectItem>
              <SelectItem value="professional">💼 Professional</SelectItem>
              <SelectItem value="casual">😊 Casual</SelectItem>
              <SelectItem value="hormozi">Alex Hormozi Style</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex w-full items-center justify-between rounded-xl border bg-background/60 px-3 py-2.5 sm:w-auto sm:justify-start sm:gap-3 sm:border-0 sm:bg-transparent sm:px-0 sm:pt-6">
          <Switch
            id="hinglish"
            checked={isHinglish}
            onCheckedChange={setIsHinglish}
          />
          <Label htmlFor="hinglish" className="text-sm cursor-pointer">
            Hinglish
          </Label>
        </div>
      </div>

      <Button
        variant="hero"
        size="lg"
        className="w-full rounded-xl py-6 text-base shadow-lg transition-transform active:scale-[0.99]"
        onClick={handleGenerate}
        disabled={!input.trim() || isLoading}
      >
        {isLoading ? (
          <>
            <Loader2 className="w-5 h-5 mr-2 animate-spin" />
            Generating...
          </>
        ) : (
          <>
            <Sparkles className="w-5 h-5 mr-2" />
            Generate Content
          </>
        )}
      </Button>
    </div>
  );
};

export default GeneratorTool;
