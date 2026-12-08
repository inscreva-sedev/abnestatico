import { STATIC_CONFIG } from '@/data/staticData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{
      background: '#ffffff',
      color: '#0f172a',
      padding: '1.5rem 1.5rem 1rem',
      fontSize: '0.78rem',
      borderTop: '1px solid #e2e8f0'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
        gap: '1.25rem'
      }}>
        <div>
          <h3 style={{ color: '#0f172a', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.4rem', fontFamily: 'Outfit, sans-serif' }}>
            ABN – AfroBiz Network
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem', color: '#475569' }}>
            <p style={{ margin: 0 }}><strong>{STATIC_CONFIG.entityName}</strong></p>
            <p style={{ margin: 0 }}>NUIT: {STATIC_CONFIG.nuit}</p>
            <p style={{ margin: 0 }}>{STATIC_CONFIG.headquarters}</p>
          </div>
        </div>

        <div>
          <h3 style={{ color: '#0f172a', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.4rem', fontFamily: 'Outfit, sans-serif' }}>
            Contactos
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
            <a href={`mailto:${STATIC_CONFIG.email}`} style={{ color: '#0f172a', textDecoration: 'none' }}>
              {STATIC_CONFIG.email}
            </a>
            <a href={`tel:+${STATIC_CONFIG.whatsappNumber}`} style={{ color: '#0f172a', textDecoration: 'none' }}>
              {STATIC_CONFIG.whatsappDisplay}
            </a>
          </div>
        </div>

        <div>
          <h3 style={{ color: '#0f172a', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.4rem', fontFamily: 'Outfit, sans-serif' }}>
            Representações
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem', color: '#475569' }}>
            <a href="#representacoes">Moçambique (Sede)</a>
            <a href="#representacoes">Angola</a>
            <a href="#representacoes">Guiné-Bissau</a>
            <a href="#representacoes">São Tomé e Príncipe</a>
            <a href="#representacoes">Cabo Verde</a>
          </div>
        </div>

        <div>
          <h3 style={{ color: '#0f172a', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.4rem', fontFamily: 'Outfit, sans-serif' }}>
            Navegação Rápida
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem', color: '#475569' }}>
            <a href="#missao">Quem Somos</a>
            <a href="#marketplace">Serviços</a>
            <a href="#especialistas">Especialistas</a>
            <a href="#participantes">Vozes dos Participantes</a>
            <a href="#mulheres-empreendem">Mulheres que Empreendem</a>
            <a href="#contacto">Contacto</a>
          </div>
        </div>
      </div>

      <div style={{
        maxWidth: '1200px',
        margin: '1.25rem auto 0',
        paddingTop: '0.85rem',
        borderTop: '1px solid #e2e8f0',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.35rem',
        alignItems: 'center',
        textAlign: 'center'
      }}>
        <p style={{ margin: 0, color: '#64748b', fontSize: '0.75rem' }}>
          Copyright © ABN {currentYear} · Versão Institucional Estática
        </p>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: '#64748b', fontSize: '0.75rem' }}>
          <span>Powered By</span>
          <a
            href="https://www.wehosthere.com/"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: '#0f172a', textDecoration: 'none', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.3rem' }}
          >
            <img src="/wehosthere.png" alt="Wehosthere" style={{ height: '22px', width: 'auto', objectFit: 'contain' }} />
            <span>Wehosthere</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
