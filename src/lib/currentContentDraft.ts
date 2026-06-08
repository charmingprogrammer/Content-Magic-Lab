import { GeneratedContent } from "@/lib/contentGenerator";

export const CURRENT_CONTENT_STORAGE_KEY = "contentflow-current-content";

export interface CurrentContentDraft {
  topic: string;
  content: GeneratedContent;
}

export function loadCurrentContentDraft(): CurrentContentDraft | null {
  try {
    const raw = localStorage.getItem(CURRENT_CONTENT_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}
