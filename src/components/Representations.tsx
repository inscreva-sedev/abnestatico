'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import type { StaticRepresentation } from '@/data/staticData';
import { defaultSiteContent, useSiteContent } from '@/lib/ContentContext';
import styles from './Representations.module.css';

export default function Representations() {
  const { content } = useSiteContent();
  const { representations, config } = content;
  const [selectedRep, setSelectedRep] = useState<StaticRepresentation | null>(null);

  useEffect(() => {
    if (!selectedRep) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedRep(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedRep]);

  const enrichedItems: StaticRepresentation[] = representations.items.map((rep) => {
    const fallback = defaultSiteContent.representations.items.find(
      (item) => item.flagCode === rep.flagCode
    );
    if (!fallback) return rep;
    const hasCustomPhoto = Boolean(rep.image);
    return {
      ...rep,
      representative: hasCustomPhoto
        ? rep.representative
        : fallback.representative || rep.representative,
      city: hasCustomPhoto ? rep.city : fallback.city || rep.city,
      image: rep.image || fallback.image,
      imagePosition: rep.imagePosition || fallback.imagePosition,
      bio: rep.bio || fallback.bio,
    };
  });

  const headquartersItems = enrichedItems.filter((rep) => !rep.image && !rep.representative);
  const representativeItems = enrichedItems.filter((rep) => rep.image || rep.representative);

  return (
    <section id="representacoes" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>{representations.eyebrow}</span>
          <h2 className={styles.title}>{representations.title}</h2>
        </div>

        {headquartersItems.map((hq, idx) => (
          <motion.div
            key={`hq-${hq.flagCode}-${idx}`}
            className={styles.hqCard}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
          >
            <div className={styles.hqMain}>
              <div className={styles.countryRow}>
                <span className={`fi fi-${hq.flagCode} ${styles.flag}`} />
                <span className={styles.country}>{hq.country}</span>
                <span className={styles.hqBadge}>{hq.role}</span>
              </div>
              <h3 className={styles.hqCity}>{hq.city}</h3>
              <p className={styles.focus}>{hq.focus}</p>
            </div>
            {hq.email && (
              <a href={`mailto:${hq.email}`} className={styles.hqEmail}>
                {hq.email}
              </a>
            )}
          </motion.div>
        ))}

        <div className={styles.grid}>
          {representativeItems.map((rep, idx) => {
            const hasBio = Boolean(rep.bio && rep.bio.trim().length > 0);
            return (
              <motion.article
                key={`${rep.flagCode}-${idx}`}
                className={styles.card}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, ease: 'easeOut', delay: idx * 0.06 }}
              >
                {rep.image && (
                  <div
                    className={`${styles.photoWrap} ${hasBio ? styles.photoClickable : ''}`}
                    onClick={hasBio ? () => setSelectedRep(rep) : undefined}
                  >
                    <img
                      src={rep.image}
                      alt={rep.representative || rep.country}
                      className={styles.photo}
                      style={rep.imagePosition ? { objectPosition: rep.imagePosition } : undefined}
                    />
                    <div className={styles.photoOverlay} />
                    <span className={styles.countryPill}>
                      <span className={`fi fi-${rep.flagCode} ${styles.flag}`} />
                      <span>{rep.country}</span>
                    </span>
                  </div>
                )}

                <div className={styles.cardBody}>
                  {!rep.image && (
                    <div className={styles.countryRow}>
                      <span className={`fi fi-${rep.flagCode} ${styles.flag}`} />
                      <span className={styles.country}>{rep.country}</span>
                    </div>
                  )}

                  <span className={styles.roleTag}>
                    {rep.role} · {rep.city}
                  </span>

                  <h3 className={styles.repName}>{rep.representative || rep.city}</h3>

                  <p className={styles.focus}>{rep.focus}</p>

                  {hasBio && (
                    <button
                      type="button"
                      className={styles.bioBtn}
                      onClick={() => setSelectedRep(rep)}
                    >
                      Ver biografia
                    </button>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {selectedRep && (
        <div
          className={styles.modalOverlay}
          onClick={() => setSelectedRep(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`Biografia de ${selectedRep.representative || selectedRep.country}`}
        >
          <div className={styles.modalCard} onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className={styles.closeBtn}
              onClick={() => setSelectedRep(null)}
              aria-label="Fechar"
            >
              ✕
            </button>

            <div className={styles.modalHead}>
              {selectedRep.image && (
                <img
                  src={selectedRep.image}
                  alt={selectedRep.representative || selectedRep.country}
                  className={styles.modalAvatar}
                  style={
                    selectedRep.imagePosition
                      ? { objectPosition: selectedRep.imagePosition }
                      : undefined
                  }
                />
              )}
              <div>
                <div className={styles.modalCountryRow}>
                  <span className={`fi fi-${selectedRep.flagCode} ${styles.flag}`} />
                  <span className={styles.modalCountry}>{selectedRep.country}</span>
                </div>
                <h3 className={styles.modalName}>{selectedRep.representative}</h3>
                <p className={styles.modalRole}>
                  {selectedRep.role} · {selectedRep.city}
                </p>
              </div>
            </div>

            {selectedRep.bio && (
              <div className={styles.modalBio}>
                {selectedRep.bio.split(/\n\n+/).map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            )}

            <div className={styles.modalFooter}>
              <a
                href={`https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(
                  `Olá ABN! Gostaria de entrar em contacto com a representação de ${selectedRep.country} (${selectedRep.representative}).`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.modalCta}
              >
                Contactar Representação via WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
