'use client';

import { useEffect, useState } from 'react';
import styles from './HomeTeam.module.css';
import { STATIC_TEAM } from '@/data/staticData';

function getRoleMeta(role: string): { color: string; bg: string } {
  const r = role.toLowerCase();
  if (r.includes('director') || r.includes('directora') || r.includes('presidente'))
    return { color: '#c2410c', bg: 'rgba(194,65,12,0.08)' };
  if (r.includes('tech') || r.includes('tecnologia') || r.includes('inovação'))
    return { color: '#1d4ed8', bg: 'rgba(29,78,216,0.08)' };
  if (r.includes('adjunto') || r.includes('adjunta') || r.includes('rh'))
    return { color: '#15803d', bg: 'rgba(21,128,61,0.08)' };
  if (r.includes('financ') || r.includes('administra'))
    return { color: '#7c3aed', bg: 'rgba(124,58,237,0.08)' };
  if (r.includes('invest') || r.includes('parceria'))
    return { color: '#be185d', bg: 'rgba(190,24,93,0.08)' };
  if (r.includes('meal') || r.includes('monitoria'))
    return { color: '#0e7490', bg: 'rgba(14,116,144,0.08)' };
  return { color: '#ff6b00', bg: 'rgba(255,107,0,0.08)' };
}

export default function HomeTeam() {
  const [startIndex, setStartIndex] = useState(0);
  const [cardsPerPage, setCardsPerPage] = useState(4);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 480) setCardsPerPage(1);
      else if (window.innerWidth < 768) setCardsPerPage(2);
      else if (window.innerWidth < 1100) setCardsPerPage(3);
      else setCardsPerPage(4);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (STATIC_TEAM.length <= 1 || isPaused) return;
    const timer = setInterval(() => {
      setStartIndex(prev => (prev + 1) % STATIC_TEAM.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const handlePrev = () => setStartIndex(prev => (prev - 1 + STATIC_TEAM.length) % STATIC_TEAM.length);
  const handleNext = () => setStartIndex(prev => (prev + 1) % STATIC_TEAM.length);

  const count = Math.min(cardsPerPage, STATIC_TEAM.length);
  const displayMembers = Array.from({ length: count }, (_, i) => STATIC_TEAM[(startIndex + i) % STATIC_TEAM.length]);

  return (
    <section className={styles.section} id="equipa">
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <div className={styles.sectionLabel}>A Nossa Equipa</div>
            <h2>As pessoas por trás da ABN</h2>
            <p>Uma equipa multidisciplinar unida pelo propósito de transformar o ecossistema empresarial em África.</p>
          </div>

          <div className={styles.headerActions}>
            {STATIC_TEAM.length > cardsPerPage && (
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button className={styles.navBtn} onClick={handlePrev} aria-label="Anterior" title="Anterior">←</button>
                <button className={styles.navBtn} onClick={handleNext} aria-label="Próximo" title="Próximo">→</button>
              </div>
            )}
          </div>
        </div>

        <div
          className={styles.carouselContainer}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className={styles.grid}>
            {displayMembers.map((member, idx) => {
              const { color, bg } = getRoleMeta(member.role);
              return (
                <div key={`${member.id}-${idx}`} className={styles.card}>
                  <div className={styles.imageWrapper}>
                    <img src={member.image} alt={member.name} className={styles.image} style={{ objectFit: 'cover' }} />
                    <div className={styles.imageGradient} />
                  </div>

                  <div className={styles.cardContent}>
                    <span className={styles.roleBadge} style={{ color, background: bg, borderColor: `${color}33` }}>
                      {member.role}
                    </span>
                    <h3 className={styles.name}>{member.name}</h3>
                    <p className={styles.dept}>{member.department}</p>
                    <div className={styles.divider} />
                    <div className={styles.tags}>
                      {member.expertise.slice(0, 3).map((e, i) => (
                        <span key={i} className={styles.tag}>{e}</span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {STATIC_TEAM.length > cardsPerPage && (
            <div className={styles.dotsContainer}>
              {STATIC_TEAM.map((_, dotIdx) => (
                <button
                  key={dotIdx}
                  className={`${styles.dot} ${startIndex === dotIdx ? styles.dotActive : ''}`}
                  onClick={() => setStartIndex(dotIdx)}
                  aria-label={`Membro ${dotIdx + 1}`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
