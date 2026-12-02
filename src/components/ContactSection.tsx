'use client';

import { useState } from 'react';
import { STATIC_CONFIG } from '@/data/staticData';
import { Mail, MapPin, Phone } from 'lucide-react';

export default function ContactSection() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: 'Parceria / Incubação', message: '' });

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Olá ABN! Sou *${formData.name}* (${formData.email}).\n*Assunto:* ${formData.subject}\n\n${formData.message}`;
    window.open(`https://wa.me/${STATIC_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  const handleEmailSubmit = () => {
    const subject = `[ABN Website] ${formData.subject} - ${formData.name || 'Contacto'}`;
    const body = `Nome: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`;
    window.location.href = `mailto:${STATIC_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section
      id="contacto"
      style={{
        padding: '5rem 1.5rem',
        background: 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 100%)',
        color: '#ffffff'
      }}
    >
      <div style={{
        maxWidth: '1150px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '3rem',
        alignItems: 'start'
      }}>
        <div>
          <span style={{
            display: 'inline-block',
            padding: '6px 14px',
            borderRadius: '999px',
            background: 'rgba(255, 107, 0, 0.18)',
            color: '#ff8c3a',
            fontWeight: 800,
            fontSize: '0.75rem',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            marginBottom: '1rem'
          }}>
            Contacto Direto
          </span>
          <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', margin: '0 0 1rem', color: '#ffffff' }}>
            Fale Connosco
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.82)', lineHeight: 1.65, marginBottom: '2rem', fontSize: '0.98rem' }}>
            Quer inscrever a sua startup, tornar-se parceiro institucional, solicitar mentoria ou saber mais sobre a AfroBiz Network? Entre em contacto direto com a nossa equipa.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
              <MapPin size={20} color="#ff8c3a" />
              <span>{STATIC_CONFIG.headquarters} — Sede Internacional</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
              <Mail size={20} color="#ff8c3a" />
              <a href={`mailto:${STATIC_CONFIG.email}`} style={{ color: '#ffffff', textDecoration: 'underline' }}>
                {STATIC_CONFIG.email}
              </a>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
              <Phone size={20} color="#ff8c3a" />
              <a
                href={`https://wa.me/${STATIC_CONFIG.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#ffffff', textDecoration: 'underline' }}
              >
                {STATIC_CONFIG.whatsappDisplay} (WhatsApp)
              </a>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleWhatsAppSubmit}
          style={{
            background: '#ffffff',
            color: '#0f172a',
            borderRadius: '20px',
            padding: '2rem',
            boxShadow: '0 20px 45px rgba(0, 0, 0, 0.25)',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem'
          }}
        >
          <h3 style={{ margin: '0 0 0.25rem', fontSize: '1.3rem' }}>Enviar Mensagem</h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            <label style={{ fontSize: '0.84rem', fontWeight: 700 }}>Nome Completo *</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="O seu nome"
              style={{ padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.92rem' }}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            <label style={{ fontSize: '0.84rem', fontWeight: 700 }}>Email *</label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="seu@email.com"
              style={{ padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.92rem' }}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            <label style={{ fontSize: '0.84rem', fontWeight: 700 }}>Assunto</label>
            <select
              value={formData.subject}
              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              style={{ padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.92rem', background: '#ffffff', color: '#0f172a' }}
            >
              <option value="Parceria / Incubação">Parceria / Incubação</option>
              <option value="Clube de Empreendedores">Clube de Empreendedores</option>
              <option value="Cursos & Academia">Cursos &amp; Academia</option>
              <option value="Mentoria & Especialistas">Mentoria &amp; Especialistas</option>
              <option value="Outro Assunto">Outro Assunto</option>
            </select>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            <label style={{ fontSize: '0.84rem', fontWeight: 700 }}>Mensagem *</label>
            <textarea
              required
              rows={4}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="Como podemos ajudar?"
              style={{ padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.92rem', resize: 'vertical' }}
            />
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginTop: '0.4rem' }}>
            <button type="submit" className="btn-primary" style={{ flex: 1, borderRadius: '10px' }}>
              Enviar via WhatsApp
            </button>
            <button
              type="button"
              onClick={handleEmailSubmit}
              className="btn-outline"
              style={{ flex: 1, borderRadius: '10px' }}
            >
              Enviar por Email
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
