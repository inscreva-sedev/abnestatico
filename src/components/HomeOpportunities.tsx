'use client';

import { useLanguage } from '@/lib/LanguageContext';
import styles from './HomeOpportunities.module.css';
import { STATIC_OPPORTUNITIES, STATIC_CONFIG } from '@/data/staticData';

const catColors: Record<string, { color: string; bg: string }> = {
  'Financiamento': { color: '#22c55e', bg: 'rgba(34, 197, 94, 0.12)' },
  'Bolsa de Estudo': { color: '#38bdf8', bg: 'rgba(56, 189, 248, 0.12)' },
  'Concurso': { color: '#fb923c', bg: 'rgba(251, 146, 60, 0.12)' },
  'Aceleração': { color: '#ff6b00', bg: 'rgba(255, 107, 0, 0.12)' },
  'Emprego': { color: '#a855f7', bg: 'rgba(168, 85, 247, 0.12)' },
  'Edital': { color: '#f43f5e', bg: 'rgba(244, 63, 94, 0.12)' },
};

export default function HomeOpportunities() {
  const { language } = useLanguage();

  return (
    <section className={styles.section} id="oportunidades">
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.badge}>
            {language === 'pt' ? 'Oportunidades' : 'Opportunities'}
          </span>
          <h2 className={styles.title}>
            {language === 'pt' ? 'Oportunidades em Destaque' : 'Featured Opportunities'}
          </h2>
          <p className={styles.subtitle}>
            {language === 'pt'
              ? 'Editais, bolsas, financiamentos e concursos para acelerar o seu negócio em África.'
              : 'Grants, scholarships, funding and competitions to grow your business in Africa.'}
          </p>
        </div>

        <div className={styles.list}>
          {STATIC_OPPORTUNITIES.map(opp => {
            const cat = catColors[opp.category] || { color: '#ff6b00', bg: 'rgba(255, 107, 0, 0.12)' };
            const waText = `Olá ABN! Gostaria de obter informações sobre a oportunidade: *${opp.title}*.`;
            return (
              <div
                key={opp.id}
                className={styles.item}
                style={{ borderLeft: `4px solid ${cat.color}` }}
              >
                <div className={styles.content}>
                  <div className={styles.metaRow}>
                    <span
                      className={styles.catBadge}
                      style={{ color: cat.color, background: cat.bg, borderColor: `${cat.color}35` }}
                    >
                      {opp.category}
                    </span>
                    <span className={styles.location}>{opp.location} · {opp.deadline}</span>
                  </div>
                  <h3 className={styles.itemTitle}>{opp.title}</h3>
                  <p className={styles.itemDesc}>{opp.description}</p>
                </div>
                <div className={styles.actionBox}>
                  <span className={styles.amount} style={{ color: cat.color }}>
                    {opp.amount}
                  </span>
                  <a
                    href={`https://wa.me/${STATIC_CONFIG.whatsappNumber}?text=${encodeURIComponent(waText)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.applyLinkBtn}
                    style={{
                      background: `linear-gradient(135deg, ${cat.color} 0%, ${cat.color}dd 100%)`,
                      color: '#ffffff'
                    }}
                  >
                    {language === 'pt' ? 'Saber Mais' : 'Apply'}
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
