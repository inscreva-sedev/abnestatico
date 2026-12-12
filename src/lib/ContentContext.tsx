'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import rawDefaultContent from '@/data/siteContent.json';
import type { SiteContent } from '@/types/siteContent';
import { idbDelete, idbGet, idbSet } from '@/lib/cmsStorage';

export const DRAFT_STORAGE_KEY = 'abn_cms_draft_v1';
export const UPLOADS_STORAGE_KEY = 'abn_cms_pending_uploads_v1';

export const defaultSiteContent = rawDefaultContent as unknown as SiteContent;

export interface PendingUpload {
  id: string;
  targetPath: string; // e.g. public/uploads/1234-photo.jpg or public/uploads/1234-doc.pdf
  publicUrl: string;  // e.g. /uploads/1234-photo.jpg or /uploads/1234-doc.pdf
  base64Data: string; // raw base64 without data: prefix
  previewDataUrl: string;
  fileName?: string;
  mimeType?: string;
  sizeBytes?: number;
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
  lastSavedAt: number | null;
  storageError: string | null;
  dbSource: 'loading' | 'mongodb' | 'default';
  clearStorageError: () => void;
  updateAndSaveDraft: (next: SiteContent) => void;
  markPublished: (published: SiteContent) => void;
  resetLocalDraft: () => void;
  pendingUploads: Record<string, PendingUpload>;
  registerPendingUpload: (upload: PendingUpload) => void;
  clearPendingUploads: () => void;
}

const ContentContext = createContext<ContentContextValue>({
  content: defaultSiteContent,
  hasLocalDraft: false,
  lastSavedAt: null,
  storageError: null,
  dbSource: 'loading',
  clearStorageError: () => {},
  updateAndSaveDraft: () => {},
  markPublished: () => {},
  resetLocalDraft: () => {},
  pendingUploads: {},
  registerPendingUpload: () => {},
  clearPendingUploads: () => {},
});

function formatStorageError(err: unknown): string {
  const msg = err instanceof Error ? err.message : String(err);
  if (msg.toLowerCase().includes('quota')) {
    return 'Espaço local do navegador cheio ao guardar rascunho. Publique no GitHub ou remova ficheiros muito pesados.';
  }
  return `Não foi possível guardar o rascunho localmente: ${msg}`;
}

