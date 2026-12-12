'use client';

import { useEffect, useState } from 'react';
import styles from './ForIndividuals.module.css';
import { useSiteContent } from '@/lib/ContentContext';
import CopyLinkButton from './CopyLinkButton';

export default function ForIndividuals() {
  const { content } = useSiteContent();
  const { forIndividuals, config } = content;
  const [highlightedId, setHighlightedId] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const targetId = new URLSearchParams(window.location.search).get('curso');
    if (!targetId) return;
    const exists = forIndividuals.offers.some((o) => o.id === targetId);
    if (exists) {
      queueMicrotask(() => setHighlightedId(targetId));
      setTimeout(() => {
        document.getElementById(`curso-${targetId}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 150);
    }
  }, [forIndividuals.offers]);

  return (
    <section className={styles.section} id="para-individuos">
      <div className={styles.container}>
        <div className={styles.header}>
          <p className={styles.eyebrow}>{forIndividuals.eyebrow}</p>
          <h2 className={styles.title}>{forIndividuals.title}</h2>
          <p className={styles.subtitle}>{forIndividuals.subtitle}</p>
        </div>

        <div className={styles.grid}>
          {forIndividuals.offers.map((offer) => {
            const badgeClass =
              offer.badgeTone === 'gold'
                ? styles.badgeGold
                : offer.badgeTone === 'blue'
                  ? styles.badgeBlue
                  : styles.badgeGreen;
            const isHighlighted = highlightedId === offer.id;

            return (
              <article
                key={offer.id}
                id={`curso-${offer.id}`}
                className={styles.card}
                style={
                  isHighlighted
                    ? { outline: '2px solid #dfb048', boxShadow: '0 14px 36px rgba(223, 176, 72, 0.25)' }
                    : undefined
                }
              >
                <div>
                  {offer.preview && (
                    <div className={styles.previewBox}>
                      <div className={styles.previewTop}>
                        <span className={styles.previewTitle}>{offer.preview.heading}</span>
                        <span className={styles.previewPill}>{offer.preview.pill}</span>
                      </div>
                      <div className={styles.previewRows}>
                        {offer.preview.rows.map(([left, right], rIdx) => (
                          <div key={`${left}-${rIdx}`} className={styles.previewRow}>
                            <span>{left}</span>
                            <strong>{right}</strong>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <span className={`${styles.badge} ${badgeClass}`}>{offer.badge}</span>
                  <h3 className={styles.cardTitle}>{offer.title}</h3>
                  <p className={styles.cardDesc}>{offer.description}</p>
                </div>

                <div>
                  <div className={styles.priceRows}>
                    {offer.prices.map((p, pIdx) => (
                      <div key={`${p.label}-${pIdx}`} className={styles.priceRow}>
                        <span className={styles.priceLabel}>{p.label}</span>
                        <span className={styles.priceValue}>{p.value}</span>
                      </div>
                    ))}
                  </div>

                  <div style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap', alignItems: 'center' }}>
                    <a
                      href={`https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(offer.whatsappMsg)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.ctaBtn}
                      style={{ flex: 1, minWidth: '140px' }}
                    >
                      {offer.ctaLabel}
                    </a>
                    <CopyLinkButton param="curso" id={offer.id} hash="para-individuos" label="Link" />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
