'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { useSiteContent } from '@/lib/ContentContext';
import styles from './WomenCourseGallery.module.css';

export default function WomenCourseGallery() {
  const { content } = useSiteContent();
  const { womenCourse } = content;
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const total = womenCourse.items.length;
  const selectedCard = selectedIndex !== null ? womenCourse.items[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      else if (e.key === 'ArrowRight') setSelectedIndex((prev) => (prev === null ? 0 : (prev + 1) % total));
      else if (e.key === 'ArrowLeft') setSelectedIndex((prev) => (prev === null ? 0 : (prev - 1 + total) % total));
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedIndex, total]);

  return (
    <section className={styles.section} id="mulheres-empreendem">
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.badge}>{womenCourse.eyebrow}</span>
          <h2 className={styles.title}>{womenCourse.title}</h2>
          <p className={styles.subtitle}>{womenCourse.subtitle}</p>
        </div>

        <div className={styles.grid}>
          {womenCourse.items.map((card, idx) => (
            <motion.button
              key={card.id}
              type="button"
              className={styles.card}
              onClick={() => setSelectedIndex(idx)}
              aria-label={`Ampliar imagem de ${card.name}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, ease: 'easeOut', delay: idx * 0.06 }}
            >
              <div className={styles.imageBox}>
                <img
                  src={card.image}
                  alt={`${womenCourse.title} - ${card.name}`}
                  className={styles.cardImage}
                  style={{ width: '100%', height: '100%', display: 'block' }}
                />
                <span className={styles.zoomPill} aria-hidden="true">
                  <Maximize2 size={15} />
                </span>
              </div>
              <div className={styles.cardFooter}>
                <span className={styles.cardName}>{card.name}</span>
                <span className={styles.cardCountry}>{card.country}</span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {selectedCard && selectedIndex !== null && (
        <div
          className={styles.lightboxOverlay}
          onClick={() => setSelectedIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedCard.name}
        >
          <div className={styles.lightboxDialog} onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className={styles.closeBtn}
              onClick={() => setSelectedIndex(null)}
              aria-label="Fechar"
            >
              <X size={20} />
            </button>

            <div className={styles.lightboxFrame}>
              <img
                src={selectedCard.image}
                alt={`${womenCourse.title} - ${selectedCard.name}`}
                className={styles.cardImage}
                style={{ width: '100%', height: '100%', display: 'block' }}
              />
            </div>

            <div className={styles.lightboxMeta}>
              <div>
                <div className={styles.cardName}>{selectedCard.name}</div>
                <div style={{ fontSize: '0.84rem', color: '#f4c24a' }}>{selectedCard.country}</div>
              </div>
              <div className={styles.lightboxControls}>
                <button
                  type="button"
                  className={styles.navBtn}
                  onClick={() => setSelectedIndex((selectedIndex - 1 + total) % total)}
                  aria-label="Anterior"
                >
                  <ChevronLeft size={20} />
                </button>
                <span style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.8)' }}>
                  {selectedIndex + 1} / {total}
                </span>
                <button
                  type="button"
                  className={styles.navBtn}
                  onClick={() => setSelectedIndex((selectedIndex + 1) % total)}
                  aria-label="Seguinte"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
