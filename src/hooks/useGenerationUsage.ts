import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useSubscription } from "@/hooks/useSubscription";

export const FREE_GENERATION_LIMIT = 5;
export const GENERATION_USAGE_UPDATED_EVENT = "generation-usage-updated";
const GENERATION_USAGE_CACHE_PREFIX = "contentflow-generation-usage";

export interface GenerationUsageState {
  used: number;
  remaining: number;
  limit: number;
  isUnlimited: boolean;
  loading: boolean;
  refresh: () => Promise<void>;
}

interface GenerationUsageUpdateDetail {
  used?: number;
  remaining?: number;
  increment?: number;
}

export function notifyGenerationUsageUpdated(
  detail?: GenerationUsageUpdateDetail,
) {
  window.dispatchEvent(
    new CustomEvent<GenerationUsageUpdateDetail>(GENERATION_USAGE_UPDATED_EVENT, {
      detail,
    }),
  );
}

function getUsageCacheKey(userId: string) {
  return `${GENERATION_USAGE_CACHE_PREFIX}:${userId}`;
}

function loadCachedUsage(userId: string): number | null {
  try {
    const raw = localStorage.getItem(getUsageCacheKey(userId));
    if (!raw) return null;

    const value = Number.parseInt(raw, 10);
    return Number.isFinite(value) ? value : null;
  } catch {
    return null;
  }
}

function saveCachedUsage(userId: string, used: number) {
  localStorage.setItem(
    getUsageCacheKey(userId),
    String(Math.max(0, Math.min(used, FREE_GENERATION_LIMIT))),
  );
}

export function useGenerationUsage(): GenerationUsageState {
  const { user, loading: authLoading } = useAuth();
  const { isActive, loading: subscriptionLoading } = useSubscription();
  const [used, setUsed] = useState(0);
  const [loading, setLoading] = useState(false);
  const [hasLoaded, setHasLoaded] = useState(false);

  const updateUsed = useCallback(
    (nextUsed: number) => {
      const normalized = Math.max(0, Math.min(nextUsed, FREE_GENERATION_LIMIT));
      setUsed(normalized);
      if (user) saveCachedUsage(user.id, normalized);
    },
    [user],
  );

  const refresh = useCallback(async () => {
    if (!user) {
      setUsed(0);
      setLoading(false);
      setHasLoaded(true);
      return;
    }

    const cachedUsage = loadCachedUsage(user.id);
    if (cachedUsage !== null) {
      setUsed(cachedUsage);
      setHasLoaded(true);
    }

    setLoading(true);
    const { data, error } = await supabase
      .from("generation_usage")
      .select("free_generations_used")
      .eq("user_id", user.id)
      .maybeSingle();

    if (!error && data) {
      updateUsed(data.free_generations_used);
    } else if (error) {
      console.warn("Could not load generation usage", error);
    }

    setLoading(false);
    setHasLoaded(true);
  }, [updateUsed, user]);

  useEffect(() => {
    if (!authLoading) refresh();
  }, [authLoading, refresh]);

  useEffect(() => {
    const handleUsageUpdated = (
      event: Event | CustomEvent<GenerationUsageUpdateDetail>,
    ) => {
      if ("detail" in event && typeof event.detail?.used === "number") {
        updateUsed(event.detail.used);
        setHasLoaded(true);
      } else if (
        "detail" in event &&
        typeof event.detail?.remaining === "number"
      ) {
        updateUsed(FREE_GENERATION_LIMIT - event.detail.remaining);
        setHasLoaded(true);
      } else if (
        "detail" in event &&
        typeof event.detail?.increment === "number"
      ) {
        setUsed((current) => {
          const next = Math.min(
            current + event.detail.increment!,
            FREE_GENERATION_LIMIT,
          );
          if (user) saveCachedUsage(user.id, next);
          return next;
        });
        setHasLoaded(true);
      }

      void refresh();
    };

    window.addEventListener(GENERATION_USAGE_UPDATED_EVENT, handleUsageUpdated);
    return () =>
      window.removeEventListener(
        GENERATION_USAGE_UPDATED_EVENT,
        handleUsageUpdated,
      );
  }, [refresh]);

  return {
    used,
    remaining: Math.max(FREE_GENERATION_LIMIT - used, 0),
    limit: FREE_GENERATION_LIMIT,
    isUnlimited: isActive,
    loading: authLoading || subscriptionLoading || (loading && !hasLoaded),
    refresh,
  };
}
