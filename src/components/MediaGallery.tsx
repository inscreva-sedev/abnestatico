'use client';

import styles from './MediaGallery.module.css';
import { useSiteContent } from '@/lib/ContentContext';

export default function MediaGallery() {
  const { content } = useSiteContent();
  const { mediaGallery } = content;

  return (
    <section className={styles.section} id="fotos-videos">
      <div className={styles.container}>
        <div className={styles.header}>
          <div>
            <p className={styles.eyebrow}>{mediaGallery.eyebrow}</p>
            <h2 className={styles.title}>{mediaGallery.title}</h2>
          </div>

          <a href={mediaGallery.ctaHref} className={styles.ytBtn}>
            {mediaGallery.ctaLabel}
          </a>
        </div>

        <div className={styles.grid}>
          {mediaGallery.items.map((item) => (
            <div key={item.id} className={styles.card}>
              {item.image ? (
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
          ))}
        </div>
      </div>
    </section>
  );
}
