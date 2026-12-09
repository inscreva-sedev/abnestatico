'use client';

import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Quote, X } from 'lucide-react';
import type { StaticParticipantVoice } from '@/data/staticData';
import { useSiteContent } from '@/lib/ContentContext';
import styles from './ParticipantVoices.module.css';

const COUNTRY_FILTERS = ['Moçambique', 'Angola', 'Guiné-Bissau', 'Portugal'] as const;
const INITIAL_VISIBLE = 6;

function matchesCountry(location: string | undefined, country: string) {
  if (!location) return false;
  return location.toLowerCase().includes(country.toLowerCase());
}

function VoiceCard({
  voice,
  index,
  featured,
  onSelect,
}: {
  voice: StaticParticipantVoice;
  index: number;
  featured: boolean;
  onSelect: (voice: StaticParticipantVoice) => void;
}) {
  const fullMessage = voice.paragraphs.join(' ');

  return (
    <motion.article
      className={featured ? styles.featuredCard : styles.card}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, ease: 'easeOut', delay: Math.min(index, 5) * 0.05 }}
    >
      <div className={featured ? styles.featuredMedia : styles.cardMedia}>
        <img
          src={voice.image}
          alt={voice.name}
          className={styles.photo}
          style={{
            width: '100%',
            height: '100%',
            display: 'block',
            objectPosition: voice.imagePosition || 'center 25%',
          }}
        />
        {voice.location && (
          <span className={styles.locationPill}>
            <MapPin size={13} />
            {voice.location}
          </span>
        )}
      </div>

      <div className={styles.body}>
        <div>
          <div className={styles.quoteHeader}>
            <span className={styles.quoteIconBox} aria-hidden="true">
              <Quote size={18} />
            </span>
            <span className={styles.indexTag}>Participante #{index + 1}</span>
          </div>

          <p className={styles.previewText}>{fullMessage}</p>

          <button
            type="button"
            className={styles.readMoreBtn}
            onClick={() => onSelect(voice)}
          >
            Ler mensagem completa
          </button>
        </div>

        <div className={styles.authorBlock}>
          <h3 className={styles.authorName}>{voice.name}</h3>
          <p className={styles.authorRole}>
            <GraduationCap size={15} className={styles.authorRoleIcon} />
            <span>{voice.role}</span>
          </p>
        </div>
      </div>
    </motion.article>
  );
}

export default function ParticipantVoices() {
  const { content } = useSiteContent();
  const { testimonials, config } = content;

  const [selectedCountry, setSelectedCountry] = useState<string>('ALL');
  const [showAll, setShowAll] = useState(false);
  const [activeVoice, setActiveVoice] = useState<StaticParticipantVoice | null>(null);

  const filteredVoices = useMemo(() => {
    if (selectedCountry === 'ALL') return testimonials.items;
    return testimonials.items.filter((v) => matchesCountry(v.location, selectedCountry));
  }, [selectedCountry, testimonials.items]);

  const visibleVoices = showAll ? filteredVoices : filteredVoices.slice(0, INITIAL_VISIBLE);
  const hasMore = filteredVoices.length > INITIAL_VISIBLE;
  const isSingle = visibleVoices.length === 1;

  useEffect(() => {
    if (!activeVoice) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveVoice(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeVoice]);

  return (
    <section className={styles.section} id="participantes">
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.badge}>{testimonials.eyebrow}</span>
          <h2 className={styles.title}>{testimonials.title}</h2>
          <p className={styles.subtitle}>{testimonials.subtitle}</p>
        </div>

        <div className={styles.filterRow} role="tablist" aria-label={testimonials.title}>
          <button
            type="button"
            className={`${styles.filterBtn} ${selectedCountry === 'ALL' ? styles.filterBtnActive : ''}`}
            onClick={() => {
              setSelectedCountry('ALL');
              setShowAll(false);
            }}
          >
            Todos ({testimonials.items.length})
          </button>
          {COUNTRY_FILTERS.map((country) => {
            const count = testimonials.items.filter((v) => matchesCountry(v.location, country)).length;
            return (
              <button
                key={country}
                type="button"
                className={`${styles.filterBtn} ${selectedCountry === country ? styles.filterBtnActive : ''}`}
                onClick={() => {
                  setSelectedCountry(country);
                  setShowAll(false);
                }}
              >
                {country} ({count})
              </button>
            );
          })}
        </div>

        <div className={isSingle ? styles.singleWrapper : styles.grid}>
          {visibleVoices.map((voice, index) => (
            <VoiceCard
              key={voice.id}
              voice={voice}
              index={index}
              featured={isSingle}
              onSelect={setActiveVoice}
            />
          ))}
        </div>

        <div className={styles.bottomActions}>
          {hasMore && (
            <button
              type="button"
              className={styles.showMoreBtn}
              onClick={() => setShowAll((prev) => !prev)}
            >
              {showAll ? 'Mostrar menos' : `Ver todos os testemunhos (${filteredVoices.length})`}
            </button>
          )}
          <a
            href={`https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(testimonials.leaveWhatsappMsg)}`}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.leaveBtn}
          >
            {testimonials.leaveBtnLabel}
          </a>
        </div>
      </div>

      {activeVoice && (
        <div
          className={styles.modalOverlay}
          onClick={() => setActiveVoice(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeVoice.name}
        >
          <div className={styles.modalCard} onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className={styles.modalCloseBtn}
              onClick={() => setActiveVoice(null)}
              aria-label="Fechar"
            >
              <X size={18} />
            </button>

            <div className={styles.modalMedia}>
              <img
                src={activeVoice.image}
                alt={activeVoice.name}
                className={styles.photo}
                style={{
                  width: '100%',
                  height: '100%',
                  display: 'block',
                  objectPosition: activeVoice.imagePosition || 'center 25%',
                }}
              />
              {activeVoice.location && (
                <span className={styles.locationPill}>
                  <MapPin size={13} />
                  {activeVoice.location}
                </span>
              )}
            </div>

            <div className={styles.modalBody}>
              <div>
                <h3 className={styles.authorName} style={{ fontSize: '1.35rem', marginBottom: '0.4rem' }}>
                  {activeVoice.name}
                </h3>
                <p className={styles.authorRole}>
                  <GraduationCap size={16} className={styles.authorRoleIcon} />
                  <span>{activeVoice.role}</span>
                </p>
              </div>

              <div className={styles.modalParagraphs}>
                {activeVoice.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
