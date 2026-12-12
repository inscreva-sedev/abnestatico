'use client';

import styles from './InstitutionalVideo.module.css';
import { useSiteContent } from '@/lib/ContentContext';

const DEFAULT_VIDEO_URL = 'https://www.youtube.com/watch?v=cOPi8CoHI3o';

function getEmbedUrl(rawUrl?: string): string | null {
  const url = (rawUrl || DEFAULT_VIDEO_URL).trim();
  if (!url) return null;

  const ytMatch = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{6,})/);
  if (ytMatch?.[1]) {
    return `https://www.youtube.com/embed/${ytMatch[1]}?rel=0`;
  }

  const vimeoMatch = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeoMatch?.[1]) {
    return `https://player.vimeo.com/video/${vimeoMatch[1]}`;
  }

  return null;
}

export default function InstitutionalVideo() {
  const { content } = useSiteContent();
  const { institutionalVideo } = content;
  const embedUrl = getEmbedUrl(institutionalVideo.videoUrl);

  return (
    <section className={styles.section} id="video-institucional">
      <div className={styles.container}>
        <p className={styles.eyebrow}>{institutionalVideo.eyebrow}</p>
        <h2 className={styles.title}>{institutionalVideo.title}</h2>
        <p className={styles.subtitle}>{institutionalVideo.subtitle}</p>

        {embedUrl && (
          <div
            className={styles.deckCard}
            style={{ padding: 0, overflow: 'hidden', background: '#000' }}
          >
            <div style={{ position: 'relative', width: '100%', paddingTop: '56.25%' }}>
              <iframe
                src={embedUrl}
                title={institutionalVideo.title || 'Vídeo Institucional ABN'}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  border: 0,
                }}
              />
            </div>
          </div>
        )}

        <div className={styles.bottomActions}>
          <a href={institutionalVideo.bottomPrimaryHref} className={styles.btnGold}>
            {institutionalVideo.bottomPrimaryLabel}
          </a>
          <a href={institutionalVideo.bottomSecondaryHref} className={styles.btnOutline}>
            {institutionalVideo.bottomSecondaryLabel}
          </a>
        </div>
      </div>
    </section>
  );
}
