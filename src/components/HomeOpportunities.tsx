'use client';

import { useEffect, useState } from 'react';
import { ExternalLink, Eye, PlayCircle, X } from 'lucide-react';
import styles from './HomeOpportunities.module.css';
import { useSiteContent } from '@/lib/ContentContext';
import { getEmbedVideoUrl, isDirectVideoFile } from '@/lib/contentHelpers';
import type { OpportunityCardItem } from '@/types/siteContent';

function resolveApplyHref(item: OpportunityCardItem, whatsappNumber: string): string | null {
  const direct = item.applyUrl?.trim();
  if (direct) return direct;
  if (item.msg?.trim()) {
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(item.msg)}`;
  }
  return null;
}

export default function HomeOpportunities() {
  const { content } = useSiteContent();
  const { opportunities, config } = content;
  const [selected, setSelected] = useState<OpportunityCardItem | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selected]);

  const selectedApplyHref = selected ? resolveApplyHref(selected, config.whatsappNumber) : null;
  const selectedEmbedUrl = selected ? getEmbedVideoUrl(selected.videoUrl) : null;
  const selectedDirectVideo =
    Boolean(selected?.videoUrl) && !selectedEmbedUrl && isDirectVideoFile(selected?.videoUrl);
  const selectedExternalVideo =
    selected?.videoUrl?.trim() && !selectedEmbedUrl && !selectedDirectVideo
      ? selected.videoUrl.trim()
      : null;

  return (
    <section className={styles.section} id="oportunidades">
      <div className={styles.container}>
        <div className={styles.header}>
          <p className={styles.eyebrow}>{opportunities.eyebrow}</p>
          <h2 className={styles.title}>{opportunities.title}</h2>
        </div>

        <div className={styles.grid}>
          {opportunities.items.map((item) => {
            const applyHref = resolveApplyHref(item, config.whatsappNumber);
            const embedUrl = getEmbedVideoUrl(item.videoUrl);
            const directVideo = !embedUrl && isDirectVideoFile(item.videoUrl);

            return (
              <article key={item.id} className={styles.card}>
                <div className={styles.cardTop}>
                  {item.image ? (
                    <button
                      type="button"
                      className={styles.mediaButton}
                      onClick={() => setSelected(item)}
                      aria-label={`Ver detalhes de ${item.title}`}
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className={styles.cardImage}
                        loading="lazy"
                      />
                      {item.videoUrl && (
                        <span className={styles.videoBadge}>
                          <PlayCircle size={13} />
                          <span>Vídeo</span>
                        </span>
                      )}
                    </button>
                  ) : embedUrl ? (
                    <div className={styles.videoFrame}>
                      <iframe
                        src={embedUrl}
                        title={item.title}
                        loading="lazy"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  ) : directVideo && item.videoUrl ? (
                    <div className={styles.videoFrame}>
                      <video src={item.videoUrl} controls preload="metadata" />
                    </div>
                  ) : null}

                  <span className={styles.badge}>{item.badge}</span>
                  <h3 className={styles.cardTitle}>{item.title}</h3>
                  <p className={styles.cardDesc}>{item.description}</p>
                </div>

                <div className={styles.cardActions}>
                  <button
                    type="button"
                    className={styles.btnGhost}
                    onClick={() => setSelected(item)}
                  >
                    <Eye size={14} />
                    <span>Ver detalhes</span>
                  </button>

                  {applyHref && (
                    <a
                      href={applyHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.btnGold}
                    >
                      <span>{item.ctaLabel || 'Candidatar-se'}</span>
                      <ExternalLink size={14} />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {selected && (
        <div
          className={styles.modalOverlay}
          role="dialog"
          aria-modal="true"
          aria-labelledby="opportunity-modal-title"
          onClick={() => setSelected(null)}
        >
          <div className={styles.modalCard} onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className={styles.modalClose}
              onClick={() => setSelected(null)}
              aria-label="Fechar detalhes"
            >
              <X size={18} />
            </button>

            <div className={styles.modalBody}>
              <span className={styles.badge}>{selected.badge}</span>
              <h3 id="opportunity-modal-title" className={styles.modalTitle}>
                {selected.title}
              </h3>

              {selected.image && (
                <div className={styles.modalImageWrap}>
                  <img src={selected.image} alt={selected.title} className={styles.modalImage} />
                </div>
              )}

              {selectedEmbedUrl && (
                <div className={styles.modalVideoWrap}>
                  <iframe
                    src={selectedEmbedUrl}
                    title={selected.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              )}

              {selectedDirectVideo && selected.videoUrl && (
                <div className={styles.modalVideoWrap}>
                  <video src={selected.videoUrl} controls preload="metadata" />
                </div>
              )}

              <p className={styles.modalDesc}>{selected.description}</p>

              <div className={styles.modalActions}>
                {selectedApplyHref && (
                  <a
                    href={selectedApplyHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.btnGold}
                  >
                    <span>{selected.ctaLabel || 'Candidatar-se'}</span>
                    <ExternalLink size={15} />
                  </a>
                )}

                {selectedExternalVideo && (
                  <a
                    href={selectedExternalVideo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.btnGhost}
                  >
                    <PlayCircle size={15} />
                    <span>Assistir vídeo</span>
                    <ExternalLink size={13} />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
