'use client';

import { useState } from 'react';
import styles from './HomeSpecialists.module.css';
import { useLanguage } from '@/lib/LanguageContext';
import { motion } from 'framer-motion';
import { STATIC_SPECIALISTS, STATIC_CONFIG, StaticSpecialist } from '@/data/staticData';

export default function HomeSpecialists() {
  const { language } = useLanguage();
  const [selectedSpecialist, setSelectedSpecialist] = useState<StaticSpecialist | null>(null);

  return (
    <section className={styles.section} id="especialistas">
      <motion.div
        className={styles.container}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.65, ease: 'easeOut' }}
      >
        <div className={styles.header}>
          <div className={styles.headerText}>
            <span className={styles.eyebrow}>
              {language === 'pt' ? 'ESPECIALISTAS E MENTORES' : 'EXPERTS & MENTORS'}
            </span>
            <h2 className={styles.title}>
              {language === 'pt'
                ? 'Especialistas ao serviço do seu negócio'
                : 'Specialists at the service of your business'}
            </h2>
            <p className={styles.subtitle}>
              {language === 'pt'
                ? 'Um especialista dedicado, uma equipa por projecto ou uma sessão pontual de mentoria.'
                : 'A dedicated specialist, a project team, or a targeted mentoring session.'}
            </p>
          </div>
        </div>

        <div className={styles.grid}>
          {STATIC_SPECIALISTS.map((item) => (
            <div key={item.id} className={styles.card}>
              <button
                type="button"
                onClick={() => setSelectedSpecialist(item)}
                className={styles.avatarWrapper}
                title={`Ver perfil de ${item.name}`}
              >
                <img
                  src={item.image || '/abn-logo.png'}
                  alt={item.name}
                  className={styles.avatarImg}
                />
              </button>

              <div className={styles.cardBody}>
                <h3 className={styles.name}>{item.name}</h3>
                <p className={styles.role}>{item.department}</p>

                <div className={styles.actionsRow}>
                  <a
                    href={`https://wa.me/${STATIC_CONFIG.whatsappNumber}?text=${encodeURIComponent(
                      `Olá ABN! Gostaria de pedir mentoria com *${item.name}* (${item.department}).`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.mentoriaLink}
                  >
                    {language === 'pt' ? 'Pedir mentoria' : 'Request mentoring'}
                  </a>
                  <button
                    type="button"
                    onClick={() => setSelectedSpecialist(item)}
                    className={styles.profileLink}
                  >
                    {language === 'pt' ? 'Ver perfil' : 'View profile'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {selectedSpecialist && (
        <div className={styles.modalOverlay} onClick={() => setSelectedSpecialist(null)}>
          <div className={styles.modalCard} onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className={styles.closeBtn}
              onClick={() => setSelectedSpecialist(null)}
              aria-label="Fechar"
            >
              ✕
            </button>
            <div className={styles.modalHead}>
              <img
                src={selectedSpecialist.image}
                alt={selectedSpecialist.name}
                className={styles.modalAvatar}
              />
              <div>
                <h3 className={styles.modalName}>{selectedSpecialist.name}</h3>
                <p className={styles.modalRole}>{selectedSpecialist.role}</p>
              </div>
            </div>
            <p className={styles.modalBio}>{selectedSpecialist.bio}</p>
            <div className={styles.chips}>
              {selectedSpecialist.expertise.map((exp) => (
                <span key={exp} className={styles.chip}>
                  {exp}
                </span>
              ))}
            </div>
            <a
              href={`https://wa.me/${STATIC_CONFIG.whatsappNumber}?text=${encodeURIComponent(
                `Olá ABN! Gostaria de agendar uma mentoria com *${selectedSpecialist.name}*.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.modalCta}
            >
              Solicitar Mentoria via WhatsApp
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
