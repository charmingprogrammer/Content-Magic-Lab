import {
  Moon,
  Sun,
  CalendarDays,
  History,
  Lightbulb,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useAuth } from "@/hooks/useAuth";

interface NavbarProps {
  onToggleHistory?: () => void;
  historyCount?: number;
}

const Navbar = ({ onToggleHistory, historyCount = 0 }: NavbarProps) => {
  const navigate = useNavigate();
  const { user } = useAuth();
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
      <div className="container mx-auto px-3 sm:px-4 h-16 flex items-center justify-between gap-2">
        <div className="flex min-w-0 flex-1 items-center gap-2">
          {/* Add logo */}
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg sm:h-10 sm:w-10">
            {/* Image logo */}
            <img src="/logo.png" alt="Logo" className="h-8 w-8 sm:h-10 sm:w-10" />
          </div>

          <span
            className="min-w-0 truncate bg-gradient-to-r from-cyan-400 to-indigo-600 bg-clip-text text-sm font-bold text-transparent cursor-pointer min-[380px]:text-base sm:text-lg"
            onClick={() => navigate("/content-generator")}
          >
            Content Magic Lab
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-0.5 sm:gap-1">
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
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggleHistory}
              aria-label="Content history"
              className="relative"
            >
              <History className="w-5 h-5" />
              {historyCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full gradient-bg text-[10px] font-bold text-primary-foreground flex items-center justify-center">
                  {historyCount > 9 ? "9+" : historyCount}
                </span>
              )}
            </Button>
            {user && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => navigate("/profile")}
                aria-label="User profile"
                title="Profile"
              >
                <User className="w-5 h-5" />
              </Button>
            )}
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

export default Navbar;
