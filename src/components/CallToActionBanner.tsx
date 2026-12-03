'use client';

import { useLanguage } from '@/lib/LanguageContext';
import { useTypewriter } from '@/lib/useTypewriter';
import styles from './CallToActionBanner.module.css';
import { motion } from 'framer-motion';

const TITLES_PT = [
  'Tens uma Ideia ou Startup? Transforma o teu Negócio!',
  'Acelera o teu Projeto com Mentores Especializados!',
  'Conecta-te a Investidores e Parceiros Estratégicos!',
];

const TITLES_EN = [
  'Have an Idea or Startup? Scale Your Business Today!',
  'Accelerate Your Project with Expert Mentors!',
  'Connect to Investors and Strategic Partners!',
];

export default function CallToActionBanner() {
  const { language } = useLanguage();
  const phrases = language === 'pt' ? TITLES_PT : TITLES_EN;
  const { text: typedTitle, cursorOn } = useTypewriter(phrases, {
    typeSpeed: 45,
    deleteSpeed: 22,
    pauseMs: 2500,
    blinkMs: 520,
  });

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <motion.div
          className={styles.card}
          initial={{ opacity: 0, y: 30, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <div className={styles.glowOrange} />
          <div className={styles.glowBlue} />

          <div className={styles.content}>
            <span className={styles.badge}>
              {language === 'pt' ? 'CANDIDATURAS ABERTAS' : 'APPLICATIONS OPEN'}
            </span>

            <h2 className={styles.title}>
              {typedTitle}
              <span style={{
                display: 'inline-block',
                width: '3px',
                height: '0.85em',
                backgroundColor: '#ff6b00',
                marginLeft: '4px',
                verticalAlign: 'middle',
                borderRadius: '1px',
                opacity: cursorOn ? 1 : 0,
                transition: 'opacity 0.1s',
              }} />
            </h2>

            <p className={styles.description}>
              {language === 'pt'
                ? 'Inscreve-te no programa ABN Startup 180. Recebe mentoria personalizada de especialistas, apoio ao plano de negócios, capacitação digital e acesso a redes de financiamento.'
                : 'Enroll in the ABN Startup 180 program. Receive personalized expert mentoring, business plan support, digital skills, and access to funding networks.'}
            </p>

            <div className={styles.highlights}>
              <div className={styles.highlightItem}>
                <span className={styles.highlightIcon}>✓</span>
                <span>{language === 'pt' ? 'Incubação & Aceleração' : 'Incubation & Acceleration'}</span>
              </div>
              <div className={styles.highlightItem}>
                <span className={styles.highlightIcon}>✓</span>
                <span>{language === 'pt' ? 'Mentoria com Especialistas' : 'Expert Mentorship'}</span>
              </div>
              <div className={styles.highlightItem}>
                <span className={styles.highlightIcon}>✓</span>
                <span>{language === 'pt' ? 'Acesso a Oportunidades & Capital' : 'Access to Funding & Capital'}</span>
              </div>
            </div>

            <div className={styles.actions}>
              <a href="#oportunidades" className={styles.btnPrimary}>
                {language === 'pt' ? 'Explorar Oportunidades' : 'Explore Opportunities'}
              </a>
              <a href="#contacto" className={styles.btnSecondary}>
                {language === 'pt' ? 'Falar com a Equipa' : 'Talk to Our Team'}
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
