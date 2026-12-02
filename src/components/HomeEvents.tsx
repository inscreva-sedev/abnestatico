'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import styles from './HomeEvents.module.css';
import { motion } from 'framer-motion';
import { STATIC_EVENTS, STATIC_CONFIG, StaticEvent } from '@/data/staticData';

export default function HomeEvents() {
  const { language } = useLanguage();
  const [selectedEvent, setSelectedEvent] = useState<StaticEvent | null>(null);

  return (
    <section className={styles.section} id="eventos">
      <motion.div
        className={styles.container}
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <div className={styles.header}>
          <span className={styles.badge}>
            {language === 'pt' ? 'Agenda de Eventos' : 'Events Calendar'}
          </span>
          <h2 className={styles.title}>
            {language === 'pt' ? 'Próximos Eventos & Summits' : 'Upcoming Events & Summits'}
          </h2>
          <p className={styles.subtitle}>
            {language === 'pt'
              ? 'Conecte-se com mentores, investidores e líderes de negócios em eventos desenhados para África.'
              : 'Connect with mentors, investors and business leaders in events tailored for Africa.'}
          </p>
        </div>

        <div className={styles.grid}>
          {STATIC_EVENTS.map(ev => {
            const dateObj = new Date(ev.date);
            const formattedDate = dateObj.toLocaleDateString(language === 'pt' ? 'pt-PT' : 'en-US', {
              day: 'numeric',
              month: 'long',
              year: 'numeric'
            });

            return (
              <div key={ev.id} className={styles.card}>
                <div className={styles.imageBox}>
                  <img src={ev.imageUrl || '/abn-logo.png'} alt={ev.title} className={styles.image} />
                  <span className={styles.catTag}>{ev.category}</span>
                </div>

                <div className={styles.body}>
                  <div className={styles.dateRow}>
                    <span>{formattedDate}</span>
                  </div>
                  <h3 className={styles.cardTitle}>{ev.title}</h3>
                  <p className={styles.cardDesc}>{ev.description}</p>
                  <div className={styles.cardFooter}>
                    <span className={styles.location}>{ev.location}</span>
                    <button
                      type="button"
                      onClick={() => setSelectedEvent(ev)}
                      className={styles.detailsBtn}
                      style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}
                    >
                      {language === 'pt' ? 'Detalhes' : 'Details'}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>

      {selectedEvent && (
        <div
          onClick={() => setSelectedEvent(null)}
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
              maxWidth: '520px',
              width: '100%',
              overflow: 'hidden',
              boxShadow: '0 25px 50px rgba(0,0,0,0.25)',
              position: 'relative'
            }}
          >
            <button
              onClick={() => setSelectedEvent(null)}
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
                cursor: 'pointer'
              }}
            >
              ✕
            </button>
            <img src={selectedEvent.imageUrl} alt={selectedEvent.title} style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
            <div style={{ padding: '1.75rem' }}>
              <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#2a4fa6', textTransform: 'uppercase' }}>
                {selectedEvent.category} · {selectedEvent.location}
              </span>
              <h3 style={{ margin: '0.4rem 0 0.8rem', fontSize: '1.35rem', color: '#0f172a' }}>{selectedEvent.title}</h3>
              <p style={{ color: '#475569', lineHeight: 1.6, fontSize: '0.94rem', marginBottom: '1.4rem' }}>
                {selectedEvent.description}
              </p>
              <a
                href={`https://wa.me/${STATIC_CONFIG.whatsappNumber}?text=${encodeURIComponent(`Olá ABN! Gostaria de reservar vaga / saber mais sobre o evento: *${selectedEvent.title}*.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{ width: '100%', borderRadius: '10px' }}
              >
                Garantir Participação via WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
