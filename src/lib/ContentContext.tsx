'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import rawDefaultContent from '@/data/siteContent.json';
import type { SiteContent } from '@/types/siteContent';

export const DRAFT_STORAGE_KEY = 'abn_cms_draft_v1';
export const UPLOADS_STORAGE_KEY = 'abn_cms_pending_uploads_v1';

export const defaultSiteContent = rawDefaultContent as unknown as SiteContent;

export interface PendingUpload {
  id: string;
  targetPath: string; // e.g. public/uploads/1234-photo.jpg
  publicUrl: string;  // e.g. /uploads/1234-photo.jpg
  base64Data: string; // raw base64 without data: prefix
  previewDataUrl: string;
}

function isPlainObject(val: unknown): val is Record<string, unknown> {
  return Boolean(val) && typeof val === 'object' && !Array.isArray(val);
}

function deepMerge<T>(base: T, override: unknown): T {
  if (!isPlainObject(base) || !isPlainObject(override)) {
    return (override !== undefined ? override : base) as T;
  }
  const result: Record<string, unknown> = { ...base };
  for (const key of Object.keys(override)) {
    const ov = override[key];
    const bv = result[key];
    if (ov === undefined) continue;
    if (Array.isArray(ov)) {
      result[key] = ov;
    } else if (isPlainObject(bv) && isPlainObject(ov)) {
      result[key] = deepMerge(bv, ov);
    } else {
      result[key] = ov;
    }
  }
  return result as T;
}

interface ContentContextValue {
  content: SiteContent;
  hasLocalDraft: boolean;
  updateAndSaveDraft: (next: SiteContent) => void;
  resetLocalDraft: () => void;
  pendingUploads: Record<string, PendingUpload>;
  registerPendingUpload: (upload: PendingUpload) => void;
  clearPendingUploads: () => void;
}

const ContentContext = createContext<ContentContextValue>({
  content: defaultSiteContent,
  hasLocalDraft: false,
  updateAndSaveDraft: () => {},
  resetLocalDraft: () => {},
  pendingUploads: {},
  registerPendingUpload: () => {},
  clearPendingUploads: () => {},
});

export function ContentProvider({ children }: { children: React.ReactNode }) {
  const [content, setContent] = useState<SiteContent>(defaultSiteContent);
  const [hasLocalDraft, setHasLocalDraft] = useState(false);
  const [pendingUploads, setPendingUploads] = useState<Record<string, PendingUpload>>({});

  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (!active) return;
      try {
        const savedDraft = localStorage.getItem(DRAFT_STORAGE_KEY);
        if (savedDraft) {
          const parsed = JSON.parse(savedDraft);
          setContent(deepMerge(defaultSiteContent, parsed));
          setHasLocalDraft(true);
        }
        const savedUploads = localStorage.getItem(UPLOADS_STORAGE_KEY);
        if (savedUploads) {
          setPendingUploads(JSON.parse(savedUploads));
        }
      } catch {
        // Ignore corrupt localStorage entries safely
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const updateAndSaveDraft = useCallback((next: SiteContent) => {
    setContent(next);
    setHasLocalDraft(true);
    try {
      localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Handle quota error gracefully in UI
    }
  }, []);

  const resetLocalDraft = useCallback(() => {
    setContent(defaultSiteContent);
    setHasLocalDraft(false);
    setPendingUploads({});
    try {
      localStorage.removeItem(DRAFT_STORAGE_KEY);
      localStorage.removeItem(UPLOADS_STORAGE_KEY);
    } catch {
      // Ignore storage error
    }
  }, []);

  const registerPendingUpload = useCallback((upload: PendingUpload) => {
    setPendingUploads((prev) => {
      const next = { ...prev, [upload.previewDataUrl]: upload };
      try {
        localStorage.setItem(UPLOADS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore quota warning if uploads exceed storage
      }
      return next;
    });
  }, []);

  const clearPendingUploads = useCallback(() => {
    setPendingUploads({});
    try {
      localStorage.removeItem(UPLOADS_STORAGE_KEY);
    } catch {
      // Ignore
    }
  }, []);

  return (
    <ContentContext.Provider
      value={{
        content,
        hasLocalDraft,
        updateAndSaveDraft,
        resetLocalDraft,
        pendingUploads,
        registerPendingUpload,
        clearPendingUploads,
      }}
    >
      {children}
    </ContentContext.Provider>
  );
}

export function useSiteContent() {
  return useContext(ContentContext);
}
