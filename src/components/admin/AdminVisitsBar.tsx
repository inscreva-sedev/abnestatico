'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { BarChart3, RefreshCw, Users } from 'lucide-react';
import styles from '@/app/admin/admin.module.css';

interface VisitStats {
  today: { date: string; count: number; uniqueCount: number };
  yesterday: { date: string; count: number; uniqueCount: number };
  last7Days: { date: string; count: number; uniqueCount: number }[];
  last30Total: number;
  totalAllTime: number;
}

export default function AdminVisitsBar({ adminPinHash }: { adminPinHash: string }) {
  const [stats, setStats] = useState<VisitStats | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadStats = useCallback(async () => {
    if (!adminPinHash) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/visits', {
        headers: { 'x-admin-pin-hash': adminPinHash },
        cache: 'no-store',
      });
      const data = (await res.json()) as VisitStats & { error?: string };
      if (!res.ok) {
        setError(data.error || 'Não foi possível carregar as visitas.');
        return;
      }
      setStats(data);
    } catch {
      setError('Erro ao consultar o contador de visitas.');
    } finally {
      setLoading(false);
    }
  }, [adminPinHash]);

  useEffect(() => {
    void loadStats();
  }, [loadStats]);

  if (!stats && !error) return null;

  const last7Total = stats ? stats.last7Days.reduce((s, d) => s + d.count, 0) : 0;

  return (
    <div
      className={styles.card}
      style={{
        marginBottom: '1.25rem',
        padding: '0.95rem 1.2rem',
        gap: '0.75rem',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.75rem',
          flexWrap: 'wrap',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#173321', fontWeight: 700, fontSize: '0.88rem' }}>
          <BarChart3 size={16} />
          <span>Visitas do Site</span>
        </div>

        <button
          type="button"
          className={styles.btnSecondary}
          onClick={() => void loadStats()}
          disabled={loading}
          style={{ padding: '0.32rem 0.7rem', fontSize: '0.76rem' }}
        >
          <RefreshCw size={12} />
          <span>{loading ? 'A atualizar...' : 'Atualizar'}</span>
        </button>
      </div>

      {error ? (
        <span style={{ fontSize: '0.8rem', color: '#b91c1c' }}>{error}</span>
      ) : stats ? (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
            gap: '0.75rem',
          }}
        >
          <div style={{ background: '#f7f6f2', borderRadius: '10px', padding: '0.65rem 0.85rem' }}>
            <div style={{ fontSize: '0.72rem', color: '#6b7280', fontWeight: 700, textTransform: 'uppercase' }}>
              Hoje
            </div>
            <div style={{ fontSize: '1.35rem', fontWeight: 800, color: '#173321', lineHeight: 1.2 }}>
              {stats.today.count}
            </div>
            {stats.today.uniqueCount > 0 && (
              <div style={{ fontSize: '0.72rem', color: '#4b5563', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                <Users size={11} /> {stats.today.uniqueCount} únicos
              </div>
            )}
          </div>

          <div style={{ background: '#f7f6f2', borderRadius: '10px', padding: '0.65rem 0.85rem' }}>
            <div style={{ fontSize: '0.72rem', color: '#6b7280', fontWeight: 700, textTransform: 'uppercase' }}>
              Ontem
            </div>
            <div style={{ fontSize: '1.35rem', fontWeight: 800, color: '#173321', lineHeight: 1.2 }}>
              {stats.yesterday.count}
            </div>
          </div>

          <div style={{ background: '#f7f6f2', borderRadius: '10px', padding: '0.65rem 0.85rem' }}>
            <div style={{ fontSize: '0.72rem', color: '#6b7280', fontWeight: 700, textTransform: 'uppercase' }}>
              Últimos 7 dias
            </div>
            <div style={{ fontSize: '1.35rem', fontWeight: 800, color: '#173321', lineHeight: 1.2 }}>
              {last7Total}
            </div>
          </div>

          <div style={{ background: '#f7f6f2', borderRadius: '10px', padding: '0.65rem 0.85rem' }}>
            <div style={{ fontSize: '0.72rem', color: '#6b7280', fontWeight: 700, textTransform: 'uppercase' }}>
              Total
            </div>
            <div style={{ fontSize: '1.35rem', fontWeight: 800, color: '#b4821e', lineHeight: 1.2 }}>
              {stats.totalAllTime}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
