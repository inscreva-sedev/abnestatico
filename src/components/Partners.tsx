'use client';

import { useSiteContent } from '@/lib/ContentContext';
import styles from './Partners.module.css';

export default function Partners() {
  const { content } = useSiteContent();
  const { partners, config } = content;
  const whatsappUrl = `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(
    partners.ctaWhatsappMsg
  )}`;

  return (
    <section className={styles.partners} id="parceiros">
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>{partners.eyebrow}</span>
          <h2 className={styles.title}>{partners.title}</h2>
          <p className={styles.subtitle}>{partners.subtitle}</p>
        </div>

        <div className={styles.grid}>
          {partners.items.map((partner, idx) => {
            const isImage =
              partner.logo &&
              (partner.logo.startsWith('http') ||
                partner.logo.startsWith('/') ||
                partner.logo.startsWith('data:'));
            return (
              <div key={`${partner.name}-${idx}`} className={styles.partnerCard}>
                <div className={styles.logoWrapper}>
                  {isImage ? (
                    <img src={partner.logo} alt={partner.name} className={styles.logoImg} />
                  ) : (
                    <span className={styles.logoMark}>{partner.name}</span>
                  )}
                </div>
                <div className={styles.partnerInfo}>
                  <h3 className={styles.partnerName}>{partner.name}</h3>
                  {partner.description && (
                    <p className={styles.partnerDesc}>{partner.description}</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className={styles.ctaBanner}>
          <div className={styles.ctaText}>
            <h3>{partners.ctaHeading}</h3>
            <p>{partners.ctaSubheading}</p>
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.ctaButton}
          >
            {partners.ctaBtnLabel}
          </a>
        </div>
      </div>
    </section>
  );
}
