'use client';

import { motion } from 'framer-motion';
import styles from './Stats.module.css';
import { useLanguage } from '@/lib/LanguageContext';
import { useSiteContent } from '@/lib/ContentContext';

export default function Stats() {
  const { language } = useLanguage();
  const { content } = useSiteContent();
  const { stats } = content;

  return (
    <section className={styles.statsSection} id="impacto">
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>{stats.eyebrow}</span>
          <h2 className={styles.title}>{stats.title}</h2>
        </div>

        <div className={styles.grid}>
          {stats.items.map((stat, i) => {
            const label =
              language === 'en' ? stat.labelEn : language === 'fr' ? stat.labelFr : stat.labelPt;

            return (
              <motion.div
                key={`${stat.labelPt}-${i}`}
                className={styles.statItem}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
              >
                <div className={styles.value}>{stat.value}</div>
                <div className={styles.label}>{label}</div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
