'use client';

import { useEffect, useMemo, useState } from 'react';
import styles from './Articles.module.css';
import { useLanguage } from '@/lib/LanguageContext';
import { STATIC_ARTICLES, StaticArticle } from '@/data/staticData';

const INITIAL_VISIBLE = 6;

export default function Articles() {
  const { language } = useLanguage();
  const [selectedArticle, setSelectedArticle] = useState<StaticArticle | null>(null);
  const [activeType, setActiveType] = useState<'all' | StaticArticle['type']>('all');
  const [showAll, setShowAll] = useState(false);

  const badgeStyleMap: Record<string, string> = {
    news: styles.badgeNews,
    sucesso: styles.badgeArticle,
    comunicado: styles.badgeNews,
  };

  const filteredArticles = useMemo(() => {
    if (activeType === 'all') return STATIC_ARTICLES;
    return STATIC_ARTICLES.filter((a) => a.type === activeType);
  }, [activeType]);

  const visibleArticles = showAll ? filteredArticles : filteredArticles.slice(0, INITIAL_VISIBLE);
  const hasMore = filteredArticles.length > INITIAL_VISIBLE;

  useEffect(() => {
    if (!selectedArticle) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedArticle(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedArticle]);

  const filters: { key: 'all' | StaticArticle['type']; label: string }[] = [
    { key: 'all', label: language === 'pt' ? 'Todos' : 'All' },
    { key: 'news', label: language === 'pt' ? 'Notícias' : 'News' },
    { key: 'sucesso', label: language === 'pt' ? 'Histórias de Sucesso' : 'Success Stories' },
    { key: 'comunicado', label: language === 'pt' ? 'Comunicados' : 'Announcements' },
  ];

  return (
    <section className={styles.section} id="artigos">
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <div className={styles.sectionHeaderText}>
            <span className={styles.sectionBadge}>
              {language === 'pt' ? 'Notícias & Ecossistema' : 'News & Ecosystem'}
            </span>
            <h2 className={styles.sectionTitle}>
              {language === 'pt' ? 'Mais recentes' : 'The latest'}
            </h2>
            <p className={styles.sectionSubtitle}>
              {language === 'pt'
                ? 'Acompanhe as iniciativas, parcerias e conquistas da AfroBiz Network.'
                : 'Follow AfroBiz Network initiatives, partnerships, and milestones.'}
            </p>
          </div>

          <div className={styles.filterTabs} role="tablist" aria-label="Filtrar notícias">
            {filters.map((f) => (
              <button
                key={f.key}
                type="button"
                className={`${styles.filterTab} ${activeType === f.key ? styles.filterTabActive : ''}`}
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
            if (item.type === 'sucesso') typeLabel = language === 'pt' ? 'História de Sucesso' : 'Success Story';
            else if (item.type === 'comunicado') typeLabel = language === 'pt' ? 'Comunicado' : 'Announcement';
            else if (language !== 'pt') typeLabel = 'News';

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
                  <button
                    className={styles.readMoreBtn}
                    onClick={() => setSelectedArticle(item)}
                  >
                    {language === 'pt' ? 'Ler mais' : 'Read more'}
                  </button>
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
              {showAll
                ? (language === 'pt' ? 'Mostrar menos' : 'Show less')
                : (language === 'pt' ? `Ver todas as notícias (${filteredArticles.length})` : `View all news (${filteredArticles.length})`)}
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
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
