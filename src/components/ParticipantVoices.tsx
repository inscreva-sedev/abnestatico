'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Quote } from 'lucide-react';
import { STATIC_PARTICIPANT_VOICES, StaticParticipantVoice } from '@/data/staticData';
import { useLanguage } from '@/lib/LanguageContext';
import styles from './ParticipantVoices.module.css';

const COPY = {
  pt: {
    badge: 'Comunidade em Voz',
    title: 'Vozes dos Participantes',
    subtitle:
      'Histórias, motivações e expectativas de quem constrói o ecossistema empreendedor africano connosco.',
    tagPrefix: 'Participante',
  },
  en: {
    badge: 'Community Voices',
    title: 'Participant Voices',
    subtitle:
      'Stories, motivations, and expectations from those building the African entrepreneurial ecosystem with us.',
    tagPrefix: 'Participant',
  },
  fr: {
    badge: 'Voix de la Communauté',
    title: 'Voix des Participants',
    subtitle:
      "Histoires, motivations et attentes de celles et ceux qui bâtissent l'écosystème entrepreneurial africain avec nous.",
    tagPrefix: 'Participant(e)',
  },
} as const;

function VoiceCard({
  voice,
  index,
  featured,
  tagPrefix,
}: {
  voice: StaticParticipantVoice;
  index: number;
  featured: boolean;
  tagPrefix: string;
}) {
  return (
    <motion.article
      className={featured ? styles.featuredCard : styles.card}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, ease: 'easeOut', delay: index * 0.08 }}
    >
      <div className={featured ? styles.featuredMedia : styles.cardMedia}>
        <Image
          src={voice.image}
          alt={voice.name}
          fill
          sizes={featured ? '(max-width: 820px) 100vw, 320px' : '(max-width: 768px) 100vw, 400px'}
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
          <div className={styles.quoteHeader} style={{ marginBottom: '1rem' }}>
            <span className={styles.quoteIconBox} aria-hidden="true">
              <Quote size={20} />
            </span>
            <span className={styles.indexTag}>
              {tagPrefix} #{index + 1}
            </span>
          </div>

          <div className={styles.message}>
            {voice.paragraphs.map((paragraph, pIdx) => (
              <p key={pIdx}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className={styles.authorBlock}>
          <h3 className={styles.authorName}>{voice.name}</h3>
          <p className={styles.authorRole}>
            <GraduationCap size={16} className={styles.authorRoleIcon} />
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
  const isSingle = STATIC_PARTICIPANT_VOICES.length === 1;

  return (
    <section className={styles.section} id="participantes">
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.badge}>{copy.badge}</span>
          <h2 className={styles.title}>{copy.title}</h2>
          <p className={styles.subtitle}>{copy.subtitle}</p>
        </div>

        <div className={isSingle ? styles.singleWrapper : styles.grid}>
          {STATIC_PARTICIPANT_VOICES.map((voice, index) => (
            <VoiceCard
              key={voice.id}
              voice={voice}
              index={index}
              featured={isSingle}
              tagPrefix={copy.tagPrefix}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
