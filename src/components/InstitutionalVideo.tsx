'use client';

import { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import styles from './InstitutionalVideo.module.css';

const SLIDES = [
  {
    id: '01',
    tab: '01 Quem somos',
    eyebrow: 'O NOSSO OBJECTIVO',
    heading:
      'Fortalecer o empreendedorismo africano e afrodescendente, fazendo crescer negócios que criam emprego e riqueza.',
    pillars: [
      { title: 'Incubar e acelerar', desc: 'negócios com potencial' },
      { title: 'Formar e acompanhar', desc: 'empreendedores e equipas' },
      { title: 'Ligar a mercados', desc: 'clientes, parceiros e investidores' },
    ],
    caption: 'A ABN existe para que boas ideias se tornem negócios sólidos.',
    time: '0:36 / 3:00',
  },
  {
    id: '02',
    tab: '02 O que fazemos',
    eyebrow: 'SOLUÇÕES INTEGRADAS',
    heading:
      'Formação prática, mentoria estratégica, presença digital, estudos de mercado e ligação a capital.',
    pillars: [
      { title: 'Academia ABN', desc: 'cursos certificados e dados aplicados' },
      { title: 'Consultoria', desc: 'planos de negócio, IA, finanças e MEAL' },
      { title: 'Presença digital', desc: 'websites, portfólios e gestão de marca' },
    ],
    caption: 'Capacitação prática e ferramentas digitais para escalar PMEs.',
    time: '1:12 / 3:00',
  },
  {
    id: '03',
    tab: '03 Na prática',
    eyebrow: 'IMPACTO NO TERRENO',
    heading:
      'Mais de 10.000 formados, 100 startups apoiadas e comunidades empreendedoras activas em cinco países.',
    pillars: [
      { title: 'Mulheres que Empreendem', desc: 'formação e visibilidade em África' },
      { title: 'Clubes de Startups', desc: 'Moçambique (300) e Angola (100+)' },
      { title: 'Feiras & Graduações', desc: 'parcerias locais em Nampula e Nacala' },
    ],
    caption: 'Resultados reais com empreendedores, jovens e mulheres líderes.',
    time: '1:48 / 3:00',
  },
  {
    id: '04',
    tab: '04 Como trabalhamos',
    eyebrow: 'MÉTODO ABN',
    heading:
      'Começamos pelo diagnóstico do negócio, desenhamos um plano à medida e acompanhamos a execução.',
    pillars: [
      { title: 'Diagnóstico', desc: 'avaliação clara de metas e lacunas' },
      { title: 'Mentoria activa', desc: 'acompanhamento com especialistas da rede' },
      { title: 'Conexão B2B', desc: 'acesso directo a clientes e parceiros' },
    ],
    caption: 'Acompanhamento próximo do diagnóstico aos resultados.',
    time: '2:24 / 3:00',
  },
  {
    id: '05',
    tab: '05 Onde estamos',
    eyebrow: 'PRESENÇA REGIONAL',
    heading:
      'Sede internacional em Maputo e delegações em Angola, Guiné-Bissau, São Tomé e Príncipe e Cabo Verde.',
    pillars: [
      { title: 'Moçambique (Sede)', desc: 'Maputo, Beira, Nampula, Pemba e Manica' },
      { title: 'Angola & Guiné-Bissau', desc: 'redes activas de startups e liderança' },
      { title: 'São Tomé & Cabo Verde', desc: 'economia azul, turismo e diáspora' },
    ],
    caption: 'Pontes empresariais entre cinco países lusófonos africanos.',
    time: '3:00 / 3:00',
  },
] as const;

const CONNECTS = [
  'Empreendedores',
  'Empresas',
  'Investidores',
  'Instituições',
  'Líderes',
  'Mercados globais',
];

export default function InstitutionalVideo() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isPlaying]);

  const current = SLIDES[activeIndex];
  const progressPercent = ((activeIndex + 1) / SLIDES.length) * 100;

  return (
    <section className={styles.section} id="video-institucional">
      <div className={styles.container}>
        <p className={styles.eyebrow}>VÍDEO INSTITUCIONAL</p>
        <h2 className={styles.title}>Conheça a ABN em 3 minutos</h2>
        <p className={styles.subtitle}>O que fazemos, como trabalhamos e onde estamos.</p>

        <div className={styles.deckCard}>
          <div className={styles.tabs} role="tablist" aria-label="Capítulos da apresentação ABN">
            {SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                className={`${styles.tabBtn} ${idx === activeIndex ? styles.tabBtnActive : ''}`}
                onClick={() => {
                  setActiveIndex(idx);
                  setIsPlaying(false);
                }}
              >
                {slide.tab}
              </button>
            ))}
          </div>

          <p className={styles.slideEyebrow}>{current.eyebrow}</p>
          <h3 className={styles.slideHeading}>{current.heading}</h3>

          <div className={styles.pillarsGrid}>
            {current.pillars.map((pillar) => (
              <div key={pillar.title} className={styles.pillar}>
                <h4 className={styles.pillarTitle}>{pillar.title}</h4>
                <p className={styles.pillarDesc}>{pillar.desc}</p>
              </div>
            ))}
          </div>

          <p className={styles.connectsLabel}>A ABN CONECTA</p>
          <div className={styles.pills}>
            {CONNECTS.map((item) => (
              <span key={item} className={styles.pill}>
                {item}
              </span>
            ))}
          </div>

          <div className={styles.playerBar}>
            <div className={styles.playerLeft}>
              <button
                type="button"
                className={styles.playBtn}
                onClick={() => setIsPlaying((p) => !p)}
                aria-label={isPlaying ? 'Pausar apresentação' : 'Reproduzir apresentação'}
              >
                {isPlaying ? <Pause size={15} /> : <Play size={15} />}
              </button>
              <span className={styles.playerTime}>{current.time}</span>
              <span className={styles.playerCaption}>{current.caption}</span>
            </div>

            <div className={styles.progressTrack}>
              <div className={styles.progressFill} style={{ width: `${progressPercent}%` }} />
            </div>
          </div>
        </div>

        <div className={styles.bottomActions}>
          <a href="#para-individuos" className={styles.btnGold}>
            Ver o que oferecemos
          </a>
          <a href="#fotos-videos" className={styles.btnOutline}>
            Ver no YouTube
          </a>
        </div>
      </div>
    </section>
  );
}
