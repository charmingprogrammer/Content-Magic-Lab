import { useEffect, useMemo, useState, useRef } from "react";
import {
  ArrowLeft,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  Loader2,
  Save,
  Sparkles,
  Trash2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { supabase } from "@/integrations/supabase/client";
import {
  CalendarGoal,
  ContentCalendarItem,
  SavedContentCalendar,
  calendarToCsv,
  calendarToMarkdown,
  getChecklistKey,
} from "@/lib/contentCalendar";
import { toast } from "sonner";

const STORAGE_KEY = "content-magic-saved-calendars";

const platformOptions = [
  "Instagram",
  "LinkedIn",
  "YouTube Shorts",
  "X",
  "Blog",
  "Newsletter",
];

const today = new Date().toISOString().slice(0, 10);

const generationSteps = [
  "Reading your niche and audience signals",
  "Mapping topics across the next 30 days",
  "Matching platforms, formats, hooks, and CTAs",
  "Building production checklists for each post",
];

interface GenerateCalendarResponse {
  error?: string;
  items?: ContentCalendarItem[];
  title?: string;
}

const loadSavedCalendars = (): SavedContentCalendar[] => {
  if (typeof window === "undefined") return [];

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const saveCalendars = (calendars: SavedContentCalendar[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(calendars.slice(0, 8)));
};

const ContentCalendar = () => {
  const navigate = useNavigate();
  const initialSavedCalendars = useMemo(() => loadSavedCalendars(), []);
  const initialActiveCalendar = initialSavedCalendars[0] ?? null;
  const [niche, setNiche] = useState(initialActiveCalendar?.niche ?? "");
  const [audience, setAudience] = useState(
    initialActiveCalendar?.audience ?? "",
  );
  const [goal, setGoal] = useState<CalendarGoal>(
    initialActiveCalendar?.goal ?? "growth",
  );
  const [startDate, setStartDate] = useState(
    initialActiveCalendar?.startDate ?? today,
  );
  const [platforms, setPlatforms] = useState([
    ...(initialActiveCalendar?.platforms ?? [
      "Instagram",
      "LinkedIn",
      "YouTube Shorts",
      "X",
    ]),
  ]);
  const [savedCalendars, setSavedCalendars] = useState(initialSavedCalendars);
  const [activeCalendar, setActiveCalendar] =
    useState<SavedContentCalendar | null>(initialActiveCalendar);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationStep, setGenerationStep] = useState(0);
  const [showSaved, setShowSaved] = useState(true);
  const generatingRef = useRef<HTMLDivElement | null>(null);
  const [showSavedPanel, setShowSavedPanel] = useState(false);

  useEffect(() => {
    saveCalendars(savedCalendars);
  }, [savedCalendars]);

  useEffect(() => {
    if (!isGenerating) {
      setGenerationStep(0);
      return;
    }

    const interval = window.setInterval(() => {
      setGenerationStep((current) => (current + 1) % generationSteps.length);
    }, 1800);

    return () => window.clearInterval(interval);
  }, [isGenerating]);

  useEffect(() => {
    if (!isGenerating) return;
    // scroll the generating container into view and offset for sticky navbar
    requestAnimationFrame(() => {
      const el = generatingRef?.current;
      if (el && typeof el.scrollIntoView === "function") {
        // give it some top margin to avoid the sticky navbar
        el.style.scrollMarginTop = "4rem";
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  }, [isGenerating]);

  const completedCount = useMemo(() => {
    if (!activeCalendar) return 0;
    return Object.values(activeCalendar.progress).filter(Boolean).length;
  }, [activeCalendar]);

  const totalChecklistCount = useMemo(() => {
    if (!activeCalendar) return 0;
    return activeCalendar.items.reduce(
      (total, item) => total + item.productionChecklist.length,
      0,
    );
  }, [activeCalendar]);

  const togglePlatform = (platform: string) => {
    setPlatforms((current) =>
      current.includes(platform)
        ? current.filter((item) => item !== platform)
        : [...current, platform],
    );
  };

  const persistActiveCalendar = (calendar: SavedContentCalendar) => {
    setActiveCalendar(calendar);
    setSavedCalendars((current) => {
      const withoutCurrent = current.filter((item) => item.id !== calendar.id);
      return [calendar, ...withoutCurrent];
    });
  };

  const handleGenerate = async () => {
    if (!niche.trim()) {
      toast.error("Please enter a niche first");
      return;
    }

    setIsGenerating(true);
    try {
      const { data, error } =
        await supabase.functions.invoke<GenerateCalendarResponse>(
          "generate-calendar",
          {
            body: {
              audience,
              goal,
              niche,
              platforms,
              startDate,
            },
          },
        );

      if (error) throw error;
      if (data?.error) throw new Error(data.error);
      if (!data?.items || data.items.length !== 30) {
        throw new Error("The AI did not return a complete 30-day calendar");
      }

      const nextCalendar: SavedContentCalendar = {
        audience,
        createdAt: new Date().toISOString(),
        goal,
        id: crypto.randomUUID(),
        items: data.items,
        niche: niche.trim(),
        platforms,
        progress: {},
        startDate,
        title: data.title || `${niche.trim()} 30-day content calendar`,
      };

      persistActiveCalendar(nextCalendar);
      toast.success("AI calendar generated and saved!");
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Could not generate the calendar. Please try again.",
      );
    } finally {
      setIsGenerating(false);
    }
  };

  const handleLoadSaved = (calendar: SavedContentCalendar) => {
    setActiveCalendar(calendar);
    setNiche(calendar.niche);
    setAudience(calendar.audience);
    setGoal(calendar.goal);
    setPlatforms(calendar.platforms);
    setStartDate(calendar.startDate);
  };

  const handleRemoveSaved = (calendarId: string) => {
    setSavedCalendars((current) => {
      const nextCalendars = current.filter((item) => item.id !== calendarId);

      if (activeCalendar?.id === calendarId) {
        const nextActiveCalendar = nextCalendars[0] ?? null;
        setActiveCalendar(nextActiveCalendar);

        if (nextActiveCalendar) {
          setNiche(nextActiveCalendar.niche);
          setAudience(nextActiveCalendar.audience);
          setGoal(nextActiveCalendar.goal);
          setPlatforms(nextActiveCalendar.platforms);
          setStartDate(nextActiveCalendar.startDate);
        } else {
          setNiche("");
          setAudience("");
          setGoal("growth");
          setPlatforms(["Instagram", "LinkedIn", "YouTube Shorts", "X"]);
          setStartDate(today);
        }
      }

      return nextCalendars;
    });

    toast.success("Saved calendar removed");
  };

  const handleTopicClick = (topic: string) => {
    navigate(`/content-generator?idea=${encodeURIComponent(topic)}`);
  };

  const handleChecklistChange = (
    day: number,
    index: number,
    checked: boolean,
  ) => {
    if (!activeCalendar) return;

    const nextCalendar = {
      ...activeCalendar,
      progress: {
        ...activeCalendar.progress,
        [getChecklistKey(day, index)]: checked,
      },
    };

    persistActiveCalendar(nextCalendar);
  };

  const handleCopy = async () => {
    if (!activeCalendar) return;
    await navigator.clipboard.writeText(
      calendarToMarkdown(activeCalendar.items),
    );
    toast.success("Calendar copied to clipboard");
  };

  const handleDownload = () => {
    if (!activeCalendar) return;

    const blob = new Blob([calendarToCsv(activeCalendar.items)], {
      type: "text/csv;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${activeCalendar.niche || "content"}-30-day-calendar.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="px-4 py-8 sm:py-10">
        <div className=" mx-auto max-w-7xl">
          <Button
            variant="ghost"
            size="sm"
            className="mb-6 gap-2 px-0 text-muted-foreground hover:bg-transparent hover:text-foreground"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>

          <div className="mb-8 grid gap-6 lg:grid-cols-[1fr_28rem] lg:items-end">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                <CalendarDays className="h-4 w-4" />
                AI trend-aware content calendar
              </div>
              <h1 className="max-w-3xl text-3xl font-bold tracking-normal sm:text-4xl md:text-5xl">
                Generate a complete 30-day calendar for your niche.
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
                The AI plans daily topics, hooks, trend reasons, caption angles,
                CTAs, and production checklists. Every calendar is saved for
                future use.
              </p>
            </div>

            <div className="rounded-lg border border-primary/15 bg-card/80 p-4 shadow-sm">
              <div className="grid grid-cols-3 gap-3 text-center">
                {[
                  ["AI", "planned"],
                  ["30", "days"],
                  [`${completedCount}/${totalChecklistCount}`, "done"],
                ].map(([value, label]) => (
                  <div key={label} className="rounded-md bg-background p-3">
                    <p className="text-2xl font-bold gradient-text">{value}</p>
                    <p className="text-xs text-muted-foreground">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div
            className={`grid gap-6 ${showSaved ? "lg:grid-cols-[24rem_1fr]" : "lg:grid-cols-1"}`}
          >
            {showSaved ? (
              <aside className="space-y-4 sticky top-16 self-start rounded-lg">
                <Card className="rounded-lg border-border/80">
                  <CardContent className="space-y-5 p-5">
                    <div>
                      <Label htmlFor="niche">Niche</Label>
                      <Input
                        id="niche"
                        className="mt-2 h-11 rounded-lg bg-background"
                        placeholder="e.g. fitness coaches, real estate, skincare"
                        value={niche}
                        onChange={(event) => setNiche(event.target.value)}
                      />
                    </div>

                    <div>
                      <Label htmlFor="audience">Audience</Label>
                      <Input
                        id="audience"
                        className="mt-2 h-11 rounded-lg bg-background"
                        placeholder="e.g. busy founders, new moms, students"
                        value={audience}
                        onChange={(event) => setAudience(event.target.value)}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <Label>Goal</Label>
                        <Select
                          value={goal}
                          onValueChange={(value) =>
                            setGoal(value as CalendarGoal)
                          }
                        >
                          <SelectTrigger className="mt-2 h-11 rounded-lg bg-background">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="growth">Growth</SelectItem>
                            <SelectItem value="authority">Authority</SelectItem>
                            <SelectItem value="leads">Leads</SelectItem>
                            <SelectItem value="community">Community</SelectItem>
                            <SelectItem value="sales">Sales</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label htmlFor="start-date">Start</Label>
                        <div className="relative mt-2 flex h-11 items-center gap-2 rounded-lg border border-input bg-background px-3 text-sm shadow-sm focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2">
                          <CalendarDays className="h-4 w-4 text-primary" />
                          <span className="min-w-0 flex-1 truncate font-medium">
                            {new Intl.DateTimeFormat("en", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            }).format(new Date(`${startDate}T00:00:00`))}
                          </span>
                          <Input
                            id="start-date"
                            type="date"
                            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                            value={startDate}
                            min={today}
                            onChange={(event) =>
                              setStartDate(event.target.value)
                            }
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <Label>Platforms</Label>
                      <div className="mt-2 grid grid-cols-2 gap-2">
                        {platformOptions.map((platform) => {
                          const selected = platforms.includes(platform);

                          return (
                            <button
                              key={platform}
                              type="button"
                              onClick={() => togglePlatform(platform)}
                              className={`flex min-h-10 items-center justify-between rounded-lg border px-3 text-left text-sm transition ${
                                selected
                                  ? "border-primary bg-primary/10 text-primary"
                                  : "border-border bg-background text-muted-foreground hover:border-primary/40"
                              }`}
                            >
                              <span className="truncate">{platform}</span>
                              {selected && (
                                <Check className="h-4 w-4 shrink-0" />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <Button
                      variant="hero"
                      size="lg"
                      className="h-12 w-full rounded-lg text-base"
                      onClick={handleGenerate}
                      disabled={isGenerating}
                    >
                      {isGenerating ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Generating with AI...
                        </>
                      ) : (
                        <>
                          <Sparkles className="h-4 w-4" />
                          Generate AI Calendar
                        </>
                      )}
                    </Button>
                  </CardContent>
                </Card>

                {/* Saved calendars moved to right-side panel */}
              </aside>
            ) : null}

            {!showSaved && (
              <div className="fixed left-4 top-16 z-40">
                <Button
                  variant="default"
                  size="sm"
                  onClick={() => setShowSaved(true)}
                  aria-label="Show saved calendars"
                >
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            )}

            {/* Saved calendars panel trigger moved next to calendar/table tabs */}

            <section className="min-w-0">
              {isGenerating ? (
                <div
                  ref={generatingRef}
                  className="rounded-lg border border-primary/25 bg-card p-6 shadow-sm"
                  style={{ scrollMarginTop: "4rem" }}
                >
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                        <Loader2 className="h-4 w-4 animate-spin" />
                        AI is building your calendar
                      </div>
                      <h2 className="text-2xl font-semibold">
                        {generationSteps[generationStep]}
                      </h2>
                      <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
                        Keep this tab open. Your newest generated calendar will
                        appear here automatically and stay saved at the top.
                      </p>
                    </div>
                    <div className="grid min-w-48 grid-cols-2 gap-2 text-center">
                      {["Topics", "Hooks", "CTAs", "Tasks"].map((label) => (
                        <div
                          key={label}
                          className="rounded-md border border-primary/15 bg-primary/5 p-3"
                        >
                          <Sparkles className="mx-auto mb-1 h-4 w-4 text-primary" />
                          <p className="text-xs font-medium text-muted-foreground">
                            {label}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    {Array.from({ length: 6 }).map((_, index) => (
                      <div
                        key={index}
                        className="h-32 rounded-lg border border-border bg-muted/40 p-4"
                      >
                        <div className="mb-3 h-3 w-24 animate-shimmer rounded-full" />
                        <div className="mb-2 h-4 w-3/4 animate-shimmer rounded-full" />
                        <div className="h-3 w-full animate-shimmer rounded-full" />
                        <div className="mt-2 h-3 w-2/3 animate-shimmer rounded-full" />
                      </div>
                    ))}
                  </div>
                </div>
              ) : activeCalendar ? (
                <div className="space-y-4">
                  <div className="flex flex-col gap-3 rounded-lg border border-border bg-card p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h2 className="text-lg font-semibold">
                        {activeCalendar.title}
                      </h2>
                      <p className="text-sm text-muted-foreground">
                        Trend-aware daily plan with production checklist
                        progress saved locally.
                      </p>
                    </div>

                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="gap-2"
                        onClick={handleCopy}
                      >
                        <Copy className="h-4 w-4" />
                        Copy
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="gap-2"
                        onClick={handleDownload}
                      >
                        <Download className="h-4 w-4" />
                        CSV
                      </Button>
                    </div>
                  </div>

                  <Tabs defaultValue="grid" className="w-full">
                    <div className="sticky top-16 z-40 bg-card/80 backdrop-blur-sm py-2 flex items-center justify-between w-full rounded-lg px-2">
                      <TabsList className="grid grid-cols-2 sm:w-72">
                        <TabsTrigger value="grid">Calendar</TabsTrigger>
                        <TabsTrigger value="table">Table</TabsTrigger>
                      </TabsList>

                      <div className="ml-3 hidden sm:block">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setShowSavedPanel(true)}
                          aria-label="Open saved calendars panel"
                        >
                          <Save className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>

                    <TabsContent value="grid" className="mt-4">
                      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-2">
                        {activeCalendar.items.map((item) => (
                          <article
                            key={item.day}
                            className="rounded-lg border border-border bg-card p-4 shadow-sm"
                          >
                            <div className="mb-3 flex items-start justify-between gap-3">
                              <div>
                                <p className="text-xs font-semibold uppercase tracking-wide text-primary">
                                  Day {item.day} - {item.date}
                                </p>
                                <button
                                  type="button"
                                  onClick={() => handleTopicClick(item.topic)}
                                  className="mt-1 text-left text-sm font-semibold leading-5 text-foreground underline-offset-4 hover:text-primary hover:underline"
                                >
                                  {item.topic}
                                </button>
                              </div>
                              <span className="shrink-0 rounded-full bg-primary/10 px-2 py-1 text-[11px] font-medium text-primary">
                                {item.platform}
                              </span>
                            </div>

                            <div className="space-y-2 text-sm text-muted-foreground">
                              <p>
                                <span className="font-medium text-foreground">
                                  Format:
                                </span>{" "}
                                {item.format}
                              </p>
                              <p>
                                <span className="font-medium text-foreground">
                                  Hook:
                                </span>{" "}
                                {item.hook}
                              </p>
                              <p>
                                <span className="font-medium text-foreground">
                                  Trend:
                                </span>{" "}
                                {item.trendReason}
                              </p>
                              <p>
                                <span className="font-medium text-foreground">
                                  Angle:
                                </span>{" "}
                                {item.captionAngle}
                              </p>
                              <p>
                                <span className="font-medium text-foreground">
                                  CTA:
                                </span>{" "}
                                {item.cta}
                              </p>
                            </div>

                            <div className="mt-4 border-t border-border pt-3">
                              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                                Checklist
                              </p>
                              <div className="space-y-2">
                                {item.productionChecklist.map((task, index) => {
                                  const key = getChecklistKey(item.day, index);
                                  const checked =
                                    activeCalendar.progress[key] ?? false;

                                  return (
                                    <label
                                      key={key}
                                      className="flex cursor-pointer items-start gap-2 text-sm leading-5"
                                    >
                                      <Checkbox
                                        checked={checked}
                                        onCheckedChange={(value) =>
                                          handleChecklistChange(
                                            item.day,
                                            index,
                                            value === true,
                                          )
                                        }
                                      />
                                      <span
                                        className={
                                          checked
                                            ? "text-muted-foreground line-through"
                                            : "text-foreground"
                                        }
                                      >
                                        {task}
                                      </span>
                                    </label>
                                  );
                                })}
                              </div>
                            </div>
                          </article>
                        ))}
                      </div>
                    </TabsContent>

                    <TabsContent value="table" className="mt-4">
                      <div className="overflow-hidden rounded-lg border border-border bg-card shadow-sm">
                        <div className="no-scrollbar overflow-auto bg-card pb-4">
                          <table className="w-full min-w-[1320px] border-spacing-0 text-left text-sm">
                            <thead className="sticky top-0 z-20 bg-muted text-xs uppercase tracking-wide text-muted-foreground shadow-sm">
                              <tr>
                                <th className="sticky left-0 z-30 w-28 border-b bg-muted border-r border-border px-4 py-3 ">
                                  Day
                                </th>
                                <th className="w-72 border-b border-border px-4 py-3">
                                  Platform
                                </th>
                                <th className="w-32 border-b border-border px-4 py-3">
                                  Format
                                </th>
                                <th className="w-72 border-b border-border px-4 py-3">
                                  Topic
                                </th>
                                <th className="w-72 border-b border-border px-4 py-3">
                                  Hook
                                </th>
                                <th className="w-80 border-b border-border px-4 py-3">
                                  Trend
                                </th>
                                <th className="w-56 border-b border-border px-4 py-3">
                                  CTA
                                </th>
                                <th className="w-72 border-b border-border px-4 py-3">
                                  Checklist
                                </th>
                                <th className="w-24 border-b border-border px-4 py-3">
                                  Done
                                </th>
                              </tr>
                            </thead>
                            <tbody>
                              {activeCalendar.items.map((item) => {
                                const checklistDone =
                                  item.productionChecklist.filter(
                                    (_, index) =>
                                      activeCalendar.progress[
                                        getChecklistKey(item.day, index)
                                      ],
                                  ).length;
                                const checklistTotal =
                                  item.productionChecklist.length;

                                return (
                                  <tr
                                    key={item.day}
                                    className="group bg-card hover:bg-card/10"
                                  >
                                    <td className="sticky left-0 z-10 border-b border-r border-border bg-card px-4 py-4 align-top font-medium shadow-[8px_0_16px_-16px_hsl(var(--foreground)/0.45)] ">
                                      <div className="text-sm font-semibold text-foreground">
                                        Day {item.day}
                                      </div>
                                      <div className="mt-1 text-xs text-muted-foreground">
                                        {item.date}
                                      </div>
                                    </td>
                                    <td className="border-b border-border/70 bg-card px-4 py-4 align-top group-hover:bg-primary/5">
                                      <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
                                        {item.platform}
                                      </span>
                                    </td>
                                    <td className="border-b border-border/70 bg-card px-4 py-4 align-top group-hover:bg-primary/5">
                                      {item.format}
                                    </td>
                                    <td className="border-b border-border/70 bg-card px-4 py-4 align-top font-medium leading-6 group-hover:bg-primary/5">
                                      <button
                                        type="button"
                                        onClick={() =>
                                          handleTopicClick(item.topic)
                                        }
                                        className="text-left underline-offset-4 hover:text-primary hover:underline"
                                      >
                                        {item.topic}
                                      </button>
                                    </td>
                                    <td className="border-b border-border/70 bg-card px-4 py-4 align-top leading-6 text-muted-foreground group-hover:bg-primary/5">
                                      {item.hook}
                                    </td>
                                    <td className="border-b border-border/70 bg-card px-4 py-4 align-top leading-6 text-muted-foreground group-hover:bg-primary/5">
                                      {item.trendReason}
                                    </td>
                                    <td className="border-b border-border/70 bg-card px-4 py-4 align-top leading-6 text-muted-foreground group-hover:bg-primary/5">
                                      {item.cta}
                                    </td>
                                    <td className="border-b border-border/70 bg-card px-4 py-4 align-top group-hover:bg-primary/5">
                                      <div className="space-y-2">
                                        {item.productionChecklist.map(
                                          (task, index) => {
                                            const key = getChecklistKey(
                                              item.day,
                                              index,
                                            );
                                            const checked =
                                              activeCalendar.progress[key] ??
                                              false;

                                            return (
                                              <label
                                                key={key}
                                                className="flex cursor-pointer items-start gap-2 text-xs leading-5"
                                              >
                                                <Checkbox
                                                  checked={checked}
                                                  className="mt-0.5"
                                                  onCheckedChange={(value) =>
                                                    handleChecklistChange(
                                                      item.day,
                                                      index,
                                                      value === true,
                                                    )
                                                  }
                                                />
                                                <span
                                                  className={
                                                    checked
                                                      ? "text-muted-foreground line-through"
                                                      : "text-foreground"
                                                  }
                                                >
                                                  {task}
                                                </span>
                                              </label>
                                            );
                                          },
                                        )}
                                      </div>
                                    </td>
                                    <td className="border-b border-border/70 bg-card px-4 py-4 align-top group-hover:bg-primary/5">
                                      <div className="w-16 rounded-full bg-muted p-1">
                                        <div
                                          className="h-2 rounded-full bg-primary transition-all"
                                          style={{
                                            width: `${Math.round(
                                              (checklistDone /
                                                Math.max(checklistTotal, 1)) *
                                                100,
                                            )}%`,
                                          }}
                                        />
                                      </div>
                                      <p className="mt-2 text-xs font-medium text-muted-foreground">
                                        {checklistDone}/{checklistTotal}
                                      </p>
                                    </td>
                                  </tr>
                                );
                              })}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </TabsContent>
                  </Tabs>
                </div>
              ) : (
                <div className="flex min-h-[32rem] items-center justify-center rounded-lg border border-dashed border-primary/25 bg-primary/5 p-8 text-center">
                  <div className="max-w-md">
                    <CalendarDays className="mx-auto mb-4 h-10 w-10 text-primary" />
                    <h2 className="text-xl font-semibold">
                      Your AI calendar will appear here
                    </h2>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      Add a niche like "fitness coaches", "SaaS founders", or
                      "skincare brand", then generate a complete trend-aware
                      plan.
                    </p>
                  </div>
                </div>
              )}
            </section>
            {/* Overlay blur when saved panel is open */}
            <div
              className={`fixed inset-0 z-40 bg-black/20 backdrop-blur-sm transition-opacity ${
                showSavedPanel
                  ? "opacity-100 pointer-events-auto"
                  : "opacity-0 pointer-events-none"
              }`}
              onClick={() => setShowSavedPanel(false)}
              aria-hidden={!showSavedPanel}
            />

            {/* Right-side sliding panel for Saved Calendars */}
            <div
              className={`fixed inset-y-0 right-0 z-50 w-80 transform overflow-hidden rounded-l-2xl border-l border-border bg-card shadow-2xl transition-transform ${
                showSavedPanel ? "translate-x-0" : "translate-x-full"
              }`}
              aria-hidden={!showSavedPanel}
            >
              <div className="flex items-center justify-between border-b p-4">
                <div className="flex items-center gap-2">
                  <Save className="h-4 w-4 text-primary" />
                  <h3 className="text-lg font-semibold">Saved calendars</h3>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setShowSavedPanel(false)}
                  >
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <div className="p-4 overflow-y-auto h-full">
                {savedCalendars.length === 0 ? (
                  <p className="text-sm leading-6 text-muted-foreground">
                    Generated calendars will be saved here automatically for
                    future use.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {savedCalendars.map((calendar) => (
                      <div
                        key={calendar.id}
                        className={`flex items-start gap-2 rounded-lg border p-3 transition hover:border-primary/40 ${
                          activeCalendar?.id === calendar.id
                            ? "border-primary bg-primary/10"
                            : "border-border bg-background"
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            handleLoadSaved(calendar);
                            setShowSavedPanel(false);
                          }}
                          className="min-w-0 flex-1 text-left"
                        >
                          <p className="truncate text-sm font-medium">
                            {calendar.title}
                          </p>
                          <p className="mt-1 text-xs text-muted-foreground">
                            {calendar.items.length} days - {calendar.goal}
                          </p>
                        </button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 shrink-0 rounded-md text-muted-foreground hover:text-destructive"
                          onClick={() => handleRemoveSaved(calendar.id)}
                          aria-label={`Remove ${calendar.title}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ContentCalendar;
