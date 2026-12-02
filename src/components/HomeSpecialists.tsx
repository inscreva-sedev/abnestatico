'use client';

import { useState } from 'react';
import styles from './HomeSpecialists.module.css';
import { useLanguage } from '@/lib/LanguageContext';
import { motion } from 'framer-motion';
import { STATIC_SPECIALISTS, STATIC_CONFIG, StaticSpecialist } from '@/data/staticData';

const CATEGORIES = ['Todos', 'Tecnologia', 'Finanças', 'Inclusão & Impacto', 'Desenvolvimento', 'MEAL & Análise'];

export default function HomeSpecialists() {
  const { language } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [selectedSpecialist, setSelectedSpecialist] = useState<StaticSpecialist | null>(null);

  const filtered = activeCategory === 'Todos'
    ? STATIC_SPECIALISTS
    : STATIC_SPECIALISTS.filter(s => s.category === activeCategory);

  return (
    <section className={styles.section} id="especialistas">
      <motion.div
        className={styles.container}
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <div className={styles.header}>
          <div className={styles.headerText}>
            <div className={styles.sectionLabel}>
              {language === 'pt' ? 'REDE DE ESPECIALISTAS & MENTORES' : 'EXPERT & MENTOR NETWORK'}
            </div>
            <h2>
              {language === 'pt' ? 'Aconselhamento e Mentoria de Alto Nível' : 'High-Level Advisory & Mentorship'}
            </h2>
            <p>
              {language === 'pt'
                ? 'Conecte-se com especialistas e mentores de topo em tecnologia, finanças, desenvolvimento e estratégia para acelerar o seu crescimento.'
                : 'Connect with top experts and mentors in tech, finance, development, and strategy to accelerate your growth.'}
            </p>
          </div>

          <a href="#contacto" className={styles.joinBtn}>
            {language === 'pt' ? 'Tornar-se Especialista Parceiro' : 'Become Partner Specialist'}
          </a>
        </div>

        <div className={styles.filterBar}>
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              className={`${styles.filterChip} ${activeCategory === cat ? styles.activeChip : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className={styles.grid}>
          {filtered.map(item => (
            <div key={item.id} className={styles.card}>
              <div className={styles.cardTop}>
                <button
                  type="button"
                  onClick={() => setSelectedSpecialist(item)}
                  className={styles.avatarWrapper}
                  style={{ border: 'none', padding: 0, cursor: 'pointer', background: 'transparent' }}
                  title={`Ver Perfil de ${item.name}`}
                >
                  <img
                    src={item.image || '/abn-logo.png'}
                    alt={item.name}
                    className={styles.avatarImg}
                    style={{ objectFit: 'cover' }}
                  />
                </button>
                <div className={styles.headerInfo}>
                  <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center', flexWrap: 'wrap', marginBottom: '0.4rem' }}>
                    <span className={styles.categoryBadge}>{item.category}</span>
                    <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#475569', background: '#f1f5f9', padding: '0.2rem 0.5rem', borderRadius: '6px', border: '1px solid #e2e8f0' }}>
                      {item.country}
                    </span>
                  </div>
                  <h3 className={styles.name}>{item.name}</h3>
                  <p className={styles.role}>{item.role}</p>
                </div>
              </div>

              <div className={styles.expertiseWrapper}>
                <div className={styles.expertiseLabel}>
                  {language === 'pt' ? 'Áreas de Atuação' : 'Core Expertise'}
                </div>
                <div className={styles.chips}>
                  {item.expertise.slice(0, 4).map((exp, i) => (
                    <span key={i} className={styles.chip}>{exp}</span>
                  ))}
                </div>
              </div>

              <div className={styles.cardActions}>
                <div className={styles.actionRow}>
                  <button
                    type="button"
                    onClick={() => setSelectedSpecialist(item)}
                    className={styles.profileBtn}
                    style={{ cursor: 'pointer' }}
                  >
                    Ver Perfil
                  </button>
                  <a
                    href={`https://wa.me/${STATIC_CONFIG.whatsappNumber}?text=${encodeURIComponent(`Olá ABN! Gostaria de solicitar mentoria com *${item.name}*.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.contactBtn}
                  >
                    {language === 'pt' ? 'Mentoria' : 'Mentorship'}
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.banner}>
          <div className={styles.bannerContent}>
            <div className={styles.bannerBadge}>
              {language === 'pt' ? 'PARCEIROS & CONSULTORES' : 'PARTNERS & CONSULTANTS'}
            </div>
            <h3>
              {language === 'pt' ? 'É um especialista numa área estratégica?' : 'Are you an expert in a strategic field?'}
            </h3>
            <p>
              {language === 'pt'
                ? 'Junte-se à Rede Oficial de Especialistas da ABN para oferecer mentoria, consultoria e soluções a startups e PMEs em África.'
                : 'Join the Official ABN Expert Network to offer mentorship, consulting, and solutions to startups and SMEs in Africa.'}
            </p>
          </div>
          <a href="#contacto" className={styles.bannerBtn}>
            {language === 'pt' ? 'Inscrever-me como Especialista' : 'Apply as Specialist'}
          </a>
        </div>
      </motion.div>

      {selectedSpecialist && (
        <div
          onClick={() => setSelectedSpecialist(null)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(15, 23, 42, 0.72)',
            backdropFilter: 'blur(4px)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.5rem'
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: '#ffffff',
              borderRadius: '20px',
              maxWidth: '500px',
              width: '100%',
              padding: '2rem',
              boxShadow: '0 25px 50px rgba(0,0,0,0.25)',
              position: 'relative'
            }}
          >
            <button
              onClick={() => setSelectedSpecialist(null)}
              style={{
                position: 'absolute',
                top: '14px',
                right: '14px',
                background: '#f1f5f9',
                border: 'none',
                borderRadius: '50%',
                width: '32px',
                height: '32px',
                fontWeight: 800,
                cursor: 'pointer'
              }}
            >
              ✕
            </button>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
              <img
                src={selectedSpecialist.image}
                alt={selectedSpecialist.name}
                style={{ width: '72px', height: '72px', borderRadius: '50%', objectFit: 'cover', border: '2px solid #ff6b00' }}
              />
              <div>
                <h3 style={{ margin: 0, fontSize: '1.25rem', color: '#0f172a' }}>{selectedSpecialist.name}</h3>
                <p style={{ margin: '0.25rem 0 0', fontSize: '0.88rem', color: '#ff6b00', fontWeight: 700 }}>{selectedSpecialist.role}</p>
              </div>
            </div>
            <p style={{ color: '#475569', lineHeight: 1.6, fontSize: '0.93rem', marginBottom: '1.2rem' }}>{selectedSpecialist.bio}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.5rem' }}>
              {selectedSpecialist.expertise.map((exp, i) => (
                <span key={i} className={styles.chip}>{exp}</span>
              ))}
            </div>
            <a
              href={`https://wa.me/${STATIC_CONFIG.whatsappNumber}?text=${encodeURIComponent(`Olá ABN! Gostaria de agendar uma mentoria com *${selectedSpecialist.name}*.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              style={{ width: '100%', borderRadius: '10px' }}
            >
              Solicitar Mentoria via WhatsApp
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
