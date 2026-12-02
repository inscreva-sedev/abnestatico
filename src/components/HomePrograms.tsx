'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import styles from './HomePrograms.module.css';
import { motion } from 'framer-motion';
import { STATIC_PROGRAMS, STATIC_CONFIG, StaticProgram } from '@/data/staticData';

export default function HomePrograms() {
  const { language } = useLanguage();
  const [selectedProgram, setSelectedProgram] = useState<StaticProgram | null>(null);

  const phaseColors: Record<string, string> = {
    'Incubação & Aceleração': '#d4af37',
    'Desenvolvimento': '#3498db',
    'Formação': '#2ecc71',
    'Networking': '#e67e22',
  };

  return (
    <section className={styles.section} id="programas">
      <motion.div
        className={styles.container}
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <div className={styles.header}>
          <span className={styles.badge}>
            {language === 'pt' ? 'Programas ABN' : 'ABN Programs'}
          </span>
          <h2 className={styles.title}>
            {language === 'pt' ? 'Programas de Incubação & Aceleração' : 'Incubation & Acceleration Programs'}
          </h2>
          <p className={styles.subtitle}>
            {language === 'pt'
              ? 'Desde a ideia até ao crescimento: acompanhamos empreendedores em cada etapa da jornada.'
              : 'From idea to growth: we support entrepreneurs at every step of the journey.'}
          </p>
        </div>

        <div className={styles.grid}>
          {STATIC_PROGRAMS.map(prog => {
            const phaseColor = phaseColors[prog.phase] || '#d4af37';
            return (
              <div key={prog.id} className={styles.card}>
                <div className={styles.cardImage}>
                  <img src={prog.image} alt={prog.title} />
                </div>
                <div className={styles.cardContent}>
                  <div className={styles.meta}>
                    <span
                      className={styles.phaseBadge}
                      style={{ color: phaseColor, background: `${phaseColor}15`, border: `1px solid ${phaseColor}30` }}
                    >
                      {prog.phase}
                    </span>
                    <span className={styles.durationBadge}>{prog.duration}</span>
                  </div>
                  <h3 className={styles.cardTitle}>{prog.title}</h3>
                  <p className={styles.cardDesc}>{prog.description}</p>

                  <div className={styles.cardAction}>
                    <button
                      type="button"
                      onClick={() => setSelectedProgram(prog)}
                      className={styles.actionBtn}
                      style={{ width: '100%', cursor: 'pointer', border: 'none' }}
                    >
                      {language === 'pt' ? 'Saber Mais & Candidatar' : 'Learn More & Apply'}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>

      {selectedProgram && (
        <div
          onClick={() => setSelectedProgram(null)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(15, 23, 42, 0.72)',
            backdropFilter: 'blur(4px)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.5rem'
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: '#ffffff',
              borderRadius: '20px',
              maxWidth: '560px',
              width: '100%',
              overflow: 'hidden',
              boxShadow: '0 25px 50px rgba(0,0,0,0.25)',
              position: 'relative'
            }}
          >
            <button
              onClick={() => setSelectedProgram(null)}
              style={{
                position: 'absolute',
                top: '14px',
                right: '14px',
                background: 'rgba(255,255,255,0.9)',
                border: 'none',
                borderRadius: '50%',
                width: '34px',
                height: '34px',
                fontWeight: 800,
                cursor: 'pointer',
                zIndex: 2
              }}
            >
              ✕
            </button>
            <img src={selectedProgram.image} alt={selectedProgram.title} style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
            <div style={{ padding: '1.75rem' }}>
              <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#ff6b00', textTransform: 'uppercase' }}>
                {selectedProgram.phase} · {selectedProgram.duration}
              </span>
              <h3 style={{ margin: '0.4rem 0 0.8rem', fontSize: '1.4rem', color: '#0f172a' }}>{selectedProgram.title}</h3>
              <p style={{ color: '#475569', lineHeight: 1.6, fontSize: '0.94rem', marginBottom: '1rem' }}>
                {selectedProgram.description}
              </p>
              <ul style={{ margin: '0 0 1.4rem 1.1rem', color: '#1e293b', fontSize: '0.9rem', lineHeight: 1.7 }}>
                {selectedProgram.highlights.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                <a
                  href={`https://wa.me/${STATIC_CONFIG.whatsappNumber}?text=${encodeURIComponent(`Olá! Gostaria de me candidatar ao programa *${selectedProgram.title}* da ABN.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                  style={{ flex: 1, borderRadius: '10px' }}
                >
                  Candidatar via WhatsApp
                </a>
                <a
                  href="#contacto"
                  onClick={() => setSelectedProgram(null)}
                  className="btn-outline"
                  style={{ borderRadius: '10px' }}
                >
                  Enviar Mensagem
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
