import { useState, useEffect, useCallback } from "react";
import { GeneratedContent } from "@/lib/contentGenerator";

export interface HistoryEntry {
  id: string;
  topic: string;
  content: GeneratedContent;
  createdAt: string;
}

const STORAGE_KEY = "contentflow-history";
const MAX_ENTRIES = 50;

function loadHistory(): HistoryEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function useContentHistory() {
  const [history, setHistory] = useState<HistoryEntry[]>(loadHistory);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  }, [history]);

  const addEntry = useCallback((topic: string, content: GeneratedContent) => {
    const entry: HistoryEntry = {
      id: crypto.randomUUID(),
      topic,
      content,
      createdAt: new Date().toISOString(),
    };
    setHistory((prev) => [entry, ...prev].slice(0, MAX_ENTRIES));
  }, []);

  const removeEntry = useCallback((id: string) => {
    setHistory((prev) => prev.filter((e) => e.id !== id));
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
  }, []);

  return { history, addEntry, removeEntry, clearHistory };
}
