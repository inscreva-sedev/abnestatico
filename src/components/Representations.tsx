'use client';

import { motion } from 'framer-motion';
import { STATIC_REPRESENTATIONS } from '@/data/staticData';
import styles from './Representations.module.css';

export default function Representations() {
  return (
    <section id="representacoes" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>REPRESENTAÇÕES NACIONAIS</span>
          <h2 className={styles.title}>Presentes em cinco países</h2>
        </div>

        <div className={styles.grid}>
          {STATIC_REPRESENTATIONS.map((rep, idx) => (
            <motion.div
              key={rep.flagCode}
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
