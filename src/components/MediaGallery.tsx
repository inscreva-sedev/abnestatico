'use client';

import styles from './MediaGallery.module.css';
import { useSiteContent } from '@/lib/ContentContext';
import { getEmbedVideoUrl } from '@/lib/contentHelpers';

export default function MediaGallery() {
  const { content } = useSiteContent();
  const { mediaGallery } = content;
  const rawEyebrow = (mediaGallery.eyebrow || '').trim();
  const eyebrow =
    !rawEyebrow ||
    rawEyebrow.toLowerCase() === 'fotos e vídeos' ||
    rawEyebrow.toLowerCase() === 'fotos e videos'
      ? 'GALERIA INSTITUCIONAL'
      : rawEyebrow;

  return (
    <section className={styles.section} id="fotos-videos">
      <div className={styles.container}>
        <div className={styles.header}>
          <div>
            <p className={styles.eyebrow}>{eyebrow}</p>
            <h2 className={styles.title}>{mediaGallery.title}</h2>
          </div>

          <a href={mediaGallery.ctaHref} className={styles.ytBtn}>
            {mediaGallery.ctaLabel}
          </a>
        </div>

        <div className={styles.grid}>
          {mediaGallery.items.map((item) => {
            const embedUrl = getEmbedVideoUrl(item.videoUrl);
            return (
              <div key={item.id} className={styles.card}>
                {embedUrl ? (
                  <div className={styles.mockupFrame} style={{ padding: 0, overflow: 'hidden', background: '#000' }}>
                    <iframe
                      src={embedUrl}
                      title={item.caption}
                      loading="lazy"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      style={{ width: '100%', height: '210px', border: 0, display: 'block' }}
                    />
                  </div>
                ) : item.image ? (
                  <div className={styles.mockupFrame} style={{ padding: 0, overflow: 'hidden' }}>
                    <img
                      src={item.image}
                      alt={item.caption}
                      style={{ width: '100%', height: '210px', objectFit: 'cover', display: 'block' }}
                    />
                  </div>
                ) : (
                  <div className={styles.mockupFrame}>
                    <div className={styles.mockupTop}>
                      <span className={styles.mockupTag}>{item.tag}</span>
                      <span>ABN Studio</span>
                    </div>

                    <div className={styles.mockupScreen}>
                      <p className={styles.mockupTitle}>{item.screenTitle}</p>
                      <div className={styles.mockupBar}>
                        <div className={styles.mockupBarFill} style={{ width: item.fill }} />
                      </div>
                    </div>

                    <span className={styles.mockupFooterPill}>{item.pill}</span>
                  </div>
                )}

                <p className={styles.caption}>{item.caption}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
