'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { STATIC_WOMEN_COURSE_CARDS } from '@/data/staticData';
import { useLanguage } from '@/lib/LanguageContext';
import styles from './WomenCourseGallery.module.css';

const COPY = {
  pt: {
    badge: 'Mulheres que Empreendem',
    title: 'Curso para Mulheres que Empreendem',
    subtitle:
      'Cartões com mensagens de mulheres interessadas e participantes do programa Mulheres que Empreendem.',
    zoomLabel: 'Ampliar imagem de',
  },
  en: {
    badge: 'Women Entrepreneurs',
    title: 'Course for Women Entrepreneurs',
    subtitle:
      'Visual message cards from women interested in and joining the Women Entrepreneurs course.',
    zoomLabel: 'Enlarge card for',
  },
  fr: {
    badge: 'Femmes Entrepreneures',
    title: 'Cours pour Femmes Entrepreneures',
    subtitle:
      'Cartes de messages des femmes intéressées et participantes au programme Femmes Entrepreneures.',
    zoomLabel: 'Agrandir la carte de',
  },
} as const;

export default function WomenCourseGallery() {
  const { language } = useLanguage();
  const copy = COPY[language] || COPY.pt;
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const total = STATIC_WOMEN_COURSE_CARDS.length;
  const selectedCard = selectedIndex !== null ? STATIC_WOMEN_COURSE_CARDS[selectedIndex] : null;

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
          <span className={styles.badge}>{copy.badge}</span>
          <h2 className={styles.title}>{copy.title}</h2>
          <p className={styles.subtitle}>{copy.subtitle}</p>
        </div>

        <div className={styles.grid}>
          {STATIC_WOMEN_COURSE_CARDS.map((card, idx) => (
            <motion.button
              key={card.id}
              type="button"
              className={styles.card}
              onClick={() => setSelectedIndex(idx)}
              aria-label={`${copy.zoomLabel} ${card.name}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, ease: 'easeOut', delay: idx * 0.06 }}
            >
              <div className={styles.imageBox}>
                <Image
                  src={card.image}
                  alt={`${copy.title} - ${card.name}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 380px"
                  className={styles.cardImage}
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
              <Image
                src={selectedCard.image}
                alt={`${copy.title} - ${selectedCard.name}`}
                fill
                sizes="(max-width: 768px) 92vw, 660px"
                className={styles.cardImage}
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
