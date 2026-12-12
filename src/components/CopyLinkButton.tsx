'use client';

import React, { useState } from 'react';
import { Check, Share2 } from 'lucide-react';

export function buildShareUrl(param: string, id: string, hash: string): string {
  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  const query = `?${encodeURIComponent(param)}=${encodeURIComponent(id)}`;
  const fragment = hash ? `#${hash.replace(/^#/, '')}` : '';
  return `${origin}/${query}${fragment}`;
}

export default function CopyLinkButton({
  param,
  id,
  hash,
  label = 'Copiar link',
  style,
}: {
  param: string;
  id: string;
  hash: string;
  label?: string;
  style?: React.CSSProperties;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const url = buildShareUrl(param, id, hash);
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = url;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      title="Copiar link individual para partilhar"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.35rem',
        padding: '0.42rem 0.8rem',
        borderRadius: '8px',
        background: copied ? '#ecfdf5' : '#f7f6f2',
        color: copied ? '#065f46' : '#173321',
        border: `1px solid ${copied ? '#a7f3d0' : '#d4d8cf'}`,
        fontSize: '0.78rem',
        fontWeight: 700,
        cursor: 'pointer',
        ...style,
      }}
    >
      {copied ? <Check size={13} /> : <Share2 size={13} />}
      <span>{copied ? 'Link copiado!' : label}</span>
    </button>
  );
}
