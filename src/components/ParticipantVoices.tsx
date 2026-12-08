'use client';

import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Quote, X } from 'lucide-react';
import { STATIC_PARTICIPANT_VOICES, STATIC_CONFIG, StaticParticipantVoice } from '@/data/staticData';
import { useLanguage } from '@/lib/LanguageContext';
import styles from './ParticipantVoices.module.css';

const COPY = {
  pt: {
    badge: 'TESTEMUNHOS',
    title: 'O que dizem os participantes e clientes',
    subtitle:
      'Histórias reais de empreendedores e graduados que passaram pelos programas da ABN.',
    tagPrefix: 'Participante',
    allFilter: 'Todos',
    readMore: 'Ler mensagem completa',
    showMore: 'Ver todos os testemunhos',
    showLess: 'Mostrar menos',
    leaveTestimonial: 'Já participou? Deixe o seu testemunho',
  },
  en: {
    badge: 'TESTIMONIALS',
    title: 'What participants and clients say',
    subtitle:
      'Real stories from entrepreneurs and graduates who joined ABN programs.',
    tagPrefix: 'Participant',
    allFilter: 'All',
    readMore: 'Read full message',
    showMore: 'View all testimonials',
    showLess: 'Show less',
    leaveTestimonial: 'Already participated? Leave your testimonial',
  },
  fr: {
    badge: 'TÉMOIGNAGES',
    title: 'Ce que disent les participants et clients',
    subtitle:
      'Histoires réelles des entrepreneurs et diplômés ayant suivi les programmes de l’ABN.',
    tagPrefix: 'Participant(e)',
    allFilter: 'Tous',
    readMore: 'Lire le message complet',
    showMore: 'Voir tous les témoignages',
    showLess: 'Voir moins',
    leaveTestimonial: 'Déjà participé ? Laissez votre témoignage',
  },
} as const;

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
  tagPrefix,
  readMoreLabel,
  onSelect,
}: {
  voice: StaticParticipantVoice;
  index: number;
  featured: boolean;
  tagPrefix: string;
  readMoreLabel: string;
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
        <Image
          src={voice.image}
          alt={voice.name}
          fill
          sizes={featured ? '(max-width: 820px) 100vw, 320px' : '(max-width: 640px) 100vw, 380px'}
          className={styles.photo}
          style={voice.imagePosition ? { objectPosition: voice.imagePosition } : undefined}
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
            <span className={styles.indexTag}>
              {tagPrefix} #{index + 1}
            </span>
          </div>

          <p className={styles.previewText}>{fullMessage}</p>

          <button
            type="button"
            className={styles.readMoreBtn}
            onClick={() => onSelect(voice)}
          >
            {readMoreLabel}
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
  const { language } = useLanguage();
  const copy = COPY[language] || COPY.pt;

  const [selectedCountry, setSelectedCountry] = useState<string>('ALL');
  const [showAll, setShowAll] = useState(false);
  const [activeVoice, setActiveVoice] = useState<StaticParticipantVoice | null>(null);

  const filteredVoices = useMemo(() => {
    if (selectedCountry === 'ALL') return STATIC_PARTICIPANT_VOICES;
    return STATIC_PARTICIPANT_VOICES.filter((v) => matchesCountry(v.location, selectedCountry));
  }, [selectedCountry]);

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
          <span className={styles.badge}>{copy.badge}</span>
          <h2 className={styles.title}>{copy.title}</h2>
          <p className={styles.subtitle}>{copy.subtitle}</p>
        </div>

        <div className={styles.filterRow} role="tablist" aria-label={copy.title}>
          <button
            type="button"
            className={`${styles.filterBtn} ${selectedCountry === 'ALL' ? styles.filterBtnActive : ''}`}
            onClick={() => {
              setSelectedCountry('ALL');
              setShowAll(false);
            }}
          >
            {copy.allFilter} ({STATIC_PARTICIPANT_VOICES.length})
          </button>
          {COUNTRY_FILTERS.map((country) => {
            const count = STATIC_PARTICIPANT_VOICES.filter((v) => matchesCountry(v.location, country)).length;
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
              tagPrefix={copy.tagPrefix}
              readMoreLabel={copy.readMore}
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
              {showAll
                ? copy.showLess
                : `${copy.showMore} (${filteredVoices.length})`}
            </button>
          )}
          <a
            href={`https://wa.me/${STATIC_CONFIG.whatsappNumber}?text=${encodeURIComponent(
              'Olá ABN! Gostaria de partilhar o meu testemunho sobre a minha participação na AfroBiz Network.'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.leaveBtn}
          >
            {copy.leaveTestimonial}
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
              <Image
                src={activeVoice.image}
                alt={activeVoice.name}
                fill
                sizes="(max-width: 820px) 94vw, 280px"
                className={styles.photo}
                style={activeVoice.imagePosition ? { objectPosition: activeVoice.imagePosition } : undefined}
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
