'use client';

import { useEffect, useState } from 'react';
import { Sparkles, X } from 'lucide-react';

const SESSION_KEY = 'abn_ny_countdown_seen_v1';
const AUTO_HIDE_MS = 6500;

export default function NewYearCountdownToast() {
  const [info, setInfo] = useState<{ daysLeft: number; targetYear: number } | null>(null);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(SESSION_KEY) === '1') return;

      const now = new Date();
      const month = now.getMonth(); // 0 = Jan, 11 = Dec
      // Show in November/December (or Jan 1st)
      if (month !== 10 && month !== 11) return;

      const targetYear = now.getFullYear() + 1;
      const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const startOfNewYear = new Date(targetYear, 0, 1);
      const diffMs = startOfNewYear.getTime() - startOfToday.getTime();
      const daysLeft = Math.max(0, Math.round(diffMs / (1000 * 60 * 60 * 24)));

      sessionStorage.setItem(SESSION_KEY, '1');
      queueMicrotask(() => setInfo({ daysLeft, targetYear }));

      const hideTimer = setTimeout(() => {
        setLeaving(true);
        setTimeout(() => setInfo(null), 400);
      }, AUTO_HIDE_MS);

      return () => clearTimeout(hideTimer);
    } catch {
      // Ignore storage errors cleanly
    }
  }, []);

  if (!info) return null;

  const dismiss = () => {
    setLeaving(true);
    setTimeout(() => setInfo(null), 320);
  };

  const label =
    info.daysLeft === 0
      ? `Feliz ${info.targetYear}!`
      : info.daysLeft === 1
        ? `Falta 1 dia para ${info.targetYear}`
        : `Faltam ${info.daysLeft} dias para ${info.targetYear}`;

  return (
    <>
      <style>{`
        @keyframes abnNyIn {
          from { opacity: 0; transform: translateY(-14px) scale(0.96); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes abnNyOut {
          from { opacity: 1; transform: translateY(0) scale(1); }
          to   { opacity: 0; transform: translateY(-10px) scale(0.96); }
        }
        @keyframes abnNyProgress {
          from { transform: scaleX(1); }
          to   { transform: scaleX(0); }
        }
      `}</style>

      <div
        role="status"
        aria-live="polite"
        style={{
          position: 'fixed',
          top: '96px',
          right: '16px',
          zIndex: 9995,
          background: 'linear-gradient(135deg, #173321 0%, #214930 100%)',
          color: '#ffffff',
          border: '1px solid rgba(223, 176, 72, 0.55)',
          borderRadius: '14px',
          padding: '0.7rem 0.9rem 0.85rem',
          boxShadow: '0 14px 32px rgba(0, 0, 0, 0.28)',
          display: 'flex',
          alignItems: 'center',
          gap: '0.65rem',
          maxWidth: 'calc(100vw - 32px)',
          overflow: 'hidden',
          animation: leaving
            ? 'abnNyOut 0.32s ease forwards'
            : 'abnNyIn 0.42s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        }}
      >
        <div
          style={{
            width: '32px',
            height: '32px',
            borderRadius: '10px',
            background: 'rgba(223, 176, 72, 0.16)',
            color: '#dfb048',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <Sparkles size={17} />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1px' }}>
          <span style={{ fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#dfb048' }}>
            Contagem para o Ano Novo
          </span>
          <span style={{ fontSize: '0.9rem', fontWeight: 700, color: '#ffffff', lineHeight: 1.25 }}>
            {label}
          </span>
        </div>

        <button
          type="button"
          onClick={dismiss}
          aria-label="Fechar"
          style={{
            marginLeft: '0.25rem',
            background: 'rgba(255, 255, 255, 0.1)',
            border: 'none',
            color: 'rgba(255, 255, 255, 0.85)',
            width: '24px',
            height: '24px',
            borderRadius: '999px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            flexShrink: 0,
          }}
        >
          <X size={13} />
        </button>

        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            height: '3px',
            background: 'rgba(255, 255, 255, 0.12)',
          }}
        >
          <div
            style={{
              height: '100%',
              background: '#dfb048',
              transformOrigin: 'left center',
              animation: `abnNyProgress ${AUTO_HIDE_MS}ms linear forwards`,
            }}
          />
        </div>
      </div>
    </>
  );
}
