'use client';

import { motion } from 'framer-motion';
import { useSiteContent } from '@/lib/ContentContext';
import styles from './Representations.module.css';

export default function Representations() {
  const { content } = useSiteContent();
  const { representations } = content;

  return (
    <section id="representacoes" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>{representations.eyebrow}</span>
          <h2 className={styles.title}>{representations.title}</h2>
        </div>

        <div className={styles.grid}>
          {representations.items.map((rep, idx) => (
            <motion.div
              key={`${rep.flagCode}-${idx}`}
              className={styles.card}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, ease: 'easeOut', delay: idx * 0.06 }}
            >
              <div className={styles.countryRow}>
                <span className={`fi fi-${rep.flagCode} ${styles.flag}`} />
                <span className={styles.country}>{rep.country}</span>
              </div>

              <h3 className={styles.cityRep}>
                {rep.representative ? `${rep.city} · ${rep.representative}` : rep.city}
              </h3>

              <p className={styles.focus}>{rep.focus}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
