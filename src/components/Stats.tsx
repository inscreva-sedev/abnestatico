'use client';

import { motion } from 'framer-motion';
import styles from './Stats.module.css';
import { useLanguage } from '@/lib/LanguageContext';
import { STATIC_STATS } from '@/data/staticData';
import {
  Users,
  Briefcase,
  Globe2,
  TrendingUp,
  Building2
} from 'lucide-react';

const ICON_MAP: Record<string, React.ReactNode> = {
  users: <Users size={28} strokeWidth={1.8} />,
  business: <Briefcase size={28} strokeWidth={1.8} />,
  globe: <Globe2 size={28} strokeWidth={1.8} />,
  growth: <TrendingUp size={28} strokeWidth={1.8} />,
  partners: <Building2 size={28} strokeWidth={1.8} />,
  default: <TrendingUp size={28} strokeWidth={1.8} />,
};

const COLORS = ['#d4af37', '#3b82f6', '#10b981', '#f59e0b', '#ff6b00'];

export default function Stats() {
  const { language } = useLanguage();

  return (
    <section className={styles.statsSection} id="impacto">
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.badge}>
            {language === 'pt' ? 'Impacto no Ecossistema' : 'Ecosystem Impact'}
          </span>
          <h2 className={styles.title}>
            {language === 'pt' ? 'Nosso Impacto' : 'Our Impact'}
          </h2>
          <p className={styles.subtitle}>
            {language === 'pt'
              ? 'Resultados do ecossistema AfroBiz Network em África'
              : 'AfroBiz Network ecosystem results across Africa'}
          </p>
        </div>

        <div className={styles.grid}>
          {STATIC_STATS.map((stat, i) => {
            const color = COLORS[i % COLORS.length];
            const icon = ICON_MAP[stat.iconKey] || ICON_MAP.default;
            const label = language === 'en' ? stat.labelEn : language === 'fr' ? stat.labelFr : stat.labelPt;

            return (
              <motion.div
                key={i}
                className={styles.statCard}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <div className={styles.iconBox} style={{ background: `${color}14`, color }}>
                  {icon}
                </div>
                <div className={styles.value} style={{ color }}>
                  {stat.value}
                </div>
                <div className={styles.label}>{label}</div>
                <div className={styles.accentLine} style={{ background: color }} />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
