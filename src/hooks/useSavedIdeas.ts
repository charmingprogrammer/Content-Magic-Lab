import { useState, useEffect, useCallback } from "react";

export interface SavedIdea {
  id: string;
  title: string;
  hook: string;
  whyViral: string;
  platforms: string[];
  difficulty: "Easy" | "Medium" | "Hard";
  savedAt: string;
  category: string;
}

const STORAGE_KEY = "contentflow-saved-ideas";

function load(): SavedIdea[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function useSavedIdeas() {
  const [saved, setSaved] = useState<SavedIdea[]>(load);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
  }, [saved]);

  const saveIdea = useCallback((idea: Omit<SavedIdea, "id" | "savedAt">) => {
    setSaved((prev) => {
      if (prev.some((s) => s.title === idea.title && s.hook === idea.hook)) return prev;
      return [{ ...idea, id: crypto.randomUUID(), savedAt: new Date().toISOString() }, ...prev];
    });
  }, []);

  const removeIdea = useCallback((id: string) => {
    setSaved((prev) => prev.filter((s) => s.id !== id));
  }, []);

  const isSaved = useCallback((title: string, hook: string) => {
    return saved.some((s) => s.title === title && s.hook === hook);
  }, [saved]);

  const clearAll = useCallback(() => setSaved([]), []);

  return { saved, saveIdea, removeIdea, isSaved, clearAll };
}
