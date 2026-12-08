'use client';

import { MessageCircle } from 'lucide-react';
import { STATIC_CONFIG } from '@/data/staticData';
import styles from './SocialBand.module.css';

export default function SocialBand() {
  const socials = [
    {
      name: 'Facebook',
      handle: 'Afrobiz Network',
      href: 'https://www.facebook.com',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      ),
    },
    {
      name: 'Instagram',
      handle: '@abnafrobiznetwork',
      href: 'https://www.instagram.com',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      ),
    },
    {
      name: 'LinkedIn',
      handle: 'ABN Afrobiz Network',
      href: 'https://www.linkedin.com',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect width="4" height="12" x="2" y="9" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      ),
    },
    {
      name: 'YouTube',
      handle: 'Afrobiz Network',
      href: 'https://www.youtube.com',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
          <path d="m10 15 5-3-5-3v6Z" />
        </svg>
      ),
    },
    {
      name: 'WhatsApp',
      handle: STATIC_CONFIG.whatsappDisplay,
      href: `https://wa.me/${STATIC_CONFIG.whatsappNumber}`,
      icon: <MessageCircle size={20} strokeWidth={2} />,
    },
  ];

  return (
    <section id="redes-sociais" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>REDES SOCIAIS</span>
          <h2 className={styles.title}>Siga a ABN e saiba primeiro dos próximos eventos</h2>
        </div>

        <div className={styles.grid}>
          {socials.map((item) => (
            <a
              key={item.name}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.card}
            >
              <span className={styles.iconBox}>{item.icon}</span>
              <div className={styles.meta}>
                <span className={styles.name}>{item.name}</span>
                <span className={styles.handle}>{item.handle}</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
