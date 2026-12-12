'use client';

import React, { useCallback, useEffect, useState } from 'react';
import {
  BadgeCheck,
  Clock,
  ExternalLink,
  ImagePlus,
  Pencil,
  PlayCircle,
  Plus,
  RefreshCw,
  Save,
  Trash2,
  X,
  XCircle,
} from 'lucide-react';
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
  images?: string[];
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

const EMPTY_DRAFT: Omit<AdminStartup, 'id' | 'createdAt'> = {
  name: '',
  founder: '',
  email: '',
  whatsapp: '',
  country: 'Moçambique',
  sector: '',
  stage: 'MVP',
  fundingAmount: '',
  useOfFunds: '',
  estimates: '',
  summary: '',
  pitchDeckUrl: '',
  pitchVideoUrl: '',
  images: [],
  status: 'verificada',
};

function compressImageToBase64(file: File): Promise<{ base64Data: string; mimeType: string; fileName: string }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Falha ao ler imagem.'));
    reader.onload = () => {
      const rawUrl = typeof reader.result === 'string' ? reader.result : '';
      if (!rawUrl) return reject(new Error('Imagem vazia.'));

      const img = new Image();
      img.onerror = () => {
        const base64Data = rawUrl.includes(',') ? rawUrl.split(',')[1] : rawUrl;
        resolve({ base64Data, mimeType: file.type || 'image/jpeg', fileName: file.name });
      };
      img.onload = () => {
        const MAX_DIM = 1400;
        let { width, height } = img;
        if (width > MAX_DIM || height > MAX_DIM) {
          if (width >= height) {
            height = Math.round((height * MAX_DIM) / width);
            width = MAX_DIM;
          } else {
            width = Math.round((width * MAX_DIM) / height);
            height = MAX_DIM;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          const base64Data = rawUrl.includes(',') ? rawUrl.split(',')[1] : rawUrl;
          return resolve({ base64Data, mimeType: file.type || 'image/jpeg', fileName: file.name });
        }
        ctx.drawImage(img, 0, 0, width, height);
        const outUrl = canvas.toDataURL('image/jpeg', 0.82);
        const base64Data = outUrl.includes(',') ? outUrl.split(',')[1] : outUrl;
        resolve({
          base64Data,
          mimeType: 'image/jpeg',
          fileName: file.name.replace(/\.[^.]+$/, '') + '.jpg',
        });
      };
      img.src = rawUrl;
    };
    reader.readAsDataURL(file);
  });
}