export function ContentProvider({ children }: { children: React.ReactNode }) {
  const [content, setContent] = useState<SiteContent>(defaultSiteContent);
  const [hasLocalDraft, setHasLocalDraft] = useState(false);
  const [lastSavedAt, setLastSavedAt] = useState<number | null>(null);
  const [storageError, setStorageError] = useState<string | null>(null);
  const [dbSource, setDbSource] = useState<'loading' | 'mongodb' | 'default'>('loading');
  const [pendingUploads, setPendingUploads] = useState<Record<string, PendingUpload>>({});

  useEffect(() => {
    let active = true;
    (async () => {
      let localDraftFound = false;

      try {
        const idbDraft = await idbGet<SiteContent>(DRAFT_STORAGE_KEY);
        if (active && idbDraft) {
          setContent(deepMerge(defaultSiteContent, idbDraft));
          setHasLocalDraft(true);
          localDraftFound = true;
        } else if (active) {
          const savedDraft = localStorage.getItem(DRAFT_STORAGE_KEY);
          if (savedDraft) {
            const parsed = JSON.parse(savedDraft);
            setContent(deepMerge(defaultSiteContent, parsed));
            setHasLocalDraft(true);
            localDraftFound = true;
          }
        }

        const idbUploads = await idbGet<Record<string, PendingUpload>>(UPLOADS_STORAGE_KEY);
        if (active && idbUploads) {
          setPendingUploads(idbUploads);
        } else if (active) {
          const savedUploads = localStorage.getItem(UPLOADS_STORAGE_KEY);
          if (savedUploads) {
            setPendingUploads(JSON.parse(savedUploads));
          }
        }
      } catch {
        // Ignore corrupt storage entries safely on initial load
      }

      try {
        const res = await fetch('/api/content', { cache: 'no-store' });
        if (!res.ok) {
          if (active) setDbSource('default');
          return;
        }
        const data = (await res.json()) as {
          source?: 'mongodb' | 'default';
          content?: SiteContent;
        };
        if (active) {
          setDbSource(data.source === 'mongodb' ? 'mongodb' : 'default');
          if (!localDraftFound && data.content) {
            setContent(deepMerge(defaultSiteContent, data.content));
          }
        }
      } catch {
        if (active) setDbSource('default');
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const clearStorageError = useCallback(() => {
    setStorageError(null);
  }, []);

  const updateAndSaveDraft = useCallback((next: SiteContent) => {
    setContent(next);
    setHasLocalDraft(true);
    setStorageError(null);

    void idbSet(DRAFT_STORAGE_KEY, next)
      .then(() => {
        setLastSavedAt(Date.now());
        // Clean legacy localStorage copy so it doesn't hit the 5MB quota
        try {
          localStorage.removeItem(DRAFT_STORAGE_KEY);
        } catch {
          // Ignore
        }
      })
      .catch(() => {
        try {
          localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(next));
          setLastSavedAt(Date.now());
        } catch (err) {
          setStorageError(formatStorageError(err));
        }
      });
  }, []);

  const markPublished = useCallback((published: SiteContent) => {
    setContent(published);
    setHasLocalDraft(false);
    setLastSavedAt(Date.now());
    setStorageError(null);
    setDbSource('mongodb');
    setPendingUploads({});
    void idbDelete(DRAFT_STORAGE_KEY);
    void idbDelete(UPLOADS_STORAGE_KEY);
    try {
      localStorage.removeItem(DRAFT_STORAGE_KEY);
      localStorage.removeItem(UPLOADS_STORAGE_KEY);
    } catch {
      // Ignore
    }
  }, []);

  const resetLocalDraft = useCallback(() => {
    setHasLocalDraft(false);
    setLastSavedAt(null);
    setStorageError(null);
    setPendingUploads({});
    void idbDelete(DRAFT_STORAGE_KEY);
    void idbDelete(UPLOADS_STORAGE_KEY);
    try {
      localStorage.removeItem(DRAFT_STORAGE_KEY);
      localStorage.removeItem(UPLOADS_STORAGE_KEY);
    } catch {
      // Ignore storage error
    }
    fetch('/api/content', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { source?: 'mongodb' | 'default'; content?: SiteContent } | null) => {
        if (data?.content) {
          setContent(deepMerge(defaultSiteContent, data.content));
          setDbSource(data.source === 'mongodb' ? 'mongodb' : 'default');
        } else {
          setContent(defaultSiteContent);
        }
      })
      .catch(() => setContent(defaultSiteContent));
  }, []);

  const registerPendingUpload = useCallback((upload: PendingUpload) => {
    setStorageError(null);
    setPendingUploads((prev) => {
      const next = { ...prev, [upload.previewDataUrl]: upload };
      void idbSet(UPLOADS_STORAGE_KEY, next)
        .then(() => {
          try {
            localStorage.removeItem(UPLOADS_STORAGE_KEY);
          } catch {
            // Ignore
          }
        })
        .catch(() => {
          try {
            localStorage.setItem(UPLOADS_STORAGE_KEY, JSON.stringify(next));
          } catch (err) {
            setStorageError(formatStorageError(err));
          }
        });
      return next;
    });
  }, []);

  const clearPendingUploads = useCallback(() => {
    setPendingUploads({});
    void idbDelete(UPLOADS_STORAGE_KEY);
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
        lastSavedAt,
        storageError,
        dbSource,
        clearStorageError,
        updateAndSaveDraft,
        markPublished,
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
