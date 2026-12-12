'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { BadgeCheck, Clock, ExternalLink, PlayCircle, RefreshCw, Trash2, XCircle } from 'lucide-react';
import styles from '@/app/admin/admin.module.css';

type StartupStatus = 'pendente' | 'em_analise' | 'verificada' | 'rejeitada';

interface AdminStartup {
  id: string;
  name: string;
  founder: string;
  email: string;
  whatsapp: string;
  country: string;
  sector: string;
  stage: string;
  fundingAmount: string;
  useOfFunds: string;
  estimates: string;
  summary: string;
  pitchDeckUrl?: string;
  pitchVideoUrl?: string;
  status: StartupStatus;
  createdAt: string;
}

interface AdminInvestorInterest {
  id: string;
  startupId: string;
  startupName: string;
  investorName: string;
  email: string;
  whatsapp: string;
  ticketRange: string;
  message: string;
  createdAt: string;
}

const STATUS_LABELS: Record<StartupStatus, string> = {
  pendente: 'Pendente',
  em_analise: 'Em análise',
  verificada: 'Verificada (Publicada)',
  rejeitada: 'Rejeitada',
};

const STATUS_COLORS: Record<StartupStatus, { bg: string; color: string; border: string }> = {
  pendente: { bg: '#fffbeb', color: '#92400e', border: '#fde68a' },
  em_analise: { bg: '#eff6ff', color: '#1e40af', border: '#bfdbfe' },
  verificada: { bg: '#ecfdf5', color: '#065f46', border: '#a7f3d0' },
  rejeitada: { bg: '#fef2f2', color: '#b91c1c', border: '#fecaca' },
};

