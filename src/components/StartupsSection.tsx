'use client';

import React, { useEffect, useState } from 'react';
import { BadgeCheck, FileText, Maximize2, PlayCircle, Rocket, TrendingUp } from 'lucide-react';
import styles from './StartupsSection.module.css';

interface PublicStartup {
  id: string;
  name: string;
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
}

function getEmbedVideoUrl(rawUrl?: string): string | null {
  if (!rawUrl) return null;
  const trimmed = rawUrl.trim();
  const ytMatch = trimmed.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{6,})/);
  if (ytMatch?.[1]) return `https://www.youtube.com/embed/${ytMatch[1]}?rel=0`;
  const vimeoMatch = trimmed.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeoMatch?.[1]) return `https://player.vimeo.com/video/${vimeoMatch[1]}`;
  return null;
}

const INITIAL_STARTUP_FORM = {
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
};

export default function StartupsSection() {
  const [startups, setStartups] = useState<PublicStartup[]>([]);
  const [loading, setLoading] = useState(true);

  const [showApplyModal, setShowApplyModal] = useState(false);
  const [applyForm, setApplyForm] = useState(INITIAL_STARTUP_FORM);
  const [applyBusy, setApplyBusy] = useState(false);
  const [applyMsg, setApplyMsg] = useState<string | null>(null);
  const [applyErr, setApplyErr] = useState<string | null>(null);

  const [investTarget, setInvestTarget] = useState<PublicStartup | null>(null);
  const [invName, setInvName] = useState('');
  const [invEmail, setInvEmail] = useState('');
  const [invWhatsapp, setInvWhatsapp] = useState('');
  const [invTicket, setInvTicket] = useState('');
  const [invMessage, setInvMessage] = useState('');
  const [invBusy, setInvBusy] = useState(false);
  const [invMsg, setInvMsg] = useState<string | null>(null);
  const [invErr, setInvErr] = useState<string | null>(null);
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);
  const [videoModal, setVideoModal] = useState<{ title: string; embedUrl: string } | null>(null);
  const [detailTarget, setDetailTarget] = useState<PublicStartup | null>(null);
  const [selectedSector, setSelectedSector] = useState<string>('all');

  const sectors = React.useMemo(() => {
    const map = new Map<string, string>();
    for (const s of startups) {
      const label = (s.sector || 'Geral').trim();
      const key = label.toLowerCase();
      if (label && !map.has(key)) map.set(key, label);
    }
    return Array.from(map.entries());
  }, [startups]);

  const filteredStartups = React.useMemo(() => {
    if (selectedSector === 'all') return startups;
    return startups.filter((s) => (s.sector || 'Geral').trim().toLowerCase() === selectedSector);
  }, [startups, selectedSector]);

  useEffect(() => {
    let active = true;
    fetch('/api/startups?public=1', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { startups?: PublicStartup[] } | null) => {
        if (active && data?.startups) setStartups(data.startups);
      })
      .catch(() => {
        // Ignore gracefully
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleApplySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setApplyBusy(true);
    setApplyErr(null);
    setApplyMsg(null);
    try {
      const res = await fetch('/api/startups', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'apply_startup', ...applyForm }),
      });
      const data = (await res.json()) as { message?: string; error?: string };
      if (!res.ok) {
        setApplyErr(data.error || 'Não foi possível enviar a candidatura.');
        return;
      }
      setApplyMsg(
        data.message || 'Candidatura submetida para verificação pela equipa ABN!'
      );
      setApplyForm(INITIAL_STARTUP_FORM);
    } catch {
      setApplyErr('Erro de ligação ao enviar candidatura.');
    } finally {
      setApplyBusy(false);
    }
  };

  const handleInvestSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!investTarget) return;
    setInvBusy(true);
    setInvErr(null);
    setInvMsg(null);
    try {
      const res = await fetch('/api/startups', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'investor_interest',
          startupId: investTarget.id,
          startupName: investTarget.name,
          investorName: invName,
          email: invEmail,
          whatsapp: invWhatsapp,
          ticketRange: invTicket,
          message: invMessage,
        }),
      });
      const data = (await res.json()) as { message?: string; error?: string };
      if (!res.ok) {
        setInvErr(data.error || 'Não foi possível registar o interesse.');
        return;
      }
      setInvMsg(data.message || 'Interesse enviado! Entraremos em contacto.');
      setInvName('');
      setInvEmail('');
      setInvWhatsapp('');
      setInvTicket('');
      setInvMessage('');
    } catch {
      setInvErr('Erro de ligação ao enviar pedido.');
    } finally {
      setInvBusy(false);
    }
  };

  return (
    <section className={styles.section} id="startups">
      <div className={styles.container}>
        <div className={styles.header}>
          <div>
            <p className={styles.eyebrow}>Investimento & Startups</p>
            <h2 className={styles.title}>Invista em Startups Verificadas pela ABN</h2>
            <p className={styles.subtitle}>
              Conectamos investidores a startups africanas selecionadas que passaram pelo processo de verificação inicial da AfroBiz Network. Tem uma startup e procura capital? Submeta a sua candidatura.
            </p>
          </div>

          <div className={styles.headerActions}>
            <button
              type="button"
              className={styles.btnGold}
              onClick={() => {
                setApplyMsg(null);
                setApplyErr(null);
                setShowApplyModal(true);
              }}
            >
              <Rocket size={16} />
              <span>Inscrever a minha startup</span>
            </button>
            <a href="#contacto" className={styles.btnOutlineLight}>
              <TrendingUp size={16} />
              <span>Sou investidor</span>
            </a>
          </div>
        </div>

        {!loading && startups.length > 0 ? (
          <>
            {sectors.length > 0 && (
              <div
                style={{
                  display: 'flex',
                  gap: '0.5rem',
                  flexWrap: 'wrap',
                  marginBottom: '1.5rem',
                }}
                role="tablist"
                aria-label="Filtrar startups por categoria"
              >
                <button
                  type="button"
                  onClick={() => setSelectedSector('all')}
                  style={{
                    padding: '0.45rem 0.95rem',
                    borderRadius: '999px',
                    fontSize: '0.8rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    border: selectedSector === 'all' ? '1px solid #dfb048' : '1px solid rgba(255,255,255,0.28)',
                    background: selectedSector === 'all' ? '#dfb048' : 'rgba(255,255,255,0.08)',
                    color: selectedSector === 'all' ? '#102418' : '#ffffff',
                  }}
                >
                  Todas ({startups.length})
                </button>
                {sectors.map(([key, label]) => {
                  const active = selectedSector === key;
                  const count = startups.filter((s) => (s.sector || 'Geral').trim().toLowerCase() === key).length;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setSelectedSector(key)}
                      style={{
                        padding: '0.45rem 0.95rem',
                        borderRadius: '999px',
                        fontSize: '0.8rem',
                        fontWeight: 700,
                        cursor: 'pointer',
                        border: active ? '1px solid #dfb048' : '1px solid rgba(255,255,255,0.28)',
                        background: active ? '#dfb048' : 'rgba(255,255,255,0.08)',
                        color: active ? '#102418' : '#ffffff',
                      }}
                    >
                      {label} ({count})
                    </button>
                  );
                })}
              </div>
            )}

          <div className={styles.grid}>
            {filteredStartups.map((st) => {
              const embedUrl = getEmbedVideoUrl(st.pitchVideoUrl);
              return (
              <article key={st.id} className={styles.card}>
                <div className={styles.cardTop}>
                  <span className={styles.verifiedBadge}>
                    <BadgeCheck size={13} /> Verificada ABN
                  </span>
                  <span className={styles.stageBadge}>{st.stage}</span>
                </div>

                {embedUrl ? (
                  <div style={{ position: 'relative', width: '100%' }}>
                    <div style={{ position: 'relative', width: '100%', paddingTop: '56.25%', borderRadius: '10px', overflow: 'hidden', background: '#000' }}>
                      <iframe
                        src={embedUrl}
                        title={`Vídeo Pitch - ${st.name}`}
                        loading="lazy"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0 }}
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => setVideoModal({ title: st.name, embedUrl })}
                      title="Ampliar vídeo pitch"
                      style={{
                        position: 'absolute',
                        top: '8px',
                        right: '8px',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.3rem',
                        padding: '0.3rem 0.6rem',
                        borderRadius: '999px',
                        border: '1px solid rgba(255,255,255,0.45)',
                        background: 'rgba(16, 36, 24, 0.85)',
                        color: '#ffffff',
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        cursor: 'pointer',
                        backdropFilter: 'blur(4px)',
                      }}
                    >
                      <Maximize2 size={12} /> Ampliar
                    </button>
                  </div>
                ) : (st.images || []).length > 0 ? (
                  <img
                    src={st.images![0]}
                    alt={st.name}
                    onClick={() => setLightboxImg(st.images![0])}
                    style={{ width: '100%', height: '180px', objectFit: 'cover', borderRadius: '10px', cursor: 'zoom-in' }}
                  />
                ) : null}

                {(st.images || []).length > (embedUrl ? 0 : 1) && (
                  <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                    {(embedUrl ? st.images! : st.images!.slice(1)).map((imgUrl, i) => (
                      <img
                        key={`${imgUrl}-${i}`}
                        src={imgUrl}
                        alt={`${st.name} ${i + 1}`}
                        onClick={() => setLightboxImg(imgUrl)}
                        style={{
                          width: '56px',
                          height: '44px',
                          objectFit: 'cover',
                          borderRadius: '6px',
                          border: '1px solid #e5e7eb',
                          cursor: 'zoom-in',
                        }}
                      />
                    ))}
                  </div>
                )}

                <div>
                  <h3 className={styles.cardTitle}>{st.name}</h3>
                  <p className={styles.meta}>
                    {st.sector} · {st.country}
                  </p>
                </div>

                <div className={styles.fundingBox}>
                  <div className={styles.fundingLabel}>Investimento pretendido</div>
                  <div className={styles.fundingValue}>{st.fundingAmount}</div>
                </div>

                <p
                  className={styles.summary}
                  style={{
                    display: '-webkit-box',
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                  }}
                >
                  {st.summary}
                </p>

                <button
                  type="button"
                  onClick={() => setDetailTarget(st)}
                  style={{
                    alignSelf: 'flex-start',
                    background: 'transparent',
                    border: 'none',
                    padding: 0,
                    color: '#173321',
                    fontSize: '0.82rem',
                    fontWeight: 700,
                    textDecoration: 'underline',
                    cursor: 'pointer',
                  }}
                >
                  Ver detalhes completos
                </button>

                <div className={styles.cardActions}>
                  <button
                    type="button"
                    className={styles.btnForest}
                    onClick={() => {
                      setInvMsg(null);
                      setInvErr(null);
                      setInvestTarget(st);
                    }}
                  >
                    Quero investir
                  </button>
                  {st.pitchDeckUrl && (
                    <a
                      href={st.pitchDeckUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.btnPdf}
                    >
                      <FileText size={14} /> Pitch Deck
                    </a>
                  )}
                  {st.pitchVideoUrl && !embedUrl && (
                    <a
                      href={st.pitchVideoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.btnPdf}
                    >
                      <PlayCircle size={14} /> Vídeo Pitch
                    </a>
                  )}
                </div>
              </article>
              );
            })}
          </div>
          </>
        ) : (
          <div className={styles.emptyCard}>
            <Rocket size={30} color="#dfb048" />
            <p style={{ margin: 0, maxWidth: '520px', lineHeight: 1.6 }}>
              Estamos a receber candidaturas de startups para a nova lista verificada de investimentos da ABN. Se procura investimento para escalar o seu negócio, inscreva a sua startup agora.
            </p>
            <button
              type="button"
              className={styles.btnGold}
              onClick={() => {
                setApplyMsg(null);
                setApplyErr(null);
                setShowApplyModal(true);
              }}
            >
              Candidatar a minha startup
            </button>
          </div>
        )}

        <p className={styles.disclaimer}>
          Aviso: A AfroBiz Network (ABN) realiza curadoria, verificação inicial de informações e ligação entre startups e investidores. A ABN não atua como corretora financeira regulamentada nem garante retorno sobre investimentos.
        </p>
      </div>

      {showApplyModal && (
        <div className={styles.modalOverlay} onClick={() => setShowApplyModal(false)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className={styles.modalClose}
              onClick={() => setShowApplyModal(false)}
              aria-label="Fechar"
            >
              &times;
            </button>
            <h3 className={styles.modalTitle}>Inscrever Startup para Investimento</h3>
            <p className={styles.modalSubtitle}>
              Após o envio, a equipa ABN verifica os dados antes de publicar a startup na vitrine de investidores.
            </p>

            {applyMsg && <div className={styles.successBox}>{applyMsg}</div>}
            {applyErr && <div className={styles.errorBox}>{applyErr}</div>}

            <form onSubmit={handleApplySubmit}>
              <div className={styles.formGrid}>
                <div className={styles.field}>
                  <label className={styles.label}>Nome da startup *</label>
                  <input
                    required
                    className={styles.input}
                    value={applyForm.name}
                    onChange={(e) => setApplyForm({ ...applyForm, name: e.target.value })}
                  />
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>Fundador(a) / Responsável *</label>
                  <input
                    required
                    className={styles.input}
                    value={applyForm.founder}
                    onChange={(e) => setApplyForm({ ...applyForm, founder: e.target.value })}
                  />
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>Email de contacto *</label>
                  <input
                    required
                    type="email"
                    className={styles.input}
                    value={applyForm.email}
                    onChange={(e) => setApplyForm({ ...applyForm, email: e.target.value })}
                  />
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>WhatsApp</label>
                  <input
                    className={styles.input}
                    value={applyForm.whatsapp}
                    onChange={(e) => setApplyForm({ ...applyForm, whatsapp: e.target.value })}
                    placeholder="+258..."
                  />
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>País</label>
                  <input
                    className={styles.input}
                    value={applyForm.country}
                    onChange={(e) => setApplyForm({ ...applyForm, country: e.target.value })}
                  />
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>Setor / Categoria</label>
                  <input
                    list="abn-startup-sectors"
                    className={styles.input}
                    value={applyForm.sector}
                    onChange={(e) => setApplyForm({ ...applyForm, sector: e.target.value })}
                    placeholder="Ex.: FinTech, Agronegócio, Educação..."
                  />
                  <datalist id="abn-startup-sectors">
                    <option value="FinTech" />
                    <option value="Agronegócio" />
                    <option value="Educação" />
                    <option value="Saúde" />
                    <option value="Tecnologia / SaaS" />
                    <option value="Comércio / E-commerce" />
                    <option value="Logística" />
                    <option value="Energia" />
                    <option value="Indústria" />
                    <option value="Turismo" />
                  </datalist>
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>Estágio</label>
                  <select
                    className={styles.select}
                    value={applyForm.stage}
                    onChange={(e) => setApplyForm({ ...applyForm, stage: e.target.value })}
                  >
                    <option value="Ideia">Ideia</option>
                    <option value="MVP">MVP / Protótipo</option>
                    <option value="Operação">Em operação</option>
                    <option value="Crescimento">Crescimento / Escala</option>
                  </select>
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>Quanto investimento procura? *</label>
                  <input
                    required
                    className={styles.input}
                    value={applyForm.fundingAmount}
                    onChange={(e) => setApplyForm({ ...applyForm, fundingAmount: e.target.value })}
                    placeholder="Ex.: 25.000 USD / 1.500.000 MT"
                  />
                </div>
              </div>

              <div className={styles.field}>
                <label className={styles.label}>Como será usado o capital?</label>
                <textarea
                  rows={2}
                  className={styles.textarea}
                  value={applyForm.useOfFunds}
                  onChange={(e) => setApplyForm({ ...applyForm, useOfFunds: e.target.value })}
                  placeholder="Ex.: 40% produto, 35% marketing, 25% operação..."
                />
              </div>

              <div className={styles.field}>
                <label className={styles.label}>Estimativas / Projeções financeiras</label>
                <textarea
                  rows={2}
                  className={styles.textarea}
                  value={applyForm.estimates}
                  onChange={(e) => setApplyForm({ ...applyForm, estimates: e.target.value })}
                  placeholder="Ex.: Faturação estimada em 12 meses, clientes previstos, prazo de retorno..."
                />
              </div>

              <div className={styles.field}>
                <label className={styles.label}>Resumo do negócio *</label>
                <textarea
                  required
                  rows={3}
                  className={styles.textarea}
                  value={applyForm.summary}
                  onChange={(e) => setApplyForm({ ...applyForm, summary: e.target.value })}
                  placeholder="Qual problema resolve, quem são os clientes e que tração já tem..."
                />
              </div>

              <div className={styles.field}>
                <label className={styles.label}>Link do Pitch Deck (PDF / Google Drive — opcional)</label>
                <input
                  type="url"
                  className={styles.input}
                  value={applyForm.pitchDeckUrl}
                  onChange={(e) => setApplyForm({ ...applyForm, pitchDeckUrl: e.target.value })}
                  placeholder="https://..."
                />
              </div>

              <div className={styles.field}>
                <label className={styles.label}>Link do Vídeo Pitch (YouTube / Vimeo — opcional)</label>
                <input
                  type="url"
                  className={styles.input}
                  value={applyForm.pitchVideoUrl}
                  onChange={(e) => setApplyForm({ ...applyForm, pitchVideoUrl: e.target.value })}
                  placeholder="https://www.youtube.com/watch?v=..."
                />
              </div>

              <button type="submit" className={styles.btnForest} style={{ width: '100%', padding: '0.75rem' }} disabled={applyBusy}>
                {applyBusy ? 'A enviar candidatura...' : 'Submeter para verificação ABN'}
              </button>
            </form>
          </div>
        </div>
      )}

      {investTarget && (
        <div className={styles.modalOverlay} onClick={() => setInvestTarget(null)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className={styles.modalClose}
              onClick={() => setInvestTarget(null)}
              aria-label="Fechar"
            >
              &times;
            </button>
            <h3 className={styles.modalTitle}>Demonstrar interesse em {investTarget.name}</h3>
            <p className={styles.modalSubtitle}>
              Deixe os seus dados para a equipa ABN facilitar o contacto direto com os fundadores e partilhar o dossier completo.
            </p>

            {invMsg && <div className={styles.successBox}>{invMsg}</div>}
            {invErr && <div className={styles.errorBox}>{invErr}</div>}

            <form onSubmit={handleInvestSubmit}>
              <div className={styles.formGrid}>
                <div className={styles.field}>
                  <label className={styles.label}>O seu nome *</label>
                  <input required className={styles.input} value={invName} onChange={(e) => setInvName(e.target.value)} />
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>Email *</label>
                  <input required type="email" className={styles.input} value={invEmail} onChange={(e) => setInvEmail(e.target.value)} />
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>WhatsApp</label>
                  <input className={styles.input} value={invWhatsapp} onChange={(e) => setInvWhatsapp(e.target.value)} placeholder="+258..." />
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>Valor estimado de investimento</label>
                  <input className={styles.input} value={invTicket} onChange={(e) => setInvTicket(e.target.value)} placeholder="Ex.: 5.000 - 20.000 USD" />
                </div>
              </div>
              <div className={styles.field}>
                <label className={styles.label}>Mensagem (opcional)</label>
                <textarea rows={3} className={styles.textarea} value={invMessage} onChange={(e) => setInvMessage(e.target.value)} />
              </div>
              <button type="submit" className={styles.btnForest} style={{ width: '100%', padding: '0.75rem' }} disabled={invBusy}>
                {invBusy ? 'A enviar...' : 'Enviar interesse à equipa ABN'}
              </button>
            </form>
          </div>
        </div>
      )}

      {detailTarget && (
        <div className={styles.modalOverlay} onClick={() => setDetailTarget(null)}>
          <div className={styles.modal} style={{ maxWidth: '760px' }} onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className={styles.modalClose}
              onClick={() => setDetailTarget(null)}
              aria-label="Fechar"
            >
              &times;
            </button>

            <div className={styles.cardTop} style={{ marginBottom: '0.65rem', paddingRight: '2.5rem' }}>
              <span className={styles.verifiedBadge}>
                <BadgeCheck size={13} /> Verificada ABN
              </span>
              <span className={styles.stageBadge}>{detailTarget.stage}</span>
            </div>

            <h3 className={styles.modalTitle}>{detailTarget.name}</h3>
            <p className={styles.meta} style={{ marginBottom: '1rem' }}>
              {detailTarget.sector} · {detailTarget.country}
            </p>

            {getEmbedVideoUrl(detailTarget.pitchVideoUrl) && (
              <div style={{ position: 'relative', width: '100%', paddingTop: '56.25%', borderRadius: '12px', overflow: 'hidden', background: '#000', marginBottom: '1rem' }}>
                <iframe
                  src={getEmbedVideoUrl(detailTarget.pitchVideoUrl)!}
                  title={`Vídeo Pitch - ${detailTarget.name}`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0 }}
                />
              </div>
            )}

            {(detailTarget.images || []).length > 0 && (
              <div style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
                {(detailTarget.images || []).map((imgUrl, i) => (
                  <img
                    key={`${imgUrl}-${i}`}
                    src={imgUrl}
                    alt={`${detailTarget.name} ${i + 1}`}
                    onClick={() => setLightboxImg(imgUrl)}
                    style={{
                      width: '92px',
                      height: '68px',
                      objectFit: 'cover',
                      borderRadius: '8px',
                      border: '1px solid #e5e7eb',
                      cursor: 'zoom-in',
                    }}
                  />
                ))}
              </div>
            )}

            <div className={styles.fundingBox} style={{ marginBottom: '1rem' }}>
              <div className={styles.fundingLabel}>Investimento pretendido</div>
              <div className={styles.fundingValue}>{detailTarget.fundingAmount}</div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginBottom: '1.25rem' }}>
              <p className={styles.summary} style={{ whiteSpace: 'pre-wrap' }}>
                <strong>Resumo do negócio:</strong> {detailTarget.summary}
              </p>
              {detailTarget.useOfFunds && (
                <p className={styles.estimates} style={{ whiteSpace: 'pre-wrap' }}>
                  <strong>Uso do capital:</strong> {detailTarget.useOfFunds}
                </p>
              )}
              {detailTarget.estimates && (
                <p className={styles.estimates} style={{ whiteSpace: 'pre-wrap' }}>
                  <strong>Estimativas / Metas:</strong> {detailTarget.estimates}
                </p>
              )}
            </div>

            <div className={styles.cardActions}>
              <button
                type="button"
                className={styles.btnForest}
                onClick={() => {
                  const chosen = detailTarget;
                  setDetailTarget(null);
                  setInvMsg(null);
                  setInvErr(null);
                  setInvestTarget(chosen);
                }}
              >
                Quero investir
              </button>
              {detailTarget.pitchDeckUrl && (
                <a
                  href={detailTarget.pitchDeckUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.btnPdf}
                >
                  <FileText size={14} /> Pitch Deck (PDF)
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      {lightboxImg && (
        <div className={styles.modalOverlay} onClick={() => setLightboxImg(null)}>
          <div style={{ position: 'relative', maxWidth: '90vw', maxHeight: '90vh' }} onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className={styles.modalClose}
              onClick={() => setLightboxImg(null)}
              aria-label="Fechar"
            >
              &times;
            </button>
            <img
              src={lightboxImg}
              alt="Imagem da startup"
              style={{ maxWidth: '90vw', maxHeight: '85vh', borderRadius: '12px', display: 'block', objectFit: 'contain' }}
            />
          </div>
        </div>
      )}

      {videoModal && (
        <div className={styles.modalOverlay} onClick={() => setVideoModal(null)}>
          <div
            style={{
              position: 'relative',
              width: 'min(960px, 92vw)',
              borderRadius: '16px',
              overflow: 'hidden',
              background: '#000',
              boxShadow: '0 24px 60px rgba(0, 0, 0, 0.5)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className={styles.modalClose}
              onClick={() => setVideoModal(null)}
              aria-label="Fechar vídeo"
              style={{ zIndex: 10, background: 'rgba(0,0,0,0.65)', color: '#fff' }}
            >
              &times;
            </button>
            <div style={{ position: 'relative', width: '100%', paddingTop: '56.25%' }}>
              <iframe
                src={videoModal.embedUrl}
                title={`Vídeo Pitch - ${videoModal.title}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0 }}
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
