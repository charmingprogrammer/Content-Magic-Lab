export type CalendarGoal =
  | "growth"
  | "authority"
  | "leads"
  | "community"
  | "sales";

export interface ContentCalendarItem {
  captionAngle: string;
  cta: string;
  date: string;
  day: number;
  format: string;
  hook: string;
  pillar: string;
  platform: string;
  productionChecklist: string[];
  trendReason: string;
  topic: string;
}

export interface SavedContentCalendar {
  audience: string;
  createdAt: string;
  goal: CalendarGoal;
  id: string;
  items: ContentCalendarItem[];
  niche: string;
  platforms: string[];
  progress: Record<string, boolean>;
  startDate: string;
  title: string;
}

export function getChecklistKey(day: number, index: number) {
  return `${day}-${index}`;
}

export function calendarToMarkdown(items: ContentCalendarItem[]) {
  return items
    .map(
      (item) =>
        `Day ${item.day} (${item.date}) - ${item.platform}\nPillar: ${item.pillar}\nFormat: ${item.format}\nTopic: ${item.topic}\nHook: ${item.hook}\nTrend reason: ${item.trendReason}\nCaption angle: ${item.captionAngle}\nCTA: ${item.cta}\nChecklist:\n${item.productionChecklist
          .map((task) => `- ${task}`)
          .join("\n")}`,
    )
    .join("\n\n");
}

export function calendarToCsv(items: ContentCalendarItem[]) {
  const headers = [
    "Day",
    "Date",
    "Platform",
    "Pillar",
    "Format",
    "Topic",
    "Hook",
    "Trend reason",
    "Caption angle",
    "CTA",
    "Checklist",
  ];
  const escape = (value: string | number | string[]) =>
    `"${(Array.isArray(value) ? value.join(" | ") : String(value)).replace(
      /"/g,
      '""',
    )}"`;

  return [
    headers.map(escape).join(","),
    ...items.map((item) =>
      [
        item.day,
        item.date,
        item.platform,
        item.pillar,
        item.format,
        item.topic,
        item.hook,
        item.trendReason,
        item.captionAngle,
        item.cta,
        item.productionChecklist,
      ]
        .map(escape)
        .join(","),
    ),
  ].join("\n");
}
