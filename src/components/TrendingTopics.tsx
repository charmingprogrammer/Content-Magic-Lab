import { useState, useEffect } from "react";
import { TrendingUp, RefreshCw, Flame } from "lucide-react";
import { Button } from "@/components/ui/button";

interface TrendingTopicsProps {
  onSelectTopic: (topic: string) => void;
}

const allTopics = [
  {
    emoji: "🤖",
    topic: "How AI is replacing 9-5 jobs in 2026",
    category: "Tech",
  },
  {
    emoji: "💰",
    topic: "Side hustles that pay more than your salary",
    category: "Finance",
  },
  {
    emoji: "📱",
    topic: "Instagram algorithm secrets nobody talks about",
    category: "Social Media",
  },
  {
    emoji: "🧠",
    topic: "Morning routines of billionaires",
    category: "Productivity",
  },
  {
    emoji: "🎬",
    topic: "How to go viral on YouTube Shorts",
    category: "Content",
  },
  {
    emoji: "💪",
    topic: "5-minute workouts that actually work",
    category: "Fitness",
  },
  {
    emoji: "🚀",
    topic: "Building a personal brand from zero",
    category: "Growth",
  },
  { emoji: "📊", topic: "LinkedIn growth hacks for 2026", category: "Career" },
  {
    emoji: "🎯",
    topic: "Hook formulas that get millions of views",
    category: "Content",
  },
  {
    emoji: "🧘",
    topic: "Digital detox — why top creators take breaks",
    category: "Wellness",
  },
  {
    emoji: "💡",
    topic: "One-person business ideas with zero investment",
    category: "Business",
  },
  {
    emoji: "🔥",
    topic: "Threads vs Twitter — which one wins in 2026",
    category: "Social Media",
  },
  {
    emoji: "📈",
    topic: "Passive income strategies for content creators",
    category: "Finance",
  },
  {
    emoji: "🎤",
    topic: "How to start a podcast and monetize it fast",
    category: "Content",
  },
  { emoji: "🛠️", topic: "No-code tools every creator needs", category: "Tech" },
  {
    emoji: "📸",
    topic: "Reels editing tricks that boost engagement 3x",
    category: "Social Media",
  },
  {
    emoji: "🌍",
    topic: "Remote work trends changing the world",
    category: "Career",
  },
  {
    emoji: "✍️",
    topic: "Copywriting formulas that sell anything",
    category: "Marketing",
  },
  {
    emoji: "🏆",
    topic: "How to build an audience in 30 days",
    category: "Growth",
  },
  {
    emoji: "🎨",
    topic: "Design trends dominating social media",
    category: "Design",
  },
  {
    emoji: "🗣️",
    topic: "Public speaking tips for introverts",
    category: "Growth",
  },
  {
    emoji: "📧",
    topic: "Email marketing hacks for small creators",
    category: "Marketing",
  },
  {
    emoji: "🎮",
    topic: "Gaming content that gets millions of views",
    category: "Content",
  },
  {
    emoji: "🍳",
    topic: "Food content creation — recipe for virality",
    category: "Content",
  },
];

function getDailyTopics(count: number): typeof allTopics {
  const today = new Date();
  const seed =
    today.getFullYear() * 10000 +
    (today.getMonth() + 1) * 100 +
    today.getDate();
  const shuffled = [...allTopics].sort((a, b) => {
    const hashA = (seed * 31 + a.topic.length) % 997;
    const hashB = (seed * 31 + b.topic.length) % 997;
    return hashA - hashB;
  });
  return shuffled.slice(0, count);
}

const TrendingTopics = ({ onSelectTopic }: TrendingTopicsProps) => {
  const [topics, setTopics] = useState(getDailyTopics(6));
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = () => {
    setRefreshing(true);
    const shuffled = [...allTopics].sort(() => Math.random() - 0.5).slice(0, 6);
    setTimeout(() => {
      setTopics(shuffled);
      setRefreshing(false);
    }, 300);
  };

  return (
    <div className="max-w-3xl mx-auto mb-8">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2 flex-wrap ">
          <Flame className="w-5 h-5 text-primary" />
          <h3 className="font-semibold text-lg">Try these Topics</h3>
          <span className="text-xs px-2 py-0.5 rounded gradient-bg text-primary-foreground font-medium">
            Try Now
          </span>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleRefresh}
          disabled={refreshing}
          className="text-muted-foreground"
        >
          <RefreshCw
            className={`w-4 h-4 mr-1 ${refreshing ? "animate-spin" : ""}`}
          />
          Shuffle
        </Button>
      </div>

      <div className="flex gap-4  overflow-x-auto py-2 no-scrollbar">
        {topics.map((item, i) => (
          <button
            key={item.topic}
            onClick={() => onSelectTopic(item.topic)}
            className=" border rounded-xl p-3 text-left hover:border-primary/40 hover:shadow-md transition-all group cursor-pointer w-72 flex-shrink-0"
          >
            <div className="flex items-start gap-2.5">
              <span className="text-lg">{item.emoji}</span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium leading-snug group-hover:text-primary transition-colors line-clamp-2">
                  {item.topic}
                </p>
                <span className="text-[10px] text-muted-foreground mt-1 inline-block">
                  {item.category}
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default TrendingTopics;
