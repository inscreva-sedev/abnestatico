'use client';

import Link from 'next/link';
import { useSiteContent } from '@/lib/ContentContext';

export default function DraftPreviewBanner() {
  const { hasLocalDraft, resetLocalDraft } = useSiteContent();

  if (!hasLocalDraft) return null;

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '12px',
        left: '50%',
        transform: 'translateX(-50%)',
        maxWidth: 'calc(100vw - 140px)',
        zIndex: 9990,
        background: '#173321',
        color: '#ffffff',
        border: '1.5px solid #dfb048',
        borderRadius: '12px',
        padding: '0.55rem 0.9rem',
        boxShadow: '0 12px 30px rgba(0, 0, 0, 0.25)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.65rem',
        fontSize: '0.78rem',
        flexWrap: 'wrap',
      }}
    >
      <span style={{ color: '#dfb048', fontWeight: 700 }}>Pré-visualização local ativa</span>
      <Link
        href="/admin"
        style={{
          background: '#dfb048',
          color: '#173321',
          padding: '0.35rem 0.7rem',
          borderRadius: '6px',
          fontWeight: 700,
          textDecoration: 'none',
        }}
      >
        Voltar ao Painel / Publicar
      </Link>
      <button
        type="button"
        onClick={resetLocalDraft}
        style={{
          background: 'transparent',
          color: 'rgba(255,255,255,0.8)',
          border: '1px solid rgba(255,255,255,0.28)',
          padding: '0.32rem 0.65rem',
          borderRadius: '6px',
          cursor: 'pointer',
          fontSize: '0.76rem',
        }}
      >
        Descartar
      </button>
    </div>
  );
}