function StartupFormEditor({
  title,
  initial,
  adminPinHash,
  saving,
  onCancel,
  onSave,
}: {
  title: string;
  initial: Omit<AdminStartup, 'id' | 'createdAt'>;
  adminPinHash: string;
  saving: boolean;
  onCancel: () => void;
  onSave: (draft: Omit<AdminStartup, 'id' | 'createdAt'>) => void;
}) {
  const [draft, setDraft] = useState(initial);
  const [uploading, setUploading] = useState(false);
  const [uploadErr, setUploadErr] = useState<string | null>(null);
  const [manualImgUrl, setManualImgUrl] = useState('');

  const handleImageFiles = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    e.target.value = '';
    if (files.length === 0) return;

    setUploading(true);
    setUploadErr(null);
    const added: string[] = [];
    try {
      for (const file of files) {
        const compressed = await compressImageToBase64(file);
        const res = await fetch('/api/files', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-admin-pin-hash': adminPinHash,
          },
          body: JSON.stringify(compressed),
        });
        const data = (await res.json()) as { url?: string; error?: string };
        if (!res.ok || !data.url) {
          throw new Error(data.error || `Falha ao enviar ${file.name}`);
        }
        added.push(data.url);
      }
      setDraft((prev) => ({
        ...prev,
        images: [...(prev.images || []), ...added].slice(0, 10),
      }));
    } catch (err) {
      setUploadErr(err instanceof Error ? err.message : 'Erro ao carregar imagem.');
    } finally {
      setUploading(false);
    }
  };

  const addManualImage = () => {
    const trimmed = manualImgUrl.trim();
    if (!trimmed) return;
    setDraft((prev) => ({
      ...prev,
      images: [...(prev.images || []), trimmed].slice(0, 10),
    }));
    setManualImgUrl('');
  };

  return (
    <div className={styles.card} style={{ borderColor: '#173321', borderWidth: '1.5px' }}>
      <div className={styles.cardTitleRow}>
        <h3 className={styles.cardHeading}>{title}</h3>
        <button type="button" className={styles.btnSecondary} onClick={onCancel}>
          <X size={14} /> Cancelar
        </button>
      </div>

      <div className={styles.grid2}>
        <div className={styles.field}>
          <label className={styles.label}>Nome da startup *</label>
          <input className={styles.input} value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} />
        </div>
        <div className={styles.field}>
          <label className={styles.label}>Fundador(a)</label>
          <input className={styles.input} value={draft.founder} onChange={(e) => setDraft({ ...draft, founder: e.target.value })} />
        </div>
        <div className={styles.field}>
          <label className={styles.label}>Email</label>
          <input className={styles.input} type="email" value={draft.email} onChange={(e) => setDraft({ ...draft, email: e.target.value })} />
        </div>
        <div className={styles.field}>
          <label className={styles.label}>WhatsApp</label>
          <input className={styles.input} value={draft.whatsapp} onChange={(e) => setDraft({ ...draft, whatsapp: e.target.value })} />
        </div>
        <div className={styles.field}>
          <label className={styles.label}>País</label>
          <input className={styles.input} value={draft.country} onChange={(e) => setDraft({ ...draft, country: e.target.value })} />
        </div>
        <div className={styles.field}>
          <label className={styles.label}>Setor</label>
          <input className={styles.input} value={draft.sector} onChange={(e) => setDraft({ ...draft, sector: e.target.value })} />
        </div>
        <div className={styles.field}>
          <label className={styles.label}>Estágio</label>
          <select className={styles.select} value={draft.stage} onChange={(e) => setDraft({ ...draft, stage: e.target.value })}>
            <option value="Ideia">Ideia</option>
            <option value="MVP">MVP / Protótipo</option>
            <option value="Operação">Em operação</option>
            <option value="Crescimento">Crescimento / Escala</option>
          </select>
        </div>
        <div className={styles.field}>
          <label className={styles.label}>Estado de verificação</label>
          <select
            className={styles.select}
            value={draft.status}
            onChange={(e) => setDraft({ ...draft, status: e.target.value as StartupStatus })}
          >
            <option value="pendente">Pendente</option>
            <option value="em_analise">Em análise</option>
            <option value="verificada">Verificada (Publicada)</option>
            <option value="rejeitada">Rejeitada</option>
          </select>
        </div>
        <div className={styles.field}>
          <label className={styles.label}>Investimento pretendido *</label>
          <input className={styles.input} value={draft.fundingAmount} onChange={(e) => setDraft({ ...draft, fundingAmount: e.target.value })} />
        </div>
        <div className={styles.field}>
          <label className={styles.label}>Link do Vídeo Pitch (YouTube / Vimeo)</label>
          <input className={styles.input} value={draft.pitchVideoUrl || ''} onChange={(e) => setDraft({ ...draft, pitchVideoUrl: e.target.value })} placeholder="https://www.youtube.com/watch?v=..." />
        </div>
      </div>

      <div className={styles.field}>
        <label className={styles.label}>Link do Pitch Deck (PDF / Google Drive)</label>
        <input className={styles.input} value={draft.pitchDeckUrl || ''} onChange={(e) => setDraft({ ...draft, pitchDeckUrl: e.target.value })} placeholder="https://..." />
      </div>

      <div className={styles.field}>
        <label className={styles.label}>Resumo do negócio *</label>
        <textarea rows={3} className={styles.textarea} value={draft.summary} onChange={(e) => setDraft({ ...draft, summary: e.target.value })} />
      </div>

      <div className={styles.field}>
        <label className={styles.label}>Como será usado o capital?</label>
        <textarea rows={2} className={styles.textarea} value={draft.useOfFunds} onChange={(e) => setDraft({ ...draft, useOfFunds: e.target.value })} />
      </div>

      <div className={styles.field}>
        <label className={styles.label}>Estimativas / Projeções financeiras</label>
        <textarea rows={2} className={styles.textarea} value={draft.estimates} onChange={(e) => setDraft({ ...draft, estimates: e.target.value })} />
      </div>

      <div className={styles.field}>
        <label className={styles.label}>Galeria de imagens da startup (até 10)</label>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <label className={styles.btnSecondary} style={{ width: 'fit-content' }}>
            <ImagePlus size={14} />
            <span>{uploading ? 'A enviar...' : 'Carregar imagens do computador'}</span>
            <input type="file" accept="image/*" multiple onChange={handleImageFiles} style={{ display: 'none' }} disabled={uploading} />
          </label>

          <input
            type="text"
            className={styles.input}
            value={manualImgUrl}
            onChange={(e) => setManualImgUrl(e.target.value)}
            placeholder="Ou cole o URL da imagem (https://...)"
            style={{ flex: 1, minWidth: '200px' }}
          />
          <button type="button" className={styles.btnSecondary} onClick={addManualImage}>
            Adicionar URL
          </button>
        </div>
        {uploadErr && <span style={{ color: '#b91c1c', fontSize: '0.8rem', fontWeight: 600 }}>{uploadErr}</span>}

        {(draft.images || []).length > 0 && (
          <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
            {(draft.images || []).map((imgUrl, idx) => (
              <div key={`${imgUrl}-${idx}`} style={{ position: 'relative', width: '96px', height: '72px' }}>
                <img
                  src={imgUrl}
                  alt={`Imagem ${idx + 1}`}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '8px', border: '1px solid #d1d5db' }}
                />
                <button
                  type="button"
                  onClick={() =>
                    setDraft((prev) => ({
                      ...prev,
                      images: (prev.images || []).filter((_, i) => i !== idx),
                    }))
                  }
                  title="Remover imagem"
                  style={{
                    position: 'absolute',
                    top: '-6px',
                    right: '-6px',
                    width: '20px',
                    height: '20px',
                    borderRadius: '999px',
                    border: 'none',
                    background: '#b91c1c',
                    color: '#fff',
                    fontSize: '0.75rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  &times;
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
        <button
          type="button"
          className={styles.btnForest}
          disabled={saving || uploading}
          onClick={() => onSave(draft)}
        >
          <Save size={14} />
          <span>{saving ? 'A guardar...' : 'Guardar Alterações'}</span>
        </button>
        <button type="button" className={styles.btnSecondary} onClick={onCancel}>
          Cancelar
        </button>
      </div>
    </div>
  );
}

export default function AdminStartupsPanel({ adminPinHash }: { adminPinHash: string }) {
  const [startups, setStartups] = useState<AdminStartup[]>([]);
  const [interests, setInterests] = useState<AdminInvestorInterest[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [view, setView] = useState<'startups' | 'interests'>('startups');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);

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

  const handleCreate = async (draft: Omit<AdminStartup, 'id' | 'createdAt'>) => {
    setSaving(true);
    setError(null);
    setFeedback(null);
    try {
      const res = await fetch('/api/startups', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-pin-hash': adminPinHash,
        },
        body: JSON.stringify({ action: 'create_startup', ...draft }),
      });
      const data = (await res.json()) as { startup?: AdminStartup; error?: string };
      if (!res.ok || !data.startup) {
        setError(data.error || 'Falha ao adicionar startup.');
        return;
      }
      setStartups((prev) => [data.startup!, ...prev]);
      setCreating(false);
      setFeedback(`Startup "${data.startup.name}" adicionada com sucesso!`);
    } catch {
      setError('Erro ao adicionar startup.');
    } finally {
      setSaving(false);
    }
  };

  const handleSaveEdit = async (id: string, draft: Omit<AdminStartup, 'id' | 'createdAt'>) => {
    setSaving(true);
    setError(null);
    setFeedback(null);
    try {
      const res = await fetch('/api/startups', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-pin-hash': adminPinHash,
        },
        body: JSON.stringify({ action: 'update_startup', id, ...draft }),
      });
      const data = (await res.json()) as { startup?: AdminStartup; error?: string };
      if (!res.ok || !data.startup) {
        setError(data.error || 'Falha ao guardar alterações.');
        return;
      }
      setStartups((prev) => prev.map((s) => (s.id === id ? data.startup! : s)));
      setEditingId(null);
      setFeedback(`Startup "${data.startup.name}" atualizada!`);
    } catch {
      setError('Erro ao guardar alterações.');
    } finally {
      setSaving(false);
    }
  };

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
      if (editingId === id) setEditingId(null);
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
            Adicione, edite textos, vídeos, imagens e aprove candidaturas para a vitrine pública.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={styles.btnForest}
            onClick={() => {
              setView('startups');
              setEditingId(null);
              setCreating(true);
            }}
          >
            <Plus size={14} /> Nova Startup
          </button>
          <button type="button" className={styles.btnSecondary} onClick={() => void loadAll()} disabled={loading}>
            <RefreshCw size={14} />
            <span>{loading ? 'A atualizar...' : 'Atualizar'}</span>
          </button>
        </div>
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
          {creating && (
            <StartupFormEditor
              title="Adicionar Nova Startup"
              initial={EMPTY_DRAFT}
              adminPinHash={adminPinHash}
              saving={saving}
              onCancel={() => setCreating(false)}
              onSave={(draft) => void handleCreate(draft)}
            />
          )}

          {startups.length === 0 && !creating && (
            <div className={styles.card}>
              <p style={{ margin: 0, color: '#4b5563', fontSize: '0.9rem' }}>
                Ainda não existem startups. Clique em <strong>Nova Startup</strong> acima ou aguarde candidaturas pelo site.
              </p>
            </div>
          )}

          {startups.map((st) => {
            if (editingId === st.id) {
              return (
                <StartupFormEditor
                  key={st.id}
                  title={`Editar: ${st.name}`}
                  initial={{
                    name: st.name,
                    founder: st.founder,
                    email: st.email,
                    whatsapp: st.whatsapp,
                    country: st.country,
                    sector: st.sector,
                    stage: st.stage,
                    fundingAmount: st.fundingAmount,
                    useOfFunds: st.useOfFunds,
                    estimates: st.estimates,
                    summary: st.summary,
                    pitchDeckUrl: st.pitchDeckUrl || '',
                    pitchVideoUrl: st.pitchVideoUrl || '',
                    images: st.images || [],
                    status: st.status,
                  }}
                  adminPinHash={adminPinHash}
                  saving={saving}
                  onCancel={() => setEditingId(null)}
                  onSave={(draft) => void handleSaveEdit(st.id, draft)}
                />
              );
            }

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

                {(st.images || []).length > 0 && (
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    {(st.images || []).map((imgUrl, idx) => (
                      <img
                        key={`${imgUrl}-${idx}`}
                        src={imgUrl}
                        alt={`${st.name} ${idx + 1}`}
                        style={{ width: '80px', height: '60px', objectFit: 'cover', borderRadius: '8px', border: '1px solid #e5e7eb' }}
                      />
                    ))}
                  </div>
                )}

                <div className={styles.grid2} style={{ fontSize: '0.86rem', color: '#374151' }}>
                  <div><strong>Fundador(a):</strong> {st.founder}</div>
                  <div><strong>Investimento pretendido:</strong> {st.fundingAmount}</div>
                  <div><strong>Email:</strong> {st.email || '—'}</div>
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
                    className={styles.btnSecondary}
                    onClick={() => {
                      setCreating(false);
                      setEditingId(st.id);
                    }}
                  >
                    <Pencil size={14} /> Editar / Imagens
                  </button>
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
