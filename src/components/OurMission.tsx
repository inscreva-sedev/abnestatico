'use client';

import Image from 'next/image';
import styles from './OurMission.module.css';
import { MISSION_IMAGES } from '@/data/staticData';
import { useLanguage } from '@/lib/LanguageContext';

const PILLS_PT = [
  'Empreendedores',
  'Empresas',
  'Investidores',
  'Instituições',
  'Líderes',
  'Mercados globais',
];

const PILLS_EN = [
  'Entrepreneurs',
  'Companies',
  'Investors',
  'Institutions',
  'Leaders',
  'Global markets',
];

export default function OurMission() {
  const { language } = useLanguage();
  const isPt = language === 'pt';
  const pills = isPt ? PILLS_PT : PILLS_EN;

  return (
    <section className={styles.section} id="missao">
      <div className={styles.container}>
        <div className={styles.imageBox}>
          <Image
            src={MISSION_IMAGES[0] || '/imagens/quem somos.jpg'}
            alt={isPt ? 'Equipa e comunidade AfroBiz Network' : 'AfroBiz Network team and community'}
            fill
            sizes="(max-width: 900px) 100vw, 520px"
            className={styles.image}
          />
        </div>

        <div>
          <p className={styles.eyebrow}>
            {isPt ? 'QUEM SOMOS E MISSÃO' : 'WHO WE ARE & MISSION'}
          </p>
          <h2 className={styles.title}>
            {isPt
              ? 'Uma empresa que faz crescer negócios em África'
              : 'A company that grows businesses across Africa'}
          </h2>
          <p className={styles.body}>
            {isPt
              ? 'A Afrobiz Network ABN, SU, Lda tem sede em Maputo e representações nacionais em Angola, Guiné-Bissau, São Tomé e Príncipe e Cabo Verde. Liga empreendedores, startups, PMEs, especialistas, investidores e instituições, e trabalha em incubação e aceleração, educação empreendedora, mentoria e consultoria, redes de oportunidades, responsabilidade social e ambiental e apoio a políticas públicas.'
              : 'Afrobiz Network ABN, SU, Lda is headquartered in Maputo with national representations in Angola, Guinea-Bissau, São Tomé and Príncipe, and Cabo Verde. It connects entrepreneurs, startups, SMEs, experts, investors, and institutions across incubation, acceleration, executive education, mentorship, and market access.'}
          </p>
          <p className={styles.goalStatement}>
            {isPt
              ? 'O nosso objectivo é fortalecer o empreendedorismo africano e afrodescendente, fazendo crescer negócios que criam emprego e riqueza.'
              : 'Our goal is to strengthen African and Afro-descendant entrepreneurship by growing businesses that create jobs and prosperity.'}
          </p>

          <div className={styles.pills}>
            {pills.map((pill) => (
              <span key={pill} className={styles.pill}>
                {pill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
