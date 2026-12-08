'use client';

import styles from './HomeOpportunities.module.css';
import { STATIC_CONFIG } from '@/data/staticData';

const OPPORTUNITIES = [
  {
    id: 'opp-startup180',
    badge: 'Candidaturas abertas',
    title: 'ABN Startup 180',
    description:
      'Mentoria personalizada, plano de negócio, formação digital e acesso a redes de financiamento.',
    ctaLabel: 'Candidatar',
    msg: 'Olá ABN! Gostaria de candidatar-me ao programa ABN Startup 180.',
  },
  {
    id: 'opp-300mz',
    badge: 'Entrada gratuita · Moçambique',
    title: 'Clube das 300 Startups Moçambicanas',
    description:
      'Uma rede de startups que se encontram, partilham clientes e crescem juntas.',
    ctaLabel: 'Entrar no clube',
    msg: 'Olá ABN! Gostaria de entrar no Clube das 300 Startups Moçambicanas.',
  },
  {
    id: 'opp-ao',
    badge: 'Até Fevereiro 2027 · Angola',
    title: 'Clube das Startups Angolanas',
    description: 'Seis meses de programa da ABN com o Angola Startup Hub.',
    ctaLabel: 'Saber mais',
    msg: 'Olá ABN! Gostaria de saber mais sobre o Clube das Startups Angolanas.',
  },
  {
    id: 'opp-specialist',
    badge: 'Para profissionais',
    title: 'Registe-se como especialista',
    description:
      'Consultores em gestão, finanças, tecnologia, direito, marketing e dados podem juntar-se à rede ABN.',
    ctaLabel: 'Registar',
    msg: 'Olá ABN! Gostaria de me registar como especialista na rede ABN.',
  },
];

export default function HomeOpportunities() {
  return (
    <section className={styles.section} id="oportunidades">
      <div className={styles.container}>
        <div className={styles.header}>
          <p className={styles.eyebrow}>OPORTUNIDADES</p>
          <h2 className={styles.title}>Candidaturas e programas em aberto</h2>
        </div>

        <div className={styles.grid}>
          {OPPORTUNITIES.map((item) => (
            <article key={item.id} className={styles.card}>
              <div>
                <span className={styles.badge}>{item.badge}</span>
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <p className={styles.cardDesc}>{item.description}</p>
              </div>

              <a
                href={`https://wa.me/${STATIC_CONFIG.whatsappNumber}?text=${encodeURIComponent(item.msg)}`}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.btnGold}
              >
                {item.ctaLabel}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
