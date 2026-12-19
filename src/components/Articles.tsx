'use client';

import { useEffect, useMemo, useState } from 'react';
import { FileText } from 'lucide-react';
import CopyLinkButton from './CopyLinkButton';
import ArticleEngagement from './ArticleEngagement';
import styles from './Articles.module.css';
import type { StaticArticle } from '@/data/staticData';
import { useSiteContent } from '@/lib/ContentContext';
import { sortArticlesChronologically } from '@/lib/contentHelpers';

const INITIAL_VISIBLE = 6;

export default function Articles() {
  const { content } = useSiteContent();
  const { articles } = content;
  const [selectedArticle, setSelectedArticle] = useState<StaticArticle | null>(null);
  const [activeType, setActiveType] = useState<'all' | StaticArticle['type']>('all');
  const [showAll, setShowAll] = useState(false);

  const badgeStyleMap: Record<string, string> = {
    news: styles.badgeNews,
    sucesso: styles.badgeArticle,
    comunicado: styles.badgeNews,
  };

  const filteredArticles = useMemo(() => {
    const published = sortArticlesChronologically(articles.items.filter((a) => !a.hidden));
    if (activeType === 'all') return published;
    return published.filter((a) => a.type === activeType);
  }, [activeType, articles.items]);

  const visibleArticles = showAll ? filteredArticles : filteredArticles.slice(0, INITIAL_VISIBLE);
  const hasMore = filteredArticles.length > INITIAL_VISIBLE;

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const targetId = params.get('noticia');
    if (!targetId) return;
    const found = articles.items.find((a) => a.id === targetId && !a.hidden);
    if (found) {
      queueMicrotask(() => setSelectedArticle(found));
      document.getElementById('artigos')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [articles.items]);

  useEffect(() => {
    if (!selectedArticle) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedArticle(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedArticle]);

  const filters: { key: 'all' | StaticArticle['type']; label: string }[] = [
    { key: 'all', label: 'Todos' },
    { key: 'news', label: 'Notícias' },
    { key: 'sucesso', label: 'Histórias de Sucesso' },
    { key: 'comunicado', label: 'Comunicados' },
  ];

  return (
    <section className={styles.section} id="artigos">
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <div className={styles.sectionHeaderText}>
            <span className={styles.sectionBadge}>{articles.eyebrow}</span>
            <h2 className={styles.sectionTitle}>{articles.title}</h2>
          </div>

          <div className={styles.filterPills} role="tablist" aria-label="Filtrar notícias">
            {filters.map((f) => (
              <button
                key={f.key}
                type="button"
                className={`${styles.filterPill} ${activeType === f.key ? styles.filterPillActive : ''}`}
                onClick={() => {
                  setActiveType(f.key);
                  setShowAll(false);
                }}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.grid}>
          {visibleArticles.map((item) => {
            const badgeClass = badgeStyleMap[item.type] || styles.badgeNews;
            let typeLabel = 'Notícia';
            if (item.type === 'sucesso') typeLabel = 'História de Sucesso';
            else if (item.type === 'comunicado') typeLabel = 'Comunicado';

            return (
              <article key={item.id} className={styles.card}>
                <div className={styles.imageWrapper}>
                  <span className={`${styles.typeBadge} ${badgeClass}`}>{typeLabel}</span>
                  <img
                    src={item.img || '/noticiadefautl.png'}
                    alt={item.title}
                    className={styles.image}
                    loading="lazy"
                  />
                </div>
                <div className={styles.content}>
                  <div className={styles.locationWrapper}>
                    <span className={styles.location}>{item.location}</span>
                  </div>
                  <h3 className={styles.articleTitle}>{item.title}</h3>
                  <div style={{ marginBottom: '0.8rem' }}>
                    <span className={styles.date}>{item.date}</span>
                  </div>
                  <p className={styles.desc}>{item.desc}</p>
                  <div className={styles.cardActions}>
                    <button
                      className={styles.readMoreBtn}
                      onClick={() => setSelectedArticle(item)}
                    >
                      Ler mais
                    </button>
                    {item.pdfUrl && (
                      <a
                        href={item.pdfUrl}
                        target={item.pdfUrl.startsWith('data:') ? undefined : '_blank'}
                        rel={item.pdfUrl.startsWith('data:') ? undefined : 'noopener noreferrer'}
                        download={item.pdfUrl.startsWith('data:') ? `${item.pdfLabel || 'documento'}.pdf` : undefined}
                        className={styles.pdfLink}
                      >
                        <FileText size={14} />
                        <span>{item.pdfLabel || 'Ver PDF'}</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {hasMore && (
          <div className={styles.showMoreRow}>
            <button
              type="button"
              className={styles.showMoreBtn}
              onClick={() => setShowAll((prev) => !prev)}
            >
              {showAll ? 'Mostrar menos' : `Ver todas as notícias (${filteredArticles.length})`}
            </button>
          </div>
        )}
      </div>

      {selectedArticle && (
        <div className={styles.modalOverlay} onClick={() => setSelectedArticle(null)}>
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <button className={styles.closeBtn} onClick={() => setSelectedArticle(null)}>&times;</button>
            <img
              src={selectedArticle.img || '/noticiadefautl.png'}
              alt={selectedArticle.title}
              className={styles.modalImg}
            />
            <div className={styles.modalBody}>
              <span className={styles.location}>{selectedArticle.location}</span>
              <h3 className={styles.modalTitle}>{selectedArticle.title}</h3>
              <span className={styles.date}>{selectedArticle.date}</span>
              <div className={styles.modalText}>{selectedArticle.desc}</div>
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginTop: '1.75rem', alignItems: 'center' }}>
                {selectedArticle.pdfUrl && (
                  <a
                    href={selectedArticle.pdfUrl}
                    target={selectedArticle.pdfUrl.startsWith('data:') ? undefined : '_blank'}
                    rel={selectedArticle.pdfUrl.startsWith('data:') ? undefined : 'noopener noreferrer'}
                    download={selectedArticle.pdfUrl.startsWith('data:') ? `${selectedArticle.pdfLabel || 'documento'}.pdf` : undefined}
                    className={styles.modalPdfBtn}
                    style={{ marginTop: 0 }}
                  >
                    <FileText size={16} />
                    <span>{selectedArticle.pdfLabel || 'Abrir / Descarregar PDF'}</span>
                  </a>
                )}
                {selectedArticle.ctaUrl && (
                  <a
                    href={selectedArticle.ctaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.modalPdfBtn}
                    style={{ marginTop: 0, background: '#b4821e' }}
                  >
                    <span>{selectedArticle.ctaLabel || 'Saber mais'}</span>
                  </a>
                )}
                <CopyLinkButton param="noticia" id={selectedArticle.id} hash="artigos" label="Copiar link da notícia" />
              </div>
              <ArticleEngagement articleId={selectedArticle.id} />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
