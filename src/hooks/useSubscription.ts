import { useEffect, useState, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "./useAuth";

export interface SubscriptionState {
  isActive: boolean;
  isExpired: boolean;
  loading: boolean;
  status: string | null;
  currentPeriodStart: string | null;
  currentPeriodEnd: string | null;
  refresh: () => Promise<void>;
}

type CachedSubscription = Omit<SubscriptionState, "loading" | "refresh"> & {
  userId: string | null;
};

const SUBSCRIPTION_CACHE_KEY = "contentflow-subscription-cache";

let subscriptionCache: CachedSubscription | null = null;

const emptySubscription: CachedSubscription = {
  userId: null,
  isActive: false,
  isExpired: false,
  status: null,
  currentPeriodStart: null,
  currentPeriodEnd: null,
};

function loadCachedSubscription(): CachedSubscription | null {
  if (subscriptionCache) return subscriptionCache;

  try {
    const raw = localStorage.getItem(SUBSCRIPTION_CACHE_KEY);
    subscriptionCache = raw ? JSON.parse(raw) : null;
    return subscriptionCache;
  } catch {
    return null;
  }
}

function saveCachedSubscription(next: CachedSubscription) {
  subscriptionCache = next;
  localStorage.setItem(SUBSCRIPTION_CACHE_KEY, JSON.stringify(next));
}

export const useSubscription = (): SubscriptionState => {
  const { user, loading: authLoading } = useAuth();
  const [subscription, setSubscription] = useState<CachedSubscription>(
    () => loadCachedSubscription() ?? emptySubscription,
  );
  const [loading, setLoading] = useState(() => !loadCachedSubscription());

  const fetchSub = useCallback(async () => {
    if (!user) {
      setSubscription(emptySubscription);
      setLoading(false);
      return;
    }

    const cached = loadCachedSubscription();
    const hasCachedSubscription = cached?.userId === user.id;
    setLoading(!hasCachedSubscription);

    const { data } = await supabase
      .from("subscriptions")
      .select("status, current_period_start, current_period_end")
      .eq("user_id", user.id)
      .maybeSingle();

    let nextSubscription = emptySubscription;

    if (data) {
      const end = data.current_period_end ? new Date(data.current_period_end) : null;
      const expired = data.status === "expired" || Boolean(end && end <= new Date());

      nextSubscription = {
        userId: user.id,
        isActive: data.status === "active" && !expired,
        isExpired: expired,
        status: expired ? "expired" : data.status,
        currentPeriodStart: data.current_period_start,
        currentPeriodEnd: data.current_period_end,
      };
    } else {
      nextSubscription = {
        ...emptySubscription,
        userId: user.id,
      };
    }

    setSubscription(nextSubscription);
    saveCachedSubscription(nextSubscription);
    setLoading(false);
  }, [user]);

  useEffect(() => {
    if (!authLoading) fetchSub();
  }, [authLoading, fetchSub]);

  const subscriptionBelongsToUser = Boolean(
    user && subscription.userId === user.id,
  );

  return {
    isActive: subscriptionBelongsToUser ? subscription.isActive : false,
    isExpired: subscriptionBelongsToUser ? subscription.isExpired : false,
    loading:
      authLoading || Boolean(user && !subscriptionBelongsToUser) || loading,
    status: subscriptionBelongsToUser ? subscription.status : null,
    currentPeriodStart: subscriptionBelongsToUser
      ? subscription.currentPeriodStart
      : null,
    currentPeriodEnd: subscriptionBelongsToUser
      ? subscription.currentPeriodEnd
      : null,
    refresh: fetchSub,
  };
};
