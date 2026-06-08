import { Moon, Sun, Lightbulb, BookOpen, CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

interface NavbarProps {
  onToggleHistory?: () => void;
  historyCount?: number;
}

const NavbarLanding = ({ onToggleHistory, historyCount = 0 }: NavbarProps) => {
  const navigate = useNavigate();
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== "undefined") {
      return document.documentElement.classList.contains("dark");
    }
    return false;
  });

  useEffect(() => {
    const stored = localStorage.getItem("theme");
    if (
      stored === "dark" ||
      (!stored && window.matchMedia("(prefers-color-scheme: dark)").matches)
    ) {
      document.documentElement.classList.add("dark");
      setIsDark(true);
    }
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
  };

  const handleLogout = async () => {
    try {
      toast.success("Logged out successfully");
      navigate("/");
    } catch (error) {
      toast.error("Failed to logout");
    }
  };

  return (
    <nav className="sticky top-0 left-0 right-0 z-50 bg-background/50 backdrop-blur-xl ">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {/* Add logo */}
          <div className="w-10 h-10 rounded-lg flex items-center justify-center">
            {/* Image logo */}
            <img src="/logo.png" alt="Logo" className="w-10 h-10" />
          </div>

          <span
            className="font-bold text-lg bg-gradient-to-r from-cyan-400 to-indigo-600 bg-clip-text text-transparent cursor-pointer"
            onClick={() => navigate("/")}
          >
            Content Magic Lab
          </span>
        </div>

        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate("/blog")}
            className="gap-1.5 text-sm"
          >
            <BookOpen className="w-4 h-4" />
            <span className="hidden sm:inline">Blog</span>
          </Button>
          <>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate("/idea-finder")}
              className="gap-1.5 text-sm"
            >
              <Lightbulb className="w-4 h-4" />
              <span className="hidden sm:inline">Idea Finder</span>
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate("/content-calendar")}
              className="gap-1.5 text-sm"
            >
              <CalendarDays className="w-4 h-4" />
              <span className="hidden lg:inline">Calendar</span>
            </Button>
          </>
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            {isDark ? (
              <Sun className="w-5 h-5" />
            ) : (
              <Moon className="w-5 h-5" />
            )}
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default NavbarLanding;
