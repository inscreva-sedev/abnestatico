'use client';

import { useLanguage } from '@/lib/LanguageContext';
import { STATIC_REPRESENTATIONS } from '@/data/staticData';

export default function Representations() {
  const { language } = useLanguage();

  return (
    <section
      id="representacoes"
      style={{
        padding: '5rem 1.5rem',
        background: '#f8fafc',
        borderTop: '1px solid #e2e8f0',
        borderBottom: '1px solid #e2e8f0'
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <span style={{
            display: 'inline-block',
            padding: '6px 14px',
            borderRadius: '999px',
            background: 'rgba(42, 79, 166, 0.1)',
            color: '#2a4fa6',
            fontWeight: 800,
            fontSize: '0.76rem',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            marginBottom: '0.8rem'
          }}>
            {language === 'pt' ? 'Presença em 5 Países' : 'Presence in 5 Countries'}
          </span>
          <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', color: '#0f172a', margin: '0 0 0.7rem' }}>
            {language === 'pt' ? 'Representações Nacionais ABN' : 'ABN National Representations'}
          </h2>
          <p style={{ color: '#475569', maxWidth: '680px', margin: '0 auto', lineHeight: 1.6 }}>
            {language === 'pt'
              ? 'Conectamos mercados locais a oportunidades globais com delegações ativas em cinco países africanos.'
              : 'Connecting local markets to global opportunities with active delegations across five African countries.'}
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '1.25rem'
        }}>
          {STATIC_REPRESENTATIONS.map((rep) => (
            <div
              key={rep.flagCode}
              style={{
                background: '#ffffff',
                border: '1px solid #e2e8f0',
                borderRadius: '16px',
                padding: '1.5rem',
                boxShadow: '0 6px 20px rgba(15, 23, 42, 0.04)',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.6rem'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <span className={`fi fi-${rep.flagCode}`} style={{ fontSize: '1.6rem', borderRadius: '4px' }} />
                <div>
                  <h3 style={{ margin: 0, fontSize: '1.05rem', color: '#0f172a' }}>{rep.country}</h3>
                  <span style={{ fontSize: '0.78rem', color: '#ff6b00', fontWeight: 700 }}>{rep.city}</span>
                </div>
              </div>
              <p style={{ margin: '0.3rem 0 0', fontSize: '0.82rem', fontWeight: 700, color: '#2a4fa6' }}>{rep.role}</p>
              <p style={{ margin: 0, fontSize: '0.86rem', color: '#475569', lineHeight: 1.55, flex: 1 }}>{rep.focus}</p>
              <a
                href={`mailto:${rep.email}`}
                style={{ marginTop: '0.5rem', fontSize: '0.8rem', fontWeight: 700, color: '#0f172a', textDecoration: 'underline' }}
              >
                {rep.email}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
