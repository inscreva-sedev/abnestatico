'use client';

import styles from './OurMission.module.css';
import { useSiteContent } from '@/lib/ContentContext';

export default function OurMission() {
  const { content } = useSiteContent();
  const { mission } = content;

  return (
    <section className={styles.section} id="missao">
      <div className={styles.container}>
        <div className={styles.imageBox}>
          <img
            src={mission.image || '/imagens/quem somos.jpg'}
            alt={mission.imageAlt}
            className={styles.image}
          />
        </div>

        <div>
          <p className={styles.eyebrow}>{mission.eyebrow}</p>
          <h2 className={styles.title}>{mission.title}</h2>
          <p className={styles.body}>{mission.body}</p>
          <p className={styles.goalStatement}>{mission.goalStatement}</p>

          <div className={styles.pills}>
            {mission.pills.map((pill, idx) => (
              <span key={`${pill}-${idx}`} className={styles.pill}>
                {pill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
