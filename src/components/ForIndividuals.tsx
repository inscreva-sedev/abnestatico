'use client';

import styles from './ForIndividuals.module.css';
import { STATIC_CONFIG } from '@/data/staticData';

interface OfferItem {
  id: string;
  badge: string;
  badgeTone: 'green' | 'gold' | 'blue';
  title: string;
  description: string;
  prices: { label: string; value: string }[];
  ctaLabel: string;
  whatsappMsg: string;
  preview?: {
    heading: string;
    pill: string;
    rows: [string, string][];
  };
}

const OFFERS: OfferItem[] = [
  {
    id: 'ind-mentoria',
    badge: 'Começa a 20 de Dezembro · Online',
    badgeTone: 'green',
    title: 'Mentoria Empresarial ABN',
    description:
      'Dois meses de Excel, KoboToolbox, SPSS e Power BI com exercícios de negócio reais. Certificado no fim.',
    prices: [
      { label: 'Público geral', value: '1.500 MT' },
      { label: 'Estudantes e empreendedores', value: '1.000 MT' },
    ],
    ctaLabel: 'Reservar vaga',
    whatsappMsg: 'Olá ABN! Gostaria de reservar vaga na Mentoria Empresarial ABN (20 de Dezembro).',
    preview: {
      heading: 'Excel, SPSS & Power BI',
      pill: 'Certificado',
      rows: [
        ['Módulo 1 · Excel para negócios', 'Dados reais'],
        ['Módulo 2 · KoboToolbox & SPSS', 'Pesquisa'],
        ['Módulo 3 · Dashboards Power BI', 'Decisão'],
      ],
    },
  },
  {
    id: 'ind-planeamento',
    badge: 'Presencial · Mahotas, Maputo',
    badgeTone: 'gold',
    title: 'Planeamento Estratégico e Gestão',
    description:
      'Sexta e sábado, 13h às 16h, com diagnóstico do seu negócio, metas, orçamento e indicadores. Próxima turma em breve.',
    prices: [
      { label: 'Individual ou estudante', value: '700 MT' },
      { label: 'Pequena / média / grande empresa', value: '1.000 / 1.500 / 2.000 MT' },
    ],
    ctaLabel: 'Reservar vaga',
    whatsappMsg:
      'Olá ABN! Gostaria de reservar vaga no curso de Planeamento Estratégico e Gestão (Mahotas, Maputo).',
    preview: {
      heading: 'Plano de Negócio & Metas',
      pill: 'Presencial',
      rows: [
        ['1. Diagnóstico do negócio', 'Sexta 13h–16h'],
        ['2. Orçamento & indicadores', 'Sábado 13h–16h'],
        ['3. Plano de execução', 'Certificado'],
      ],
    },
  },
  {
    id: 'ind-connect',
    badge: 'Online · todos os meses, 17h',
    badgeTone: 'blue',
    title: 'ABN Business Leaders Connect',
    description:
      'Encontro mensal com oradores de vários países sobre pessoas, dinheiro e dados. Próxima edição em Janeiro.',
    prices: [
      { label: 'Estudante / participante', value: '150 / 250 MT' },
      { label: 'Empresa · grupo de 10', value: '350 MT · 200 MT cada' },
    ],
    ctaLabel: 'Comprar bilhete',
    whatsappMsg: 'Olá ABN! Gostaria de adquirir bilhete para o ABN Business Leaders Connect.',
    preview: {
      heading: 'Painel Mensal Internacional',
      pill: '17h Online',
      rows: [
        ['ABN Startup 180', 'Incubação'],
        ['Clube dos Empreendedores', 'Networking'],
        ['Painel de Líderes', '5 países'],
      ],
    },
  },
  {
    id: 'ind-individual',
    badge: 'Online ou presencial',
    badgeTone: 'green',
    title: 'Mentoria individual com especialista',
    description:
      'Sessões a sós com um especialista da ABN para rever a sua ideia, o plano de negócio ou o pitch antes de falar com um banco ou investidor.',
    prices: [{ label: 'Por sessão', value: 'Sob consulta' }],
    ctaLabel: 'Marcar sessão',
    whatsappMsg: 'Olá ABN! Gostaria de marcar uma sessão de mentoria individual com especialista.',
  },
  {
    id: 'ind-startup180',
    badge: 'Para quem tem uma startup',
    badgeTone: 'gold',
    title: 'ABN Startup 180',
    description:
      'Incubação com mentoria personalizada, plano de negócio, formação digital e acesso a redes de financiamento.',
    prices: [{ label: 'Candidatura', value: 'Aberta' }],
    ctaLabel: 'Candidatar',
    whatsappMsg: 'Olá ABN! Gostaria de candidatar a minha startup ao programa ABN Startup 180.',
  },
];

export default function ForIndividuals() {
  return (
    <section className={styles.section} id="para-individuos">
      <div className={styles.container}>
        <div className={styles.header}>
          <p className={styles.eyebrow}>PARA INDIVÍDUOS</p>
          <h2 className={styles.title}>
            Cursos, mentoria e eventos para empreendedores e estudantes
          </h2>
          <p className={styles.subtitle}>
            Preços em meticais. O botão abre o WhatsApp com a mensagem pronta; a equipa confirma a vaga e envia os dados de pagamento.
          </p>
        </div>

        <div className={styles.grid}>
          {OFFERS.map((offer) => {
            const badgeClass =
              offer.badgeTone === 'gold'
                ? styles.badgeGold
                : offer.badgeTone === 'blue'
                  ? styles.badgeBlue
                  : styles.badgeGreen;

            return (
              <article key={offer.id} className={styles.card}>
                <div>
                  {offer.preview && (
                    <div className={styles.previewBox}>
                      <div className={styles.previewTop}>
                        <span className={styles.previewTitle}>{offer.preview.heading}</span>
                        <span className={styles.previewPill}>{offer.preview.pill}</span>
                      </div>
                      <div className={styles.previewRows}>
                        {offer.preview.rows.map(([left, right]) => (
                          <div key={left} className={styles.previewRow}>
                            <span>{left}</span>
                            <strong>{right}</strong>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <span className={`${styles.badge} ${badgeClass}`}>{offer.badge}</span>
                  <h3 className={styles.cardTitle}>{offer.title}</h3>
                  <p className={styles.cardDesc}>{offer.description}</p>
                </div>

                <div>
                  <div className={styles.priceRows}>
                    {offer.prices.map((p) => (
                      <div key={p.label} className={styles.priceRow}>
                        <span className={styles.priceLabel}>{p.label}</span>
                        <span className={styles.priceValue}>{p.value}</span>
                      </div>
                    ))}
                  </div>

                  <a
                    href={`https://wa.me/${STATIC_CONFIG.whatsappNumber}?text=${encodeURIComponent(offer.whatsappMsg)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.ctaBtn}
                  >
                    {offer.ctaLabel}
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
