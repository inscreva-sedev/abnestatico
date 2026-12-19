'use client';

import { useEffect, useState } from 'react';
import { ExternalLink, FileText, PlayCircle } from 'lucide-react';
import CopyLinkButton from './CopyLinkButton';
import styles from './EventsSection.module.css';
import { useSiteContent } from '@/lib/ContentContext';
import { getEmbedVideoUrl, isDirectVideoFile } from '@/lib/contentHelpers';
import type { EventCardItem } from '@/types/siteContent';

function resolveMediaType(item: EventCardItem): 'media' | 'video' {
  if (item.mediaType === 'video' || item.mediaType === 'media') {
    return item.mediaType;
  }
  if (item.videoUrl && !item.image && !item.pdfUrl) {
    return 'video';
  }
  return 'media';
}

export default function EventsSection() {
  const { content } = useSiteContent();
  const { events, config } = content;
  const [tab, setTab] = useState<'upcoming' | 'past'>('upcoming');
  const [highlightedId, setHighlightedId] = useState<string | null>(null);
  const items = tab === 'upcoming' ? events.upcoming : events.past;

  const upcomingLabel = events.upcomingLabel || 'Próximos';
  const pastLabel =
    !events.pastLabel || events.pastLabel.trim().toLowerCase() === 'realizados'
      ? 'Passados'
      : events.pastLabel;

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const targetId = new URLSearchParams(window.location.search).get('evento');
    if (!targetId) return;
    const inUpcoming = events.upcoming.some((e) => e.id === targetId);
    const inPast = events.past.some((e) => e.id === targetId);
    if (inUpcoming || inPast) {
      queueMicrotask(() => {
        setTab(inUpcoming ? 'upcoming' : 'past');
        setHighlightedId(targetId);
      });
      setTimeout(() => {
        document.getElementById(`evento-${targetId}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 150);
    }
  }, [events.upcoming, events.past]);

  return (
    <section className={styles.section} id="eventos">
      <div className={styles.container}>
        <div className={styles.header}>
          <div>
            <p className={styles.eyebrow}>{events.eyebrow}</p>
            <h2 className={styles.title}>{events.title}</h2>
          </div>

          <div className={styles.toggleGroup} role="tablist" aria-label="Classificação de eventos">
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'upcoming'}
              className={`${styles.toggleBtn} ${tab === 'upcoming' ? styles.toggleBtnActive : ''}`}
              onClick={() => setTab('upcoming')}
            >
              <span>{upcomingLabel}</span>
              <span className={styles.toggleCount}>{events.upcoming.length}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'past'}
              className={`${styles.toggleBtn} ${tab === 'past' ? styles.toggleBtnActive : ''}`}
              onClick={() => setTab('past')}
            >
              <span>{pastLabel}</span>
              <span className={styles.toggleCount}>{events.past.length}</span>
            </button>
          </div>
        </div>

        {items.length === 0 ? (
          <div className={styles.emptyState}>
            {tab === 'upcoming'
              ? 'Não existem próximos eventos agendados de momento. Consulte o histórico de eventos passados.'
              : 'Ainda não existem eventos passados registados.'}
          </div>
        ) : (
          <div className={styles.grid}>
            {items.map((item) => {
              const mediaType = resolveMediaType(item);
              const embedUrl = mediaType === 'video' ? getEmbedVideoUrl(item.videoUrl) : null;
              const directVideo = mediaType === 'video' && !embedUrl && isDirectVideoFile(item.videoUrl);
              const externalVideoUrl =
                mediaType === 'video' && item.videoUrl && !embedUrl && !directVideo
                  ? item.videoUrl.trim()
                  : null;

              const href = item.whatsappMsg
                ? `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(item.whatsappMsg)}`
                : item.href || '#artigos';
              const isExternal = Boolean(item.whatsappMsg) || href.startsWith('http');

              return (
                <article
                  key={item.id}
                  id={`evento-${item.id}`}
                  className={styles.card}
                  style={
                    highlightedId === item.id
                      ? { outline: '2px solid #dfb048', boxShadow: '0 14px 36px rgba(223, 176, 72, 0.25)' }
                      : undefined
                  }
                >
                  <div className={styles.cardTop}>
                    {mediaType === 'video' && embedUrl && (
                      <div className={styles.videoFrame}>
                        <iframe
                          src={embedUrl}
                          title={item.title}
                          loading="lazy"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      </div>
                    )}

                    {mediaType === 'video' && directVideo && item.videoUrl && (
                      <div className={styles.videoFrame}>
                        <video src={item.videoUrl} controls preload="metadata" />
                      </div>
                    )}

                    {mediaType === 'media' && item.image && (
                      <div className={styles.imageFrame}>
                        <img
                          src={item.image}
                          alt={item.title}
                          className={styles.cardImage}
                          loading="lazy"
                        />
                      </div>
                    )}

                    <div className={styles.metaRow}>
                      <span className={styles.badge}>{item.badge}</span>
                      <span className={tab === 'upcoming' ? styles.statusUpcoming : styles.statusPast}>
                        {tab === 'upcoming' ? 'Próximo' : 'Passado'}
                      </span>
                    </div>
                    <h3 className={styles.cardTitle}>{item.title}</h3>
                    <p className={styles.cardDesc}>{item.description}</p>
                  </div>

                  <div className={styles.cardActions}>
                    {item.ctaLabel && (
                      <a
                        href={href}
                        target={isExternal ? '_blank' : undefined}
                        rel={isExternal ? 'noopener noreferrer' : undefined}
                        className={item.outline ? styles.btnOutline : styles.btnForest}
                      >
                        {item.ctaLabel}
                      </a>
                    )}

                    {mediaType === 'media' && item.pdfUrl && (
                      <a
                        href={item.pdfUrl}
                        target={item.pdfUrl.startsWith('data:') ? undefined : '_blank'}
                        rel={item.pdfUrl.startsWith('data:') ? undefined : 'noopener noreferrer'}
                        download={item.pdfUrl.startsWith('data:') ? `${item.pdfLabel || 'evento'}.pdf` : undefined}
                        className={styles.btnOutline}
                      >
                        <FileText size={14} />
                        <span>{item.pdfLabel || 'Ver PDF'}</span>
                      </a>
                    )}

                    {externalVideoUrl && (
                      <a
                        href={externalVideoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.btnOutline}
                      >
                        <PlayCircle size={14} />
                        <span>{item.videoLabel || 'Ver vídeo'}</span>
                        <ExternalLink size={12} />
                      </a>
                    )}

                    <CopyLinkButton param="evento" id={item.id} hash="eventos" label="Link" />
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
