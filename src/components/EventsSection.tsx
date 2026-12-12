'use client';

import { useState } from 'react';
import { FileText } from 'lucide-react';
import styles from './EventsSection.module.css';
import { useSiteContent } from '@/lib/ContentContext';

export default function EventsSection() {
  const { content } = useSiteContent();
  const { events, config } = content;
  const [tab, setTab] = useState<'upcoming' | 'past'>('upcoming');
  const items = tab === 'upcoming' ? events.upcoming : events.past;

  return (
    <section className={styles.section} id="eventos">
      <div className={styles.container}>
        <div className={styles.header}>
          <div>
            <p className={styles.eyebrow}>{events.eyebrow}</p>
            <h2 className={styles.title}>{events.title}</h2>
          </div>

          <div className={styles.toggleGroup} role="tablist" aria-label="Eventos">
            <button
              type="button"
              className={`${styles.toggleBtn} ${tab === 'upcoming' ? styles.toggleBtnActive : ''}`}
              onClick={() => setTab('upcoming')}
            >
              {events.upcomingLabel}
            </button>
            <button
              type="button"
              className={`${styles.toggleBtn} ${tab === 'past' ? styles.toggleBtnActive : ''}`}
              onClick={() => setTab('past')}
            >
              {events.pastLabel}
            </button>
          </div>
        </div>

        <div className={styles.grid}>
          {items.map((item) => {
            const href = item.whatsappMsg
              ? `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(item.whatsappMsg)}`
              : item.href || '#artigos';
            const isExternal = Boolean(item.whatsappMsg);

            return (
              <article key={item.id} className={styles.card}>
                <div>
                  <span className={styles.badge}>{item.badge}</span>
                  <h3 className={styles.cardTitle}>{item.title}</h3>
                  <p className={styles.cardDesc}>{item.description}</p>
                </div>

                <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', alignItems: 'center' }}>
                  <a
                    href={href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    className={item.outline ? styles.btnOutline : styles.btnForest}
                  >
                    {item.ctaLabel}
                  </a>
                  {item.pdfUrl && (
                    <a
                      href={item.pdfUrl}
                      target={item.pdfUrl.startsWith('data:') ? undefined : '_blank'}
                      rel={item.pdfUrl.startsWith('data:') ? undefined : 'noopener noreferrer'}
                      download={item.pdfUrl.startsWith('data:') ? `${item.pdfLabel || 'evento'}.pdf` : undefined}
                      className={styles.btnOutline}
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
                    >
                      <FileText size={14} />
                      <span>{item.pdfLabel || 'Ver PDF'}</span>
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
