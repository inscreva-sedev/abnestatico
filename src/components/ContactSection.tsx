'use client';

import { useState } from 'react';
import { STATIC_CONFIG } from '@/data/staticData';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    subject: 'Inscrição num curso ou evento',
    message: '',
  });

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Olá ABN! Sou *${formData.name}*.\n*Assunto:* ${formData.subject}\n\n${formData.message}`;
    window.open(
      `https://wa.me/${STATIC_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const handleEmailSubmit = () => {
    const subject = `[ABN Website] ${formData.subject} - ${formData.name || 'Contacto'}`;
    const body = `Nome: ${formData.name}\n\n${formData.message}`;
    window.location.href = `mailto:${STATIC_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section
      id="contacto"
      style={{
        padding: '5.5rem 2rem',
        background: '#dfb048',
        color: '#173321',
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
          gap: '3.5rem',
          alignItems: 'center',
        }}
      >
        <div>
          <span
            style={{
              display: 'inline-block',
              fontWeight: 800,
              fontSize: '0.74rem',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: '#173321',
              marginBottom: '0.65rem',
            }}
          >
            FALE CONNOSCO
          </span>
          <h2
            style={{
              fontFamily: 'var(--font-serif), Georgia, serif',
              fontSize: 'clamp(2rem, 3.6vw, 2.85rem)',
              fontWeight: 700,
              lineHeight: 1.1,
              margin: '0 0 1.15rem',
              color: '#173321',
            }}
          >
            Vamos fazer o seu negócio crescer.
          </h2>
          <p
            style={{
              color: 'rgba(23, 51, 33, 0.88)',
              lineHeight: 1.65,
              margin: '0 0 1.25rem',
              fontSize: '1rem',
              maxWidth: '460px',
            }}
          >
            Sede internacional em Maputo, no edifício das bombas da Galp, na Mahotas.
          </p>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '0.4rem',
              fontSize: '0.96rem',
              fontWeight: 600,
              color: '#173321',
            }}
          >
            <a
              href={`https://wa.me/${STATIC_CONFIG.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: '#173321', textDecoration: 'none' }}
            >
              WhatsApp {STATIC_CONFIG.whatsappDisplay}
            </a>
            <a
              href={`mailto:${STATIC_CONFIG.email}`}
              style={{ color: '#173321', textDecoration: 'none' }}
            >
              {STATIC_CONFIG.email}
            </a>
          </div>
        </div>

        <form
          onSubmit={handleWhatsAppSubmit}
          style={{
            background: '#ffffff',
            color: '#173321',
            borderRadius: '18px',
            padding: '2.25rem',
            boxShadow: '0 18px 40px rgba(23, 51, 33, 0.14)',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.1rem',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <label htmlFor="contact-name" style={{ fontSize: '0.84rem', fontWeight: 700, color: '#173321' }}>
              Nome completo
            </label>
            <input
              id="contact-name"
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder=""
              style={{
                padding: '11px 14px',
                borderRadius: '10px',
                border: '1px solid #d5d9d1',
                fontSize: '0.94rem',
                color: '#173321',
                outline: 'none',
              }}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <label htmlFor="contact-subject" style={{ fontSize: '0.84rem', fontWeight: 700, color: '#173321' }}>
              Assunto
            </label>
            <select
              id="contact-subject"
              value={formData.subject}
              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              style={{
                padding: '11px 14px',
                borderRadius: '10px',
                border: '1px solid #d5d9d1',
                fontSize: '0.94rem',
                background: '#ffffff',
                color: '#173321',
                outline: 'none',
              }}
            >
              <option value="Inscrição num curso ou evento">Inscrição num curso ou evento</option>
              <option value="Mentoria / Consultoria">Mentoria / Consultoria</option>
              <option value="Parceria / Patrocínio">Parceria / Patrocínio</option>
              <option value="Expansão para Novos Mercados">Expansão para Novos Mercados</option>
              <option value="Outro Assunto">Outro Assunto</option>
            </select>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <label htmlFor="contact-msg" style={{ fontSize: '0.84rem', fontWeight: 700, color: '#173321' }}>
              Mensagem
            </label>
            <textarea
              id="contact-msg"
              required
              rows={4}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder=""
              style={{
                padding: '11px 14px',
                borderRadius: '10px',
                border: '1px solid #d5d9d1',
                fontSize: '0.94rem',
                resize: 'vertical',
                color: '#173321',
                outline: 'none',
              }}
            />
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginTop: '0.25rem' }}>
            <button
              type="submit"
              style={{
                padding: '12px 20px',
                borderRadius: '10px',
                border: 'none',
                background: '#173321',
                color: '#ffffff',
                fontWeight: 700,
                fontSize: '0.9rem',
                cursor: 'pointer',
              }}
            >
              Enviar por WhatsApp
            </button>
            <button
              type="button"
              onClick={handleEmailSubmit}
              style={{
                padding: '12px 20px',
                borderRadius: '10px',
                border: '1.5px solid #173321',
                background: '#ffffff',
                color: '#173321',
                fontWeight: 700,
                fontSize: '0.9rem',
                cursor: 'pointer',
              }}
            >
              Enviar por Email
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