export default function AdminStartupsPanel({ adminPinHash }: { adminPinHash: string }) {
  const [startups, setStartups] = useState<AdminStartup[]>([]);
  const [interests, setInterests] = useState<AdminInvestorInterest[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [view, setView] = useState<'startups' | 'interests'>('startups');

  const loadAll = useCallback(async () => {
    if (!adminPinHash) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/startups', {
        headers: { 'x-admin-pin-hash': adminPinHash },
        cache: 'no-store',
      });
      const data = (await res.json()) as {
        startups?: AdminStartup[];
        interests?: AdminInvestorInterest[];
        error?: string;
      };
      if (!res.ok) {
        setError(data.error || 'Erro ao carregar startups.');
        return;
      }
      setStartups(data.startups || []);
      setInterests(data.interests || []);
    } catch {
      setError('Erro de ligação ao carregar dados.');
    } finally {
      setLoading(false);
    }
  }, [adminPinHash]);

  useEffect(() => {
    void loadAll();
  }, [loadAll]);

  const updateStatus = async (id: string, status: StartupStatus) => {
    setError(null);
    setFeedback(null);
    try {
      const res = await fetch('/api/startups', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-pin-hash': adminPinHash,
        },
        body: JSON.stringify({ action: 'update_status', id, status }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(data.error || 'Falha ao atualizar estado.');
        return;
      }
      setStartups((prev) => prev.map((s) => (s.id === id ? { ...s, status } : s)));
      setFeedback(`Estado atualizado para "${STATUS_LABELS[status]}".`);
    } catch {
      setError('Erro ao atualizar estado.');
    }
  };

  const deleteStartup = async (id: string) => {
    setError(null);
    setFeedback(null);
    try {
      const res = await fetch('/api/startups', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-pin-hash': adminPinHash,
        },
        body: JSON.stringify({ action: 'delete_startup', id }),
      });
      if (!res.ok) return;
      setStartups((prev) => prev.filter((s) => s.id !== id));
      setFeedback('Candidatura removida.');
    } catch {
      setError('Erro ao remover candidatura.');
    }
  };

  const deleteInterest = async (id: string) => {
    setError(null);
    try {
      const res = await fetch('/api/startups', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-pin-hash': adminPinHash,
        },
        body: JSON.stringify({ action: 'delete_interest', id }),
      });
      if (!res.ok) return;
      setInterests((prev) => prev.filter((i) => i.id !== id));
    } catch {
      setError('Erro ao remover registo.');
    }
  };

  const pendingCount = startups.filter((s) => s.status === 'pendente').length;
  const verifiedCount = startups.filter((s) => s.status === 'verificada').length;

  return (
    <>
      <div className={styles.sectionHeader}>
        <div>
          <h2 className={styles.sectionTitle}>Startups & Investidores</h2>
          <p className={styles.sectionHint}>
            Verifique candidaturas antes de publicar na vitrine pública e acompanhe os investidores interessados.
          </p>
        </div>

        <button type="button" className={styles.btnSecondary} onClick={() => void loadAll()} disabled={loading}>
          <RefreshCw size={14} />
          <span>{loading ? 'A atualizar...' : 'Atualizar'}</span>
        </button>
      </div>

      {feedback && <div className={styles.successBox} style={{ marginBottom: '1rem' }}>{feedback}</div>}
      {error && <div className={styles.errorBox} style={{ marginBottom: '1rem' }}>{error}</div>}

      <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
        <button
          type="button"
          className={view === 'startups' ? styles.btnForest : styles.btnSecondary}
          onClick={() => setView('startups')}
        >
          Startups ({startups.length} · {pendingCount} pendentes · {verifiedCount} verificadas)
        </button>
        <button
          type="button"
          className={view === 'interests' ? styles.btnForest : styles.btnSecondary}
          onClick={() => setView('interests')}
        >
          Interesses de Investidores ({interests.length})
        </button>
      </div>

      {view === 'startups' && (
        <>
          {startups.length === 0 && (
            <div className={styles.card}>
              <p style={{ margin: 0, color: '#4b5563', fontSize: '0.9rem' }}>
                Ainda não existem candidaturas de startups submetidas pelo site.
              </p>
            </div>
          )}

          {startups.map((st) => {
            const pill = STATUS_COLORS[st.status];
            return (
              <div key={st.id} className={styles.card}>
                <div className={styles.cardTitleRow}>
                  <div>
                    <h3 className={styles.cardHeading}>{st.name}</h3>
                    <span style={{ fontSize: '0.8rem', color: '#6b7280' }}>
                      {st.sector} · {st.country} · {st.stage} · {st.createdAt.slice(0, 10)}
                    </span>
                  </div>
                  <span
                    style={{
                      background: pill.bg,
                      color: pill.color,
                      border: `1px solid ${pill.border}`,
                      padding: '0.28rem 0.65rem',
                      borderRadius: '999px',
                      fontSize: '0.74rem',
                      fontWeight: 700,
                    }}
                  >
                    {STATUS_LABELS[st.status]}
                  </span>
                </div>

                <div className={styles.grid2} style={{ fontSize: '0.86rem', color: '#374151' }}>
                  <div><strong>Fundador(a):</strong> {st.founder}</div>
                  <div><strong>Investimento pretendido:</strong> {st.fundingAmount}</div>
                  <div><strong>Email:</strong> {st.email}</div>
                  <div><strong>WhatsApp:</strong> {st.whatsapp || '—'}</div>
                </div>

                <p style={{ margin: 0, fontSize: '0.88rem', color: '#374151', lineHeight: 1.55 }}>
                  <strong>Resumo:</strong> {st.summary}
                </p>

                {st.useOfFunds && (
                  <p style={{ margin: 0, fontSize: '0.85rem', color: '#4b5563' }}>
                    <strong>Uso do capital:</strong> {st.useOfFunds}
                  </p>
                )}

                {st.estimates && (
                  <p style={{ margin: 0, fontSize: '0.85rem', color: '#4b5563' }}>
                    <strong>Estimativas / Metas:</strong> {st.estimates}
                  </p>
                )}

                {(st.pitchDeckUrl || st.pitchVideoUrl) && (
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    {st.pitchDeckUrl && (
                      <a
                        href={st.pitchDeckUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.btnSecondary}
                        style={{ width: 'fit-content', textDecoration: 'none' }}
                      >
                        <ExternalLink size={14} /> Abrir Pitch Deck (PDF)
                      </a>
                    )}
                    {st.pitchVideoUrl && (
                      <a
                        href={st.pitchVideoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.btnSecondary}
                        style={{ width: 'fit-content', textDecoration: 'none' }}
                      >
                        <PlayCircle size={14} /> Abrir Vídeo Pitch
                      </a>
                    )}
                  </div>
                )}

                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', paddingTop: '0.5rem', borderTop: '1px solid #f0f1ed' }}>
                  <button
                    type="button"
                    className={styles.btnForest}
                    onClick={() => void updateStatus(st.id, 'verificada')}
                    disabled={st.status === 'verificada'}
                  >
                    <BadgeCheck size={14} /> Aprovar & Publicar
                  </button>
                  <button
                    type="button"
                    className={styles.btnSecondary}
                    onClick={() => void updateStatus(st.id, 'em_analise')}
                    disabled={st.status === 'em_analise'}
                  >
                    <Clock size={14} /> Em análise
                  </button>
                  <button
                    type="button"
                    className={styles.btnSecondary}
                    onClick={() => void updateStatus(st.id, 'rejeitada')}
                    disabled={st.status === 'rejeitada'}
                  >
                    <XCircle size={14} /> Rejeitar
                  </button>
                  <button
                    type="button"
                    className={styles.btnDanger}
                    onClick={() => void deleteStartup(st.id)}
                  >
                    <Trash2 size={14} /> Eliminar
                  </button>
                </div>
              </div>
            );
          })}
        </>
      )}

      {view === 'interests' && (
        <>
          {interests.length === 0 && (
            <div className={styles.card}>
              <p style={{ margin: 0, color: '#4b5563', fontSize: '0.9rem' }}>
                Ainda não existem interesses de investidores registados.
              </p>
            </div>
          )}

          {interests.map((inv) => (
            <div key={inv.id} className={styles.card}>
              <div className={styles.cardTitleRow}>
                <div>
                  <h3 className={styles.cardHeading}>{inv.investorName}</h3>
                  <span style={{ fontSize: '0.8rem', color: '#6b7280' }}>
                    Startup: <strong>{inv.startupName}</strong> · {inv.createdAt.slice(0, 10)}
                  </span>
                </div>
                <button type="button" className={styles.btnDanger} onClick={() => void deleteInterest(inv.id)}>
                  <Trash2 size={13} /> Eliminar
                </button>
              </div>
              <div className={styles.grid2} style={{ fontSize: '0.86rem', color: '#374151' }}>
                <div><strong>Email:</strong> {inv.email}</div>
                <div><strong>WhatsApp:</strong> {inv.whatsapp || '—'}</div>
                <div><strong>Valor estimado:</strong> {inv.ticketRange || '—'}</div>
              </div>
              {inv.message && (
                <p style={{ margin: 0, fontSize: '0.88rem', color: '#374151' }}>{inv.message}</p>
              )}
            </div>
          ))}
        </>
      )}
    </>
  );
}
