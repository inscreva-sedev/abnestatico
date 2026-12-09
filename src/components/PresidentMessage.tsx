'use client';

import styles from './PresidentMessage.module.css';
import { useSiteContent } from '@/lib/ContentContext';

export default function PresidentMessage() {
  const { content } = useSiteContent();
  const { president } = content;

  return (
    <section className={styles.section} id="mensagem-presidente">
      <div className={styles.container}>
        <div className={styles.photoBox}>
          <img
            src={president.photo || '/especialistas/Culpa Francisco.jpg'}
            alt={president.photoAlt}
            className={styles.photo}
          />
        </div>

        <div>
          <p className={styles.eyebrow}>{president.eyebrow}</p>
          <h2 className={styles.quote}>{president.quote}</h2>
          <p className={styles.body}>{president.body}</p>

          <div className={styles.actions}>
            <a href={president.primaryBtnHref} className={styles.btnPrimary}>
              {president.primaryBtnLabel}
            </a>
            <a href={president.secondaryBtnHref} className={styles.btnOutline}>
              {president.secondaryBtnLabel}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
