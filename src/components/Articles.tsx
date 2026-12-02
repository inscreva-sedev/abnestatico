'use client';

import { useState } from 'react';
import styles from './Articles.module.css';
import { useLanguage } from '@/lib/LanguageContext';
import { STATIC_ARTICLES, StaticArticle } from '@/data/staticData';

export default function Articles() {
  const { language } = useLanguage();
  const [selectedArticle, setSelectedArticle] = useState<StaticArticle | null>(null);

  const badgeStyleMap: Record<string, string> = {
    news: styles.badgeNews,
    sucesso: styles.badgeArticle,
    comunicado: styles.badgeNews,
  };

  return (
    <section className={styles.section} id="artigos">
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>
            {language === 'pt' ? 'Mais recentes' : 'The latest'}
          </h2>
        </div>

        <div className={styles.grid}>
          {STATIC_ARTICLES.map((item) => {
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
