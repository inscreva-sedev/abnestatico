'use client';

import { motion } from 'framer-motion';
import { useSiteContent } from '@/lib/ContentContext';
import styles from './NewMarkets.module.css';

export default function NewMarkets() {
  const { content } = useSiteContent();
  const { newMarkets, config } = content;
  const whatsappUrl = `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(
    newMarkets.whatsappMsg
  )}`;

  return (
    <section id="novos-mercados" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.topRow}>
          <div className={styles.headerText}>
            <span className={styles.eyebrow}>{newMarkets.eyebrow}</span>
            <h2 className={styles.title}>{newMarkets.title}</h2>
            <p className={styles.subtitle}>{newMarkets.subtitle}</p>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.ctaBtn}
          >
            {newMarkets.ctaLabel}
          </a>
        </div>

        <div className={styles.grid}>
          {newMarkets.steps.map((item, idx) => (
            <motion.div
              key={`${item.num}-${idx}`}
              className={styles.card}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
            >
              <span className={styles.number}>{item.num}</span>
              <h3 className={styles.cardTitle}>{item.title}</h3>
              <p className={styles.cardDesc}>{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
