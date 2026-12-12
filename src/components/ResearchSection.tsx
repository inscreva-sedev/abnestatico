'use client';

import { useEffect, useMemo, useState } from 'react';
import { BookOpen, ExternalLink, FileText } from 'lucide-react';
import type { ResearchItem } from '@/types/siteContent';
import { useSiteContent } from '@/lib/ContentContext';
import CopyLinkButton from './CopyLinkButton';
import styles from './ResearchSection.module.css';

const CATEGORY_LABELS: Record<ResearchItem['category'], string> = {
  artigo: 'Artigo',
  pesquisa: 'Pesquisa',
  estudo: 'Estudo',
  relatorio: 'Relatório',
};

export default function ResearchSection() {
  const { content } = useSiteContent();
  const research = content.research;
  const [activeCategory, setActiveCategory] = useState<'all' | ResearchItem['category']>('all');
  const [selected, setSelected] = useState<ResearchItem | null>(null);

  const visibleItems = useMemo(() => {
    const published = (research?.items || []).filter((item) => !item.hidden);
    if (activeCategory === 'all') return published;
    return published.filter((item) => item.category === activeCategory);
  }, [research?.items, activeCategory]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const targetId = params.get('pesquisa');
    if (!targetId) return;
    const found = (research?.items || []).find((item) => item.id === targetId && !item.hidden);
    if (found) {
      queueMicrotask(() => setSelected(found));
      document.getElementById('pesquisas')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [research?.items]);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selected]);

  // Only show section on public site when there is at least one published item
  const totalPublished = (research?.items || []).filter((item) => !item.hidden).length;
  if (!research || totalPublished === 0) return null;

  const filters: { key: 'all' | ResearchItem['category']; label: string }[] = [
    { key: 'all', label: 'Todos' },
    { key: 'artigo', label: 'Artigos' },
    { key: 'pesquisa', label: 'Pesquisas' },
    { key: 'estudo', label: 'Estudos' },
    { key: 'relatorio', label: 'Relatórios' },
  ];

  return (
    <section className={styles.section} id="pesquisas">
      <div className={styles.container}>
        <div className={styles.header}>
          <div>
            <p className={styles.eyebrow}>{research.eyebrow || 'Conhecimento & Publicações'}</p>
            <h2 className={styles.title}>{research.title || 'Artigos & Pesquisas'}</h2>
            {research.subtitle && <p className={styles.subtitle}>{research.subtitle}</p>}
          </div>

          <div className={styles.filters} role="tablist" aria-label="Filtrar artigos e pesquisas">
            {filters.map((f) => (
              <button
                key={f.key}
                type="button"
                className={`${styles.filterPill} ${activeCategory === f.key ? styles.filterPillActive : ''}`}
                onClick={() => setActiveCategory(f.key)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.grid}>
          {visibleItems.map((item) => (
            <article key={item.id} className={styles.card}>
              {item.image ? (
                <img src={item.image} alt={item.title} className={styles.cardMedia} loading="lazy" />
              ) : (
                <div className={styles.cardMediaPlaceholder}>
                  <BookOpen size={36} />
                </div>
              )}

              <div className={styles.cardBody}>
                <div className={styles.metaRow}>
                  <span className={styles.badge}>{CATEGORY_LABELS[item.category]}</span>
                  <span className={styles.date}>{item.date}</span>
                </div>

                <h3 className={styles.cardTitle}>{item.title}</h3>
                {item.author && <p className={styles.author}>{item.author}</p>}
                <p className={styles.summary}>{item.summary}</p>

                <div className={styles.actions}>
                  <button
                    type="button"
                    className={styles.btnPrimary}
                    onClick={() => setSelected(item)}
                  >
                    Ler mais
                  </button>
                  {item.pdfUrl && (
                    <a
                      href={item.pdfUrl}
                      target={item.pdfUrl.startsWith('data:') ? undefined : '_blank'}
                      rel={item.pdfUrl.startsWith('data:') ? undefined : 'noopener noreferrer'}
                      download={item.pdfUrl.startsWith('data:') ? `${item.pdfLabel || 'pesquisa'}.pdf` : undefined}
                      className={styles.btnSecondary}
                    >
                      <FileText size={14} />
                      <span>{item.pdfLabel || 'PDF'}</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selected && (
        <div className={styles.modalOverlay} onClick={() => setSelected(null)}>
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <button type="button" className={styles.closeBtn} onClick={() => setSelected(null)}>
              &times;
            </button>
            {selected.image && (
              <img src={selected.image} alt={selected.title} className={styles.modalImg} />
            )}
            <div className={styles.modalBody}>
              <div className={styles.metaRow}>
                <span className={styles.badge}>{CATEGORY_LABELS[selected.category]}</span>
                <span className={styles.date}>{selected.date}</span>
              </div>
              <h3 className={styles.modalTitle}>{selected.title}</h3>
              {selected.author && <p className={styles.author}>{selected.author}</p>}
              <div className={styles.modalText}>{selected.body || selected.summary}</div>

              <div className={styles.actions} style={{ marginTop: '1.75rem' }}>
                {selected.pdfUrl && (
                  <a
                    href={selected.pdfUrl}
                    target={selected.pdfUrl.startsWith('data:') ? undefined : '_blank'}
                    rel={selected.pdfUrl.startsWith('data:') ? undefined : 'noopener noreferrer'}
                    download={selected.pdfUrl.startsWith('data:') ? `${selected.pdfLabel || 'pesquisa'}.pdf` : undefined}
                    className={styles.btnPrimary}
                  >
                    <FileText size={15} />
                    <span>{selected.pdfLabel || 'Abrir / Descarregar PDF'}</span>
                  </a>
                )}
                {selected.externalUrl && (
                  <a
                    href={selected.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.btnSecondary}
                  >
                    <ExternalLink size={15} />
                    <span>{selected.externalLabel || 'Aceder à publicação'}</span>
                  </a>
                )}
                <CopyLinkButton param="pesquisa" id={selected.id} hash="pesquisas" label="Copiar link" />
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
