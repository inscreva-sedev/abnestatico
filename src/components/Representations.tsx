'use client';

import { motion } from 'framer-motion';
import { useLanguage } from '@/lib/LanguageContext';
import { STATIC_REPRESENTATIONS } from '@/data/staticData';
import styles from './Representations.module.css';

export default function Representations() {
  const { language } = useLanguage();

  return (
    <section id="representacoes" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.badge}>
            {language === 'pt' ? 'Presença em 5 Países' : 'Presence in 5 Countries'}
          </span>
          <h2 className={styles.title}>
            {language === 'pt' ? 'Representações Nacionais ABN' : 'ABN National Representations'}
          </h2>
          <p className={styles.subtitle}>
            {language === 'pt'
              ? 'Conectamos mercados locais a oportunidades globais com delegações ativas em cinco países africanos.'
              : 'Connecting local markets to global opportunities with active delegations across five African countries.'}
          </p>
        </div>

        <div className={styles.grid}>
          {STATIC_REPRESENTATIONS.map((rep, idx) => (
            <motion.div
              key={rep.flagCode}
              className={styles.card}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, ease: 'easeOut', delay: idx * 0.06 }}
            >
              <div className={styles.cardHead}>
                <span className={`fi fi-${rep.flagCode} ${styles.flag}`} />
                <div>
                  <h3 className={styles.country}>{rep.country}</h3>
                  <span className={styles.city}>{rep.city}</span>
                </div>
              </div>
              <p className={styles.role}>{rep.role}</p>
              <p className={styles.focus}>{rep.focus}</p>
              <a href={`mailto:${rep.email}`} className={styles.emailLink}>
                {rep.email}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
