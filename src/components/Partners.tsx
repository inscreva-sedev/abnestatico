'use client';

import { STATIC_PARTNERS, STATIC_CONFIG } from '@/data/staticData';
import styles from './Partners.module.css';

export default function Partners() {
  const whatsappUrl = `https://wa.me/${STATIC_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    'Olá ABN! A nossa organização gostaria de explorar uma parceria estratégica com a AfroBiz Network.'
  )}`;

  return (
    <section className={styles.partners} id="parceiros">
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>PARCEIROS</span>
          <h2 className={styles.title}>Quem já trabalhou connosco</h2>
          <p className={styles.subtitle}>
            Bancos, organizações e redes de quatro países que se juntaram aos programas e eventos da ABN em 2026.
          </p>
        </div>

        <div className={styles.grid}>
          {STATIC_PARTNERS.map((partner) => {
            const isImage = partner.logo && (partner.logo.startsWith('http') || partner.logo.startsWith('/'));
            return (
              <div key={partner.name} className={styles.partnerCard}>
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
            <h3>A sua organização quer chegar a empreendedores em cinco países?</h3>
            <p>Patrocine um evento, co-organize um programa ou leve os seus produtos à rede ABN.</p>
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.ctaButton}
          >
            Tornar-se Parceiro
          </a>
        </div>
      </div>
    </section>
  );
}
