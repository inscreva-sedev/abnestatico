import Image from 'next/image';
import { STATIC_CONFIG } from '@/data/staticData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      style={{
        background: '#0f172a',
        color: '#e2e8f0',
        padding: '3rem 1.5rem 1.5rem',
        fontSize: '0.84rem',
        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
          gap: '2rem',
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.75rem' }}>
            <Image src="/abn-logo.png" alt="ABN Logo" width={36} height={36} style={{ objectFit: 'contain' }} />
            <h3 style={{ color: '#ffffff', fontSize: '0.98rem', fontWeight: 700, margin: 0, fontFamily: 'Outfit, sans-serif' }}>
              ABN – AfroBiz Network
            </h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', color: '#94a3b8', lineHeight: 1.5 }}>
            <p style={{ margin: 0, color: '#cbd5e1', fontWeight: 600 }}>{STATIC_CONFIG.entityName}</p>
            <p style={{ margin: 0 }}>NUIT: {STATIC_CONFIG.nuit}</p>
            <p style={{ margin: 0 }}>{STATIC_CONFIG.headquarters}</p>
          </div>
        </div>

        <div>
          <h3 style={{ color: '#ffffff', fontSize: '0.9rem', fontWeight: 700, marginBottom: '0.75rem', fontFamily: 'Outfit, sans-serif' }}>
            Contactos
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
            <a href={`mailto:${STATIC_CONFIG.email}`} style={{ color: '#cbd5e1', textDecoration: 'none' }}>
              {STATIC_CONFIG.email}
            </a>
            <a href={`tel:+${STATIC_CONFIG.whatsappNumber}`} style={{ color: '#cbd5e1', textDecoration: 'none' }}>
              {STATIC_CONFIG.whatsappDisplay}
            </a>
          </div>
        </div>

        <div>
          <h3 style={{ color: '#ffffff', fontSize: '0.9rem', fontWeight: 700, marginBottom: '0.75rem', fontFamily: 'Outfit, sans-serif' }}>
            Representações
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', color: '#94a3b8' }}>
            <a href="#representacoes">Moçambique (Sede)</a>
            <a href="#representacoes">Angola</a>
            <a href="#representacoes">Guiné-Bissau</a>
            <a href="#representacoes">São Tomé e Príncipe</a>
            <a href="#representacoes">Cabo Verde</a>
          </div>
        </div>

        <div>
          <h3 style={{ color: '#ffffff', fontSize: '0.9rem', fontWeight: 700, marginBottom: '0.75rem', fontFamily: 'Outfit, sans-serif' }}>
            Navegação Rápida
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', color: '#94a3b8' }}>
            <a href="#missao">Quem Somos</a>
            <a href="#marketplace">Serviços</a>
            <a href="#especialistas">Especialistas</a>
            <a href="#participantes">Vozes dos Participantes</a>
            <a href="#mulheres-empreendem">Mulheres que Empreendem</a>
            <a href="#artigos">Notícias</a>
            <a href="#contacto">Contacto</a>
          </div>
        </div>
      </div>

      <div
        style={{
          maxWidth: '1200px',
          margin: '2.25rem auto 0',
          paddingTop: '1.15rem',
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '0.75rem',
        }}
      >
        <p style={{ margin: 0, color: '#94a3b8', fontSize: '0.78rem' }}>
          Copyright © ABN {currentYear} · AfroBiz Network
        </p>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: '#94a3b8', fontSize: '0.78rem' }}>
          <span>Powered By</span>
          <a
            href="https://www.wehosthere.com/"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: '#ffffff', textDecoration: 'none', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.35rem' }}
          >
            <Image src="/wehosthere.png" alt="Wehosthere" width={22} height={22} style={{ width: 'auto', height: '22px', objectFit: 'contain' }} />
            <span>Wehosthere</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
