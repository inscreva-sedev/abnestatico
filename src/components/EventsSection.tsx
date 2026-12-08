'use client';

import { useState } from 'react';
import styles from './EventsSection.module.css';
import { STATIC_CONFIG } from '@/data/staticData';

interface EventCardItem {
  id: string;
  badge: string;
  title: string;
  description: string;
  ctaLabel: string;
  outline?: boolean;
  href?: string;
  whatsappMsg?: string;
}

const UPCOMING_EVENTS: EventCardItem[] = [
  {
    id: 'ev-u1',
    badge: '20 Dez 2026 · Online',
    title: 'Arranque da Mentoria Empresarial ABN',
    description: 'Dados aplicados ao negócio durante dois meses. 1.000 a 1.500 MT.',
    ctaLabel: 'Reservar vaga',
    whatsappMsg: 'Olá ABN! Quero reservar vaga no Arranque da Mentoria Empresarial ABN (20 Dez 2026).',
  },
  {
    id: 'ev-u2',
    badge: 'Sexta e Sábado · Mahotas, Maputo',
    title: 'Curso de Planeamento Estratégico e Gestão',
    description: 'Sexta e sábado, 13h às 16h, com certificado. Desde 700 MT.',
    ctaLabel: 'Reservar vaga',
    whatsappMsg: 'Olá ABN! Quero reservar vaga no Curso de Planeamento Estratégico e Gestão.',
  },
  {
    id: 'ev-u3',
    badge: 'Jan 2027 · Online, 17h',
    title: '4.ª edição do ABN Business Leaders Connect',
    description: 'Painel com empresários de vários países. Desde 150 MT.',
    ctaLabel: 'Comprar bilhete',
    whatsappMsg: 'Olá ABN! Quero comprar bilhete para a 4.ª edição do ABN Business Leaders Connect.',
  },
  {
    id: 'ev-u4',
    badge: 'Anual · Presencial & Online',
    title: 'Summit ABN',
    description: 'Encontro anual da rede com foco em investimento.',
    ctaLabel: 'Quero ser avisado',
    outline: true,
    whatsappMsg: 'Olá ABN! Gostaria de ser avisado sobre as datas do próximo Summit ABN.',
  },
];

const PAST_EVENTS: EventCardItem[] = [
  {
    id: 'ev-p1',
    badge: '25 Jul 2026 · Lalaua, Nampula',
    title: 'Graduação Programa Pra Frente — Lalaua',
    description: 'Cerimónia de graduação em parceria com a ODH para novos empreendedores.',
    ctaLabel: 'Ver notícia',
    href: '#artigos',
  },
  {
    id: 'ev-p2',
    badge: '13 Set 2026 · Nacala',
    title: 'Feira de Exposição de Serviços e Produtos',
    description: 'Plataforma de negócios em parceria com a AEN e ODH na Praça dos Heróis.',
    ctaLabel: 'Ver notícia',
    href: '#artigos',
  },
  {
    id: 'ev-p3',
    badge: '2026 · Nampula',
    title: 'Graduação Programa Pra Frente — Nampula',
    description: 'Empoderamento económico de mulheres e raparigas empreendedoras.',
    ctaLabel: 'Ver notícia',
    href: '#artigos',
  },
  {
    id: 'ev-p4',
    badge: '2026 · Angola',
    title: 'Clube das 100 Startups Angolanas',
    description: '100 startups inscritas no ecossistema Angola Startup Hub & ABN.',
    ctaLabel: 'Ver notícia',
    outline: true,
    href: '#artigos',
  },
];

export default function EventsSection() {
  const [tab, setTab] = useState<'upcoming' | 'past'>('upcoming');
  const items = tab === 'upcoming' ? UPCOMING_EVENTS : PAST_EVENTS;

  return (
    <section className={styles.section} id="eventos">
      <div className={styles.container}>
        <div className={styles.header}>
          <div>
            <p className={styles.eyebrow}>EVENTOS</p>
            <h2 className={styles.title}>Próximos eventos e eventos realizados</h2>
          </div>

          <div className={styles.toggleGroup} role="tablist" aria-label="Eventos">
            <button
              type="button"
              className={`${styles.toggleBtn} ${tab === 'upcoming' ? styles.toggleBtnActive : ''}`}
              onClick={() => setTab('upcoming')}
            >
              Próximos
            </button>
            <button
              type="button"
              className={`${styles.toggleBtn} ${tab === 'past' ? styles.toggleBtnActive : ''}`}
              onClick={() => setTab('past')}
            >
              Realizados
            </button>
          </div>
        </div>

        <div className={styles.grid}>
          {items.map((item) => {
            const href = item.whatsappMsg
              ? `https://wa.me/${STATIC_CONFIG.whatsappNumber}?text=${encodeURIComponent(item.whatsappMsg)}`
              : item.href || '#artigos';
            const isExternal = Boolean(item.whatsappMsg);

            return (
              <article key={item.id} className={styles.card}>
                <div>
                  <span className={styles.badge}>{item.badge}</span>
                  <h3 className={styles.cardTitle}>{item.title}</h3>
                  <p className={styles.cardDesc}>{item.description}</p>
                </div>

                <a
                  href={href}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  className={item.outline ? styles.btnOutline : styles.btnForest}
                >
                  {item.ctaLabel}
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
