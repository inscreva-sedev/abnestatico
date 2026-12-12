'use client';

import { useEffect } from 'react';

const VISIT_SESSION_KEY = 'abn_visit_counted_date_v1';
const VISIT_ID_KEY = 'abn_visit_sid_v1';

export default function VisitTracker() {
  useEffect(() => {
    try {
      const today = new Date().toISOString().slice(0, 10);
      if (sessionStorage.getItem(VISIT_SESSION_KEY) === today) return;
      sessionStorage.setItem(VISIT_SESSION_KEY, today);

      let sessionId = localStorage.getItem(VISIT_ID_KEY);
      if (!sessionId) {
        sessionId = `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
        localStorage.setItem(VISIT_ID_KEY, sessionId);
      }

      fetch('/api/visits', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId }),
        keepalive: true,
      }).catch(() => {
        // Ignore network errors silently for public visitors
      });
    } catch {
      // Ignore storage errors silently
    }
  }, []);

  return null;
}
