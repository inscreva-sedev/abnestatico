import Image from 'next/image';
import { STATIC_CONFIG } from '@/data/staticData';

export default function Footer() {
  return (
    <footer
      style={{
        background: '#173321',
        color: 'rgba(255, 255, 255, 0.85)',
        padding: '3rem 2rem 2.25rem',
        fontSize: '0.84rem',
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '1.5rem',
          paddingBottom: '2rem',
          borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <Image src="/abn-logo.png" alt="ABN Logo" width={42} height={42} style={{ objectFit: 'contain' }} />
          <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
            <span style={{ color: '#ffffff', fontSize: '1.15rem', fontWeight: 800, letterSpacing: '0.02em' }}>
              ABN
            </span>
            <span style={{ color: 'rgba(255,255,255,0.68)', fontSize: '0.62rem', fontWeight: 700, letterSpacing: '0.08em' }}>
              AFROBIZ NETWORK
            </span>
          </div>
        </div>

        <nav
          aria-label="Links Sociais"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: '1.5rem',
          }}
        >
          <a
            href="https://www.facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: 'rgba(255,255,255,0.86)', textDecoration: 'underline', textUnderlineOffset: '3px' }}
          >
            Facebook
          </a>
          <a
            href="https://www.instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: 'rgba(255,255,255,0.86)', textDecoration: 'underline', textUnderlineOffset: '3px' }}
          >
            Instagram
          </a>
          <a
            href="https://www.linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: 'rgba(255,255,255,0.86)', textDecoration: 'underline', textUnderlineOffset: '3px' }}
          >
            LinkedIn
          </a>
          <a
            href="https://www.youtube.com"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: 'rgba(255,255,255,0.86)', textDecoration: 'underline', textUnderlineOffset: '3px' }}
          >
            YouTube
          </a>
          <a
            href={`https://wa.me/${STATIC_CONFIG.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: 'rgba(255,255,255,0.86)', textDecoration: 'underline', textUnderlineOffset: '3px' }}
          >
            WhatsApp
          </a>
        </nav>
      </div>

      <div
        style={{
          maxWidth: '1200px',
          margin: '1.35rem auto 0',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '0.75rem',
          color: 'rgba(255, 255, 255, 0.72)',
          fontSize: '0.82rem',
        }}
      >
        <span>
          {STATIC_CONFIG.entityName} - NUEL {STATIC_CONFIG.nuel} - NUIT {STATIC_CONFIG.nuit}
        </span>
        <span>
          © 2026 ABN AfroBiz Network - {STATIC_CONFIG.headquarters}
        </span>
      </div>
    </footer>
  );
}
