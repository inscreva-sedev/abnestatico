'use client';

import { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import styles from './InstitutionalVideo.module.css';
import { useSiteContent } from '@/lib/ContentContext';

export default function InstitutionalVideo() {
  const { content } = useSiteContent();
  const { institutionalVideo } = content;
  const slides = institutionalVideo.slides;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const safeIndex = slides.length > 0 ? activeIndex % slides.length : 0;

  useEffect(() => {
    if (!isPlaying || slides.length === 0) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isPlaying, slides.length]);

  const current = slides[safeIndex];
  const progressPercent = slides.length > 0 ? ((safeIndex + 1) / slides.length) * 100 : 100;

  return (
    <section className={styles.section} id="video-institucional">
      <div className={styles.container}>
        <p className={styles.eyebrow}>{institutionalVideo.eyebrow}</p>
        <h2 className={styles.title}>{institutionalVideo.title}</h2>
        <p className={styles.subtitle}>{institutionalVideo.subtitle}</p>

        {current && (
          <div className={styles.deckCard}>
            <div className={styles.tabs} role="tablist" aria-label="Capítulos da apresentação ABN">
              {slides.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  className={`${styles.tabBtn} ${idx === safeIndex ? styles.tabBtnActive : ''}`}
                  onClick={() => {
                    setActiveIndex(idx);
                    setIsPlaying(false);
                  }}
                >
                  {slide.tab}
                </button>
              ))}
            </div>

            <p className={styles.slideEyebrow}>{current.eyebrow}</p>
            <h3 className={styles.slideHeading}>{current.heading}</h3>

            <div className={styles.pillarsGrid}>
              {current.pillars.map((pillar, idx) => (
                <div key={`${pillar.title}-${idx}`} className={styles.pillar}>
                  <h4 className={styles.pillarTitle}>{pillar.title}</h4>
                  <p className={styles.pillarDesc}>{pillar.desc}</p>
                </div>
              ))}
            </div>

            <p className={styles.connectsLabel}>{institutionalVideo.connectsLabel}</p>
            <div className={styles.pills}>
              {institutionalVideo.connectsPills.map((item, idx) => (
                <span key={`${item}-${idx}`} className={styles.pill}>
                  {item}
                </span>
              ))}
            </div>

            <div className={styles.playerBar}>
              <div className={styles.playerLeft}>
                <button
                  type="button"
                  className={styles.playBtn}
                  onClick={() => setIsPlaying((p) => !p)}
                  aria-label={isPlaying ? 'Pausar apresentação' : 'Reproduzir apresentação'}
                >
                  {isPlaying ? <Pause size={15} /> : <Play size={15} />}
                </button>
                <span className={styles.playerTime}>{current.time}</span>
                <span className={styles.playerCaption}>{current.caption}</span>
              </div>

              <div className={styles.progressTrack}>
                <div className={styles.progressFill} style={{ width: `${progressPercent}%` }} />
              </div>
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
