'use client';

import styles from './Hero.module.css';
import { useSiteContent } from '@/lib/ContentContext';

export default function Hero() {
  const { content } = useSiteContent();
  const { hero, config } = content;

  return (
    <section className={styles.hero} id="inicio">
      <div className={styles.container}>
        <div>
          <p className={styles.eyebrow}>{hero.eyebrow}</p>

          <h1 className={styles.title}>{hero.title}</h1>

          <p className={styles.subtitle}>{hero.subtitle}</p>

          <div className={styles.actions}>
            <a href={hero.primaryBtnHref} className={styles.btnGold}>
              {hero.primaryBtnLabel}
            </a>
            <a href={hero.secondaryBtnHref} className={styles.btnGold}>
              {hero.secondaryBtnLabel}
            </a>
            <a href={hero.outlineBtnHref} className={styles.btnOutline}>
              {hero.outlineBtnLabel}
            </a>
          </div>
        </div>

        <div className={styles.featuredCard}>
          <p className={styles.cardEyebrow}>{hero.cardEyebrow}</p>
          <h2 className={styles.cardTitle}>{hero.cardTitle}</h2>
          <p className={styles.cardMeta}>{hero.cardMeta}</p>
          <p className={styles.cardPrice}>{hero.cardPrice}</p>

          <a
            href={`https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(hero.cardWhatsappMsg)}`}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.cardBtn}
          >
            {hero.cardCtaLabel}
          </a>

          <div className={styles.cardStats}>
            {hero.cardStats.map((st, idx) => (
              <div key={`${st.label}-${idx}`} className={styles.statItem}>
                <span className={styles.statValue}>{st.value}</span>
                <span className={styles.statLabel}>{st.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
