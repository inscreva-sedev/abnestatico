'use client';

import styles from './ForIndividuals.module.css';
import { useSiteContent } from '@/lib/ContentContext';

export default function ForIndividuals() {
  const { content } = useSiteContent();
  const { forIndividuals, config } = content;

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

            return (
              <article key={offer.id} className={styles.card}>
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

                  <a
                    href={`https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(offer.whatsappMsg)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.ctaBtn}
                  >
                    {offer.ctaLabel}
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
