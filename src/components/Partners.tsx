'use client';

import { Building2 } from 'lucide-react';
import styles from './Partners.module.css';
import { useLanguage } from '@/lib/LanguageContext';
import { STATIC_PARTNERS } from '@/data/staticData';

export default function Partners() {
  const { t } = useLanguage();

  return (
    <section className={styles.partners} id="parceiros">
      <div className={styles.container}>
        <div className={styles.header}>
          <p className={styles.badge}>{t.partners.badge}</p>
          <h2 className={styles.title}>{t.partners.heading}</h2>
          <p className={styles.subtitle}>{t.partners.subtitle}</p>
        </div>

        <div className={styles.grid}>
          {STATIC_PARTNERS.map((partner, i) => {
            const isImage = partner.logo && (partner.logo.startsWith('http') || partner.logo.startsWith('/'));
            return (
              <div key={i} className={styles.partnerCard}>
                <div className={styles.logoWrapper}>
                  {isImage ? (
                    <img src={partner.logo} alt={partner.name} className={styles.logoImg} />
                  ) : (
                    <span className={styles.icon}>
                      {partner.logo.length > 0 ? partner.logo : <Building2 size={32} />}
                    </span>
                  )}
                </div>
                <div className={styles.partnerInfo}>
                  <h3 className={styles.partnerName}>{partner.name}</h3>
                  {partner.category && (
                    <span className={styles.partnerCategory}>{partner.category}</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className={styles.ctaSection}>
          <a href="#contacto" className={styles.ctaButton}>
            {t.partners.becomePartner}
          </a>
        </div>
      </div>
    </section>
  );
}
