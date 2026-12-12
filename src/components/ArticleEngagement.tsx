'use client';

import React, { useEffect, useState } from 'react';
import { Heart, MessageSquare, Send } from 'lucide-react';

interface ArticleComment {
  id: string;
  name: string;
  text: string;
  createdAt: string;
}

const VISITOR_KEY = 'abn_visitor_id_v1';

function getVisitorId(): string {
  try {
    let id = localStorage.getItem(VISITOR_KEY);
    if (!id) {
      id = `v-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
      localStorage.setItem(VISITOR_KEY, id);
    }
    return id;
  } catch {
    return 'anonymous';
  }
}

function formatDate(iso: string): string {
  try {
    return new Date(iso).toLocaleString('pt-PT', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return '';
  }
}

export default function ArticleEngagement({ articleId }: { articleId: string }) {
  const [likes, setLikes] = useState(0);
  const [liked, setLiked] = useState(false);
  const [comments, setComments] = useState<ArticleComment[]>([]);
  const [loading, setLoading] = useState(true);
  const [liking, setLiking] = useState(false);

  const [name, setName] = useState('');
  const [text, setText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    setFeedback(null);
    const visitorId = getVisitorId();

    fetch(
      `/api/articles/engage?articleId=${encodeURIComponent(articleId)}&visitorId=${encodeURIComponent(visitorId)}`,
      { cache: 'no-store' }
    )
      .then((res) => (res.ok ? res.json() : null))
      .then(
        (
          data: { likes?: number; liked?: boolean; comments?: ArticleComment[] } | null
        ) => {
          if (!active || !data) return;
          setLikes(data.likes || 0);
          setLiked(Boolean(data.liked));
          setComments(data.comments || []);
        }
      )
      .catch(() => {
        // Ignore silently
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [articleId]);

  const handleToggleLike = async () => {
    if (liking) return;
    setLiking(true);
    setError(null);
    const visitorId = getVisitorId();
    try {
      const res = await fetch('/api/articles/engage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'toggle_like',
          articleId,
          visitorId,
        }),
      });
      const data = (await res.json()) as {
        likes?: number;
        liked?: boolean;
        error?: string;
      };
      if (!res.ok) {
        setError(data.error || 'Não foi possível registar o gosto.');
        return;
      }
      setLikes(data.likes ?? likes);
      setLiked(Boolean(data.liked));
    } catch {
      setError('Erro de ligação ao enviar gosto.');
    } finally {
      setLiking(false);
    }
  };

  const handleSubmitComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setError(null);
    setFeedback(null);

    if (name.trim().length < 2) {
      setError('Indique o seu nome (mín. 2 caracteres).');
      return;
    }
    if (text.trim().length < 2) {
      setError('Escreva o seu comentário.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/articles/engage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'add_comment',
          articleId,
          name: name.trim(),
          text: text.trim(),
        }),
      });
      const data = (await res.json()) as {
        comments?: ArticleComment[];
        error?: string;
      };
      if (!res.ok) {
        setError(data.error || 'Não foi possível publicar o comentário.');
        return;
      }
      setComments(data.comments || []);
      setText('');
      setFeedback('Comentário publicado!');
    } catch {
      setError('Erro de ligação ao publicar comentário.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      style={{
        marginTop: '2rem',
        paddingTop: '1.5rem',
        borderTop: '1px solid #e5e7eb',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.15rem',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
        <button
          type="button"
          onClick={handleToggleLike}
          disabled={liking}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
            padding: '0.48rem 0.95rem',
            borderRadius: '999px',
            border: `1px solid ${liked ? '#e11d48' : '#d1d5db'}`,
            background: liked ? '#fff1f2' : '#ffffff',
            color: liked ? '#be123c' : '#374151',
            fontWeight: 700,
            fontSize: '0.84rem',
            cursor: 'pointer',
          }}
        >
          <Heart size={15} fill={liked ? '#e11d48' : 'none'} color={liked ? '#e11d48' : '#374151'} />
          <span>{liked ? 'Gostei' : 'Gostar'}</span>
          <span>({likes})</span>
        </button>

        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            color: '#4b5563',
            fontSize: '0.84rem',
            fontWeight: 600,
          }}
        >
          <MessageSquare size={15} />
          <span>{comments.length} comentário(s)</span>
        </span>
      </div>

      <form
        onSubmit={handleSubmitComment}
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '0.6rem',
          background: '#f8faf8',
          border: '1px solid #e2e8e2',
          borderRadius: '12px',
          padding: '0.95rem',
        }}
      >
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="O seu nome"
          maxLength={60}
          style={{
            width: '100%',
            padding: '0.55rem 0.75rem',
            borderRadius: '8px',
            border: '1px solid #d1d5db',
            fontSize: '0.88rem',
            color: '#111827',
            background: '#ffffff',
          }}
        />
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Escreva o seu comentário sobre esta notícia..."
          rows={3}
          maxLength={800}
          style={{
            width: '100%',
            padding: '0.55rem 0.75rem',
            borderRadius: '8px',
            border: '1px solid #d1d5db',
            fontSize: '0.88rem',
            color: '#111827',
            background: '#ffffff',
            resize: 'vertical',
          }}
        />
        {error && (
          <span style={{ color: '#b91c1c', fontSize: '0.8rem', fontWeight: 600 }}>
            {error}
          </span>
        )}
        {feedback && (
          <span style={{ color: '#065f46', fontSize: '0.8rem', fontWeight: 600 }}>
            {feedback}
          </span>
        )}
        <button
          type="submit"
          disabled={submitting}
          style={{
            alignSelf: 'flex-start',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            padding: '0.52rem 1rem',
            borderRadius: '8px',
            border: 'none',
            background: '#173321',
            color: '#ffffff',
            fontSize: '0.84rem',
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          <Send size={14} />
          <span>{submitting ? 'A publicar...' : 'Publicar comentário'}</span>
        </button>
      </form>

      {!loading && comments.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          {comments.map((c) => (
            <div
              key={c.id}
              style={{
                background: '#ffffff',
                border: '1px solid #e5e7eb',
                borderRadius: '10px',
                padding: '0.75rem 0.9rem',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '0.5rem',
                  marginBottom: '0.25rem',
                  flexWrap: 'wrap',
                }}
              >
                <strong style={{ fontSize: '0.86rem', color: '#173321' }}>
                  {c.name}
                </strong>
                <span style={{ fontSize: '0.72rem', color: '#6b7280' }}>
                  {formatDate(c.createdAt)}
                </span>
              </div>
              <p
                style={{
                  margin: 0,
                  fontSize: '0.88rem',
                  color: '#374151',
                  lineHeight: 1.5,
                  whiteSpace: 'pre-wrap',
                }}
              >
                {c.text}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
