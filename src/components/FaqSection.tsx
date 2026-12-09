'use client';

import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { useSiteContent } from '@/lib/ContentContext';
import styles from './FaqSection.module.css';

export default function FaqSection() {
  const { content } = useSiteContent();
  const { faq } = content;
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section id="faq" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>{faq.eyebrow}</span>
          <h2 className={styles.title}>{faq.title}</h2>
        </div>

        <div className={styles.list}>
          {faq.items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={`${item.question}-${idx}`} className={styles.item}>
                <button
                  type="button"
                  className={styles.questionBtn}
                  onClick={() => toggle(idx)}
                  aria-expanded={isOpen}
                >
                  <span className={`${styles.icon} ${isOpen ? styles.iconOpen : ''}`} aria-hidden="true">
                    <ChevronRight size={15} />
                  </span>
                  <span className={styles.questionText}>{item.question}</span>
                </button>
                {isOpen && <div className={styles.answer}>{item.answer}</div>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
