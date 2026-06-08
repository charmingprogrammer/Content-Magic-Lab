import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import {
  Sparkles,
  ArrowDown,
  Zap,
  TrendingUp,
  Share2,
  PenTool,
} from "lucide-react";
import { Link } from "react-router-dom";

interface HeroSectionProps {
  onGetStarted: () => void;
}

const WORDS = ["Viral", "Stunning", "Magnetic", "Powerful", "Epic"];

const FLOATING_ICONS = [
  { icon: Zap, x: 12, y: 20, delay: 0, size: 20 },
  { icon: TrendingUp, x: 85, y: 15, delay: 0.8, size: 18 },
  { icon: Share2, x: 8, y: 70, delay: 1.6, size: 16 },
  { icon: PenTool, x: 88, y: 65, delay: 2.4, size: 22 },
  { icon: Sparkles, x: 50, y: 8, delay: 0.4, size: 14 },
];

const HeroSection = ({ onGetStarted }: HeroSectionProps) => {
  const [wordIndex, setWordIndex] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const sectionRef = useRef<HTMLElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsFlipping(true);
      setTimeout(() => {
        setWordIndex((i) => (i + 1) % WORDS.length);
        setIsFlipping(false);
      }, 400);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    setMousePos({
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * 2,
    });
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-[100vh] flex items-center justify-center overflow-hidden"
    >
      {/* Animated mesh gradient background */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background: `
              radial-gradient(ellipse 80% 60% at ${50 + mousePos.x * 8}% ${40 + mousePos.y * 8}%, hsl(var(--primary) / 0.4) 0%, transparent 60%),
              radial-gradient(ellipse 60% 80% at ${30 - mousePos.x * 5}% ${70 - mousePos.y * 5}%, hsl(var(--accent) / 0.3) 0%, transparent 60%),
              radial-gradient(ellipse 50% 50% at ${70 + mousePos.x * 3}% ${20 + mousePos.y * 3}%, hsl(280 60% 50% / 0.2) 0%, transparent 50%)
            `,
            transition: "background 0.3s ease-out",
          }}
        />
        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
        {/* Noise texture */}
        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          }}
        />
      </div>

      {/* Floating orbit icons */}
      {FLOATING_ICONS.map((item, i) => {
        const Icon = item.icon;
        return (
          <div
            key={i}
            className="absolute text-primary/20 pointer-events-none"
            style={{
              left: `${item.x}%`,
              top: `${item.y}%`,
              animation: `hero-orbit 8s ease-in-out infinite`,
              animationDelay: `${item.delay}s`,
              transform: `translate(${mousePos.x * -15}px, ${mousePos.y * -15}px)`,
              transition: "transform 0.4s ease-out",
            }}
          >
            <Icon size={item.size} strokeWidth={1.5} />
          </div>
        );
      })}

      {/* Glowing ring */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] md:w-[700px] md:h-[700px] rounded-full pointer-events-none"
        style={{
          border: "1px solid hsl(var(--primary) / 0.08)",
          animation: "hero-pulse-ring 4s ease-in-out infinite",
          transform: `translate(-50%, -50%) translate(${mousePos.x * 10}px, ${mousePos.y * 10}px)`,
          transition: "transform 0.5s ease-out",
        }}
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] md:w-[500px] md:h-[500px] rounded-full pointer-events-none"
        style={{
          border: "1px solid hsl(var(--primary) / 0.05)",
          animation: "hero-pulse-ring 4s ease-in-out infinite",
          animationDelay: "1s",
        }}
      />

      {/* Main content */}
      <div
        className={`relative z-10 mb-16 container mx-auto px-4 text-center max-w-5xl transition-all duration-1000 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      >
        {/* Heading with word flipper */}
        <h1 className="text-5xl sm:text-6xl md:text-8xl font-extrabold tracking-tight mb-8 leading-[1.05] mt-5">
          <span className="block mb-2">Create</span>
          <span className="relative inline-block">
            <span
              className={`gradient-text inline-block transition-all duration-400 ${isFlipping ? "opacity-0 translate-y-4 scale-95" : "opacity-100 translate-y-0 scale-100"}`}
            >
              {WORDS[wordIndex]}
            </span>
          </span>
          <span className="block mt-2">
            Content
            <span className="inline-block ml-3 relative">
              <span className="text-primary/40 text-4xl md:text-6xl font-light">
                /
              </span>
            </span>
            <span className="text-muted-foreground font-light text-3xl md:text-5xl ml-2 tracking-normal">
              instantly
            </span>
          </span>
        </h1>

        {/* Subtext */}
        <p className="text-base md:text-lg text-muted-foreground max-w-xl mx-auto mb-12 leading-relaxed font-light">
          One topic → scripts, captions, threads, hooks & hashtags for every
          major platform. Powered by AI.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link to={"/content-generator"}>
            <Button
              variant="hero"
              size="lg"
              className="text-base px-10 py-7 rounded-2xl shadow-[0_0_40px_-10px_hsl(var(--primary)/0.5)] hover:shadow-[0_0_60px_-10px_hsl(var(--primary)/0.7)] transition-shadow duration-500"
              onClick={onGetStarted}
            >
              <Sparkles className="w-5 h-5 mr-2" />
              Start Creating — It's fast
            </Button>
          </Link>
          <Link
            to={"/idea-finder"}
            className="text-base px-10 py-4 rounded-2xl backdrop-blur-sm border border-width border-primary bg-card/50 text-foreground hover:bg-card/70 hover:border-primary/50 transition-all duration-300 flex items-center gap-2"
            onClick={onGetStarted}
          >
            Idea Finder
          </Link>
        </div>

        {/* Platform pills */}
        <div className="mt-16 flex flex-wrap justify-center gap-3">
          {[
            { label: "YouTube", emoji: "🎬" },
            { label: "Instagram", emoji: "📸" },
            { label: "LinkedIn", emoji: "💼" },
            { label: "Twitter/X", emoji: "𝕏" },
            { label: "Blog", emoji: "📝" },
            { label: "Newsletter", emoji: "📧" },
          ].map((p) => (
            <span
              key={p.label}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card/50 backdrop-blur-sm border border-border/50 text-sm text-muted-foreground hover:border-primary/30 hover:text-foreground transition-all duration-300 cursor-default"
            >
              <span>{p.emoji}</span>
              {p.label}
            </span>
          ))}
        </div>

        {/* Stats row */}
        <div className="mt-14 flex flex-wrap justify-center gap-10 md:gap-16">
          {[
            { value: "7+", label: "Content types" },
            { value: "1-click", label: "Generation" },
            { value: "∞", label: "Ideas" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl md:text-3xl font-bold gradient-text">
                {stat.value}
              </div>
              <div className="text-xs text-muted-foreground mt-1 uppercase tracking-widest">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Scroll indicator */}
        <button
          onClick={onGetStarted}
          className="mt-14 group flex flex-col items-center gap-2 mx-auto text-muted-foreground hover:text-primary transition-colors"
          aria-label="Scroll to generator"
        >
          <span className="text-xs uppercase tracking-[0.2em] opacity-60 group-hover:opacity-100 transition-opacity">
            Explore
          </span>
          <div className="w-6 h-10 rounded-full border-2 border-current/30 flex items-start justify-center p-1.5 group-hover:border-primary/50 transition-colors">
            <div className="w-1.5 h-1.5 rounded-full bg-current animate-bounce" />
          </div>
        </button>
      </div>
    </section>
  );
};

export default HeroSection;
