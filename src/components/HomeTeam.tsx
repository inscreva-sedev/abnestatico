'use client';

import { motion } from 'framer-motion';
import styles from './HomeTeam.module.css';
import { STATIC_TEAM } from '@/data/staticData';

export default function HomeTeam() {
  return (
    <section className={styles.section} id="equipa">
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>A NOSSA EQUIPA</span>
          <h2 className={styles.title}>Quem dirige a ABN</h2>
        </div>

        <div className={styles.grid}>
          {STATIC_TEAM.map((member, idx) => (
            <motion.div
              key={member.id}
              className={styles.card}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: Math.min(idx, 4) * 0.05 }}
            >
              <div className={styles.imageWrapper}>
                <img
                  src={member.image}
                  alt={member.name}
                  className={styles.image}
                />
              </div>

              <div className={styles.cardBody}>
                <h3 className={styles.name}>{member.name}</h3>
                <p className={styles.role}>{member.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
