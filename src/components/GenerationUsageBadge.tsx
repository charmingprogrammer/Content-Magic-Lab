import { Crown, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useGenerationUsage } from "@/hooks/useGenerationUsage";
import { useNavigate } from "react-router-dom";

const GenerationUsageBadge = () => {
  const navigate = useNavigate();
  const { used, remaining, limit, isUnlimited, loading } = useGenerationUsage();

  if (loading) return null;

  if (isUnlimited) {
    return (
      <div className="hidden items-center gap-1.5 rounded-full border border-green-500/20 bg-green-500/10 px-3 py-1.5 text-xs font-semibold text-green-700 dark:text-green-300 sm:flex">
        <Crown className="h-3.5 w-3.5" />
        Unlimited
      </div>
    );
  }

  return (
    <Button
      variant="outline"
      size="sm"
      className="h-9 gap-1.5 rounded-full px-3 text-xs"
      onClick={() => navigate("/pricing")}
      title={`${remaining} of ${limit} free generations remaining`}
    >
      <Zap className="h-3.5 w-3.5 text-primary" />
      <span className="hidden sm:inline">{remaining} free left</span>
      <span className="sm:hidden">
        {remaining}/{limit}
      </span>
      <span className="hidden text-muted-foreground md:inline">
        ({used}/{limit} used)
      </span>
    </Button>
  );
};

export default GenerationUsageBadge;
