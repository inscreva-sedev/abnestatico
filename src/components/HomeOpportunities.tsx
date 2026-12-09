'use client';

import styles from './HomeOpportunities.module.css';
import { useSiteContent } from '@/lib/ContentContext';

export default function HomeOpportunities() {
  const { content } = useSiteContent();
  const { opportunities, config } = content;

  return (
    <section className={styles.section} id="oportunidades">
      <div className={styles.container}>
        <div className={styles.header}>
          <p className={styles.eyebrow}>{opportunities.eyebrow}</p>
          <h2 className={styles.title}>{opportunities.title}</h2>
        </div>

        <div className={styles.grid}>
          {opportunities.items.map((item) => (
            <article key={item.id} className={styles.card}>
              <div>
                <span className={styles.badge}>{item.badge}</span>
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <p className={styles.cardDesc}>{item.description}</p>
              </div>

              <a
                href={`https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(item.msg)}`}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.btnGold}
              >
                {item.ctaLabel}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
