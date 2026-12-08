'use client';

import styles from './Hero.module.css';
import { STATIC_CONFIG } from '@/data/staticData';
import { useLanguage } from '@/lib/LanguageContext';

export default function Hero() {
  const { language } = useLanguage();

  const isPt = language === 'pt';
  const reserveText =
    'Olá ABN! Gostaria de reservar a minha vaga na Mentoria Empresarial ABN (20 de Dezembro).';

  return (
    <section className={styles.hero} id="inicio">
      <div className={styles.container}>
        <div>
          <p className={styles.eyebrow}>
            MOÇAMBIQUE · ANGOLA · GUINÉ-BISSAU · SÃO TOMÉ E PRÍNCIPE · CABO VERDE
          </p>

          <h1 className={styles.title}>
            {isPt
              ? 'Formação, mentoria, incubação, clientes e parceiros para o seu negócio crescer.'
              : 'Training, mentorship, incubation, clients, and partners to grow your business.'}
          </h1>

          <p className={styles.subtitle}>
            {isPt
              ? 'A ABN trabalha com empreendedores, startups, PMEs, empresas e instituições em cinco países africanos, e abre portas a clientes e investidores fora do seu país.'
              : 'ABN works with entrepreneurs, startups, SMEs, corporations, and institutions across five African countries, opening doors to clients and investors beyond borders.'}
          </p>

          <div className={styles.actions}>
            <a href="#para-individuos" className={styles.btnGold}>
              {isPt ? 'Sou empreendedor' : 'I am an entrepreneur'}
            </a>
            <a href="#marketplace" className={styles.btnGold}>
              {isPt ? 'Sou empresa' : 'I represent a company'}
            </a>
            <a href="#contacto" className={styles.btnOutline}>
              {isPt ? 'Falar com a Equipa' : 'Talk to Our Team'}
            </a>
          </div>
        </div>

        <div className={styles.featuredCard}>
          <p className={styles.cardEyebrow}>
            {isPt ? 'PRÓXIMA INSCRIÇÃO' : 'NEXT COHORT'}
          </p>
          <h2 className={styles.cardTitle}>Mentoria Empresarial ABN</h2>
          <p className={styles.cardMeta}>
            {isPt
              ? 'Começa a 20 de Dezembro · 2 meses · online · certificado'
              : 'Starts December 20 · 2 months · online · certificate'}
          </p>
          <p className={styles.cardPrice}>
            {isPt ? '1.000 MT estudantes · 1.500 MT público' : '1,000 MT students · 1,500 MT general'}
          </p>

          <a
            href={`https://wa.me/${STATIC_CONFIG.whatsappNumber}?text=${encodeURIComponent(reserveText)}`}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.cardBtn}
          >
            {isPt ? 'Reservar vaga' : 'Reserve spot'}
          </a>

          <div className={styles.cardStats}>
            <div className={styles.statItem}>
              <span className={styles.statValue}>+10.000</span>
              <span className={styles.statLabel}>{isPt ? 'formados' : 'trained'}</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statValue}>100</span>
              <span className={styles.statLabel}>{isPt ? 'startups apoiadas' : 'startups supported'}</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statValue}>5</span>
              <span className={styles.statLabel}>{isPt ? 'países' : 'countries'}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
