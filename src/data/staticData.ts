export interface StaticProgram {
  id: string;
  title: string;
  description: string;
  phase: string;
  duration: string;
  highlights: string[];
  image: string;
}

export interface StaticService {
  id: string;
  name: string;
  description: string;
  price: string;
  category: string;
}

export interface StaticOpportunity {
  id: string;
  title: string;
  description: string;
  category: string;
  amount: string;
  location: string;
  deadline: string;
}

export interface StaticEvent {
  id: string;
  title: string;
  description: string;
  date: string;
  location: string;
  category: string;
  imageUrl: string;
}

export interface StaticCourse {
  id: string;
  title: string;
  instructor: string;
  duration: string;
  lessons: number;
  price: string;
  isPaid: boolean;
  desc: string;
  image: string;
}

export interface StaticSpecialist {
  id: string;
  name: string;
  role: string;
  department: string;
  country: string;
  expertise: string[];
  category: string;
  image: string;
  bio: string;
}

export interface StaticArticle {
  id: string;
  type: 'news' | 'sucesso' | 'comunicado';
  location: string;
  title: string;
  date: string;
  desc: string;
  img: string;
}

export interface StaticTeamMember {
  id: string;
  name: string;
  role: string;
  department: string;
  expertise: string[];
  image: string;
}

export interface StaticPartner {
  name: string;
  logo: string;
  category: string;
  url?: string;
}

export interface StaticStat {
  value: string;
  labelPt: string;
  labelEn: string;
  labelFr: string;
  iconKey: string;
}

export interface StaticRepresentation {
  country: string;
  flagCode: string;
  role: string;
  city: string;
  focus: string;
  email: string;
}

export const STATIC_CONFIG = {
  whatsappNumber: '258845773974',
  whatsappDisplay: '+258 84 577 3974',
  email: 'info@abnafrobiznetwork.com',
  entityName: 'AFROBIZ NETWORK ABN, SU, LDA',
  nuit: '402200456',
  headquarters: 'Maputo, Moçambique',
};

export const HERO_DATA = {
  banners: ['/Perfil01.jpg', '/Perfil04.jpg', '/Perfil05.jpg', '/Perfil02.jpg'],
};

export const MISSION_IMAGES = ['/mission_team.png', '/hero_entrepreneurs.png'];

export const STATIC_PROGRAMS: StaticProgram[] = [
  {
    id: 'startup-180',
    title: 'ABN Startup 180',
    phase: 'Incubação & Aceleração',
    duration: '6 Meses',
    description:
      'Programa intensivo de incubação e aceleração para startups e PMEs africanas. Estruture o seu modelo de negócio, valide o produto no mercado e prepare-se para captar investimento.',
    highlights: [
      'Mentoria estratégica semanal',
      'Estruturação de Pitch Deck e modelagem financeira',
      'Conexão com investidores anjo e fundos',
    ],
    image: '/hero_entrepreneurs.png',
  },
  {
    id: 'clube-empreendedores',
    title: 'Clube dos Empreendedores ABN',
    phase: 'Networking',
    duration: 'Contínuo',
    description:
      'Comunidade ativa de fundadores, líderes empresariais e inovadores com acesso a encontros mensais, mesas-redondas, oportunidades exclusivas e visibilidade no ecossistema.',
    highlights: [
      'Sessões de networking em 5 países',
      'Acesso prioritário a eventos e cimeiras',
      'Visibilidade e parcerias B2B na rede',
    ],
    image: '/mission_team.png',
  },
  {
    id: 'mentalidade-empreendedora',
    title: 'Mentalidade Empreendedora & Liderança',
    phase: 'Formação',
    duration: '8 Semanas',
    description:
      'Capacitação prática focada em jovens e mulheres empreendedoras para transformar ideias em negócios sustentáveis com impacto económico e social.',
    highlights: [
      'Workshops práticos de gestão e vendas',
      'Acompanhamento de especialistas',
      'Certificação oficial AfroBiz Network',
    ],
    image: '/partners_hero.png',
  },
];

export const STATIC_SERVICES: StaticService[] = [
  {
    id: 'srv-1',
    name: 'Criação de Website + Portfólio',
    description:
      'Presença digital profissional e moderna com 4 meses de hospedagem e manutenção grátis. Inclui domínio e SEO básico.',
    price: 'Grátis (4 meses)',
    category: 'Marketing Digital',
  },
  {
    id: 'srv-2',
    name: 'Mentoria Estratégica & Pitch',
    description:
      'Acompanhamento personalizado com mentores especialistas para acelerar o crescimento do seu negócio e preparar rondas de investimento.',
    price: 'Sob Consulta',
    category: 'Incubação',
  },
  {
    id: 'srv-3',
    name: 'Gestão de Redes Sociais & Branding',
    description:
      'Gestão profissional da sua presença digital com conteúdo estratégico, posicionamento de marca e análise mensal de métricas.',
    price: '15.000 MT/mês',
    category: 'Marketing Digital',
  },
];

export const STATIC_OPPORTUNITIES: StaticOpportunity[] = [
  {
    id: 'opp-1',
    title: 'Chamada de Projetos — Incubação ABN Cohort 2026',
    description:
      'Candidaturas abertas para startups em fase de ideação ou validação nos países lusófonos africanos com foco em tecnologia, agronegócio e impacto verde.',
    category: 'Aceleração',
    amount: 'Apoio + Mentoria',
    location: 'Moçambique, Angola & PALOP',
    deadline: '30 Out 2026',
  },
  {
    id: 'opp-2',
    title: 'Fundo de Impacto Jovem & Empreendedorismo Feminino',
    description:
      'Oportunidade de financiamento inicial e capacitação técnica para negócios liderados por mulheres e jovens fundadores na África Austral.',
    category: 'Financiamento',
    amount: 'Até $15,000',
    location: 'África Austral',
    deadline: '15 Nov 2026',
  },
  {
    id: 'opp-3',
    title: 'Bolsas de Capacitação Executiva & Digital',
    description:
      'Bolsas integrais para cursos certificados de gestão empresarial, marketing digital, finanças para PMEs e inteligência artificial aplicada.',
    category: 'Bolsa de Estudo',
    amount: '100% Bolsa',
    location: 'Online / Híbrido',
    deadline: 'Inscrições Abertas',
  },
];

export const STATIC_EVENTS: StaticEvent[] = [
  {
    id: 'ev-1',
    title: 'Summit ABN 2026 — Conectando África ao Mundo',
    description:
      'O maior encontro anual de startups, PMEs, investidores internacionais e parceiros institucionais da rede AfroBiz Network.',
    date: '2026-11-20',
    location: 'Maputo, Moçambique & Online',
    category: 'Summit',
    imageUrl: '/articles/gala.png',
  },
  {
    id: 'ev-2',
    title: 'Fórum de Lideranças Juvenis & Negócios Verdes',
    description:
      'Encontro de jovens empreendedores focado em soluções sustentáveis, economia circular e expansão de negócios entre países africanos.',
    date: '2026-10-14',
    location: 'Bissau, Guiné-Bissau',
    category: 'Fórum',
    imageUrl: '/guine_bissau_banner.png',
  },
  {
    id: 'ev-3',
    title: 'Pitch Day & Conexão com Investidores',
    description:
      'Sessão exclusiva onde startups incubadas apresentam os seus modelos de negócio a investidores anjo e parceiros financeiros.',
    date: '2026-12-05',
    location: 'Online (Zoom / Streaming)',
    category: 'Pitch & Investimento',
    imageUrl: '/hero_entrepreneurs.png',
  },
];

export const STATIC_COURSES: StaticCourse[] = [
  {
    id: 'crs-1',
    title: 'Estruturação de Startups & Modelo de Negócio',
    instructor: 'Leonel Sapite',
    duration: '6 Semanas',
    lessons: 12,
    price: 'Gratuito',
    isPaid: false,
    desc: 'Aprenda a validar hipóteses, construir o Business Model Canvas e estruturar uma proposta de valor competitiva.',
    image: '/hero_entrepreneurs.png',
  },
  {
    id: 'crs-2',
    title: 'Inteligência Artificial & Automação para PMEs',
    instructor: 'Afonso Domingos',
    duration: '4 Semanas',
    lessons: 10,
    price: '2.500 MT',
    isPaid: true,
    desc: 'Domine ferramentas práticas de IA e automação para aumentar a produtividade, reduzir custos e escalar vendas.',
    image: '/mission_team.png',
  },
  {
    id: 'crs-3',
    title: 'Gestão Financeira, MEAL & Captação de Recursos',
    instructor: 'Gabriel Armindo & Lizi Mulambo',
    duration: '5 Semanas',
    lessons: 14,
    price: '3.000 MT',
    isPaid: true,
    desc: 'Organize o fluxo de caixa da sua empresa, defina indicadores de impacto e prepare-se para investidores e subvenções.',
    image: '/partners_hero.png',
  },
];

export const STATIC_SPECIALISTS: StaticSpecialist[] = [
  {
    id: 's1',
    name: 'Leonel Sapite',
    role: 'Director de Programas & Especialista em Empreendedorismo',
    department: 'Programas, Incubação e Sustentabilidade',
    country: 'Moçambique',
    expertise: ['Empreendedorismo', 'Direitos Humanos', 'Gestão de Programas', 'Incubação'],
    category: 'Desenvolvimento',
    image: '/Perfil04.jpg',
    bio: 'Especialista em desenvolvimento comunitário, empreendedorismo e fortalecimento institucional, com experiência na capacitação de mais de 10.000 empreendedores.',
  },
  {
    id: 's2',
    name: 'Afonso Domingos',
    role: 'Director de Tecnologia & Inovação',
    department: 'Tecnologia e Inovação',
    country: 'Moçambique',
    expertise: ['Inteligência Artificial', 'Automação (RPA)', 'Branding', 'Startups'],
    category: 'Tecnologia',
    image: '/perfil09.jpg',
    bio: 'Especialista em IA, transformação digital e soluções tecnológicas escaláveis para startups e PMEs africanas.',
  },
  {
    id: 's3',
    name: 'Josina Aurora Nhantumbo',
    role: 'Especialista em Igualdade de Género & Inclusão Social',
    department: 'Empoderamento Económico',
    country: 'Moçambique',
    expertise: ['Antropologia', 'Inclusão Social', 'Empoderamento Feminino', 'Consultoria'],
    category: 'Inclusão & Impacto',
    image: '/Perfil02.jpg',
    bio: 'Antropóloga com mais de 20 anos de experiência em organismos internacionais, liderança inclusiva e empoderamento económico de mulheres e jovens.',
  },
  {
    id: 's4',
    name: 'Gabriel Armindo',
    role: 'Director de MEAL & Análise de Dados',
    department: 'Monitoria, Avaliação e Aprendizagem',
    country: 'Moçambique',
    expertise: ['Power BI', 'Indicadores de Impacto', 'Psicologia Comunitária', 'MEAL'],
    category: 'MEAL & Análise',
    image: '/Perfil01.jpg',
    bio: 'Especialista em Monitoria, Avaliação, Aprendizagem e Prestação de Contas, desenvolvimento de dashboards e avaliação de impacto.',
  },
  {
    id: 's5',
    name: 'Lizi Cristina Mulambo',
    role: 'Especialista em Finanças, RH & Compliance',
    department: 'Administração, Finanças e Recursos Humanos',
    country: 'Moçambique',
    expertise: ['Gestão Financeira', 'Compliance', 'Recursos Humanos', 'Governança'],
    category: 'Finanças',
    image: '/Perfil02.jpg',
    bio: 'Mais de 20 anos de experiência em gestão administrativa, financeira, subvenções e desenvolvimento organizacional.',
  },
  {
    id: 's6',
    name: 'Nádya Cristina Cosmo',
    role: 'Directora de Investimentos & Parcerias Estratégicas',
    department: 'Investimentos e Parcerias',
    country: 'Moçambique',
    expertise: ['Mobilização de Capital', 'Parcerias Internacionais', 'Negociação'],
    category: 'Finanças',
    image: '/Perfil05.jpg',
    bio: 'Especialista em desenvolvimento institucional, negociação e construção de alianças estratégicas nacionais e internacionais.',
  },
];

export const STATIC_ARTICLES: StaticArticle[] = [
  {
    id: 'art-1',
    type: 'news',
    location: 'Moçambique',
    title: 'Ecossistema ABN fortalece conexão entre startups e universidades',
    date: '2026-06-02',
    desc: 'Os nossos programas de mentoria e embaixadores desempenham um papel fundamental na ligação entre o meio académico e o mercado, inspirando jovens a criar soluções inovadoras para os desafios reais de África.',
    img: '/articles/ambassador-day.png',
  },
  {
    id: 'art-2',
    type: 'sucesso',
    location: 'Moçambique',
    title: 'Inovação limpa: energia inteligente para impulsionar negócios locais',
    date: '2026-08-25',
    desc: 'Empreendedores apoiados pelo ecossistema estão a desenvolver soluções de eficiência energética e economia circular, levando sustentabilidade e competitividade a pequenas empresas e comunidades rurais.',
    img: '/articles/nilza.png',
  },
  {
    id: 'art-3',
    type: 'comunicado',
    location: 'Geral (5 Países)',
    title: 'Summit ABN 2026 anunciado oficialmente com foco em investimento',
    date: '2026-09-16',
    desc: 'A AfroBiz Network anunciou as linhas estratégicas para o Summit ABN 2026, reunindo investidores internacionais, delegações dos cinco países de atuação e startups de alto potencial.',
    img: '/articles/gala.png',
  },
];

export const STATIC_TEAM: StaticTeamMember[] = [
  {
    id: 't0',
    name: 'Culpa Francisco Xavier Lissamo',
    role: 'Presidente e Fundador',
    department: 'Presidência & Conselho de Administração',
    expertise: ['Liderança Africana', 'Posicionamento Estratégico', 'Desenvolvimento de Ecossistemas'],
    image: '/Perfil01.jpg',
  },
  {
    id: 't1',
    name: 'Leonel Sapite',
    role: 'Director de Programas',
    department: 'Direcção de Programas, Incubação e Sustentabilidade',
    expertise: ['Desenvolvimento Comunitário', 'Empreendedorismo', 'Direitos Humanos'],
    image: '/Perfil04.jpg',
  },
  {
    id: 't2',
    name: 'Josina Aurora Nhantumbo',
    role: 'Directora Adjunta de Programas',
    department: 'Direcção de Programas, Incubação e Sustentabilidade',
    expertise: ['Igualdade de Género', 'Inclusão Social', 'Empoderamento Económico'],
    image: '/Perfil02.jpg',
  },
  {
    id: 't3',
    name: 'Contardo Muarramuassa',
    role: 'Director Adjunto de Programas',
    department: 'Direcção de Programas, Incubação e Sustentabilidade',
    expertise: ['Desenvolvimento Comunitário', 'Planeamento Territorial', 'Governança Local'],
    image: '/Perfil05.jpg',
  },
  {
    id: 't4',
    name: 'Afonso Domingos',
    role: 'Director de Tecnologia e Inovação',
    department: 'Direcção de Tecnologia e Inovação',
    expertise: ['Inteligência Artificial', 'Transformação Digital', 'Branding'],
    image: '/perfil09.jpg',
  },
  {
    id: 't5',
    name: 'Lizi Cristina Mulambo',
    role: 'Directora de Administração, Finanças e RH',
    department: 'Direcção de Administração, Finanças e RH',
    expertise: ['Gestão Financeira', 'Recursos Humanos', 'Compliance'],
    image: '/Perfil02.jpg',
  },
  {
    id: 't6',
    name: 'Nádya Cristina Domingos Cosmo',
    role: 'Directora de Investimentos e Parcerias',
    department: 'Direcção de Investimentos e Parcerias',
    expertise: ['Mobilização de Investimentos', 'Parcerias Estratégicas'],
    image: '/Perfil05.jpg',
  },
  {
    id: 't7',
    name: 'Gabriel Armindo',
    role: 'Director de MEAL',
    department: 'Direcção de Monitoria, Avaliação e Aprendizagem',
    expertise: ['MEAL', 'Monitoria e Avaliação', 'Power BI'],
    image: '/Perfil04.jpg',
  },
];

export const STATIC_PARTNERS: StaticPartner[] = [
  { name: 'African Union Youth', logo: '', category: 'Institucional' },
  { name: 'AfDB Ecosystem', logo: '', category: 'Financeiro' },
  { name: 'UNDP Africa', logo: '🇺🇳', category: 'Internacional' },
  { name: 'TechHub Luanda', logo: '', category: 'Tecnologia' },
  { name: 'Startup Moçambique', logo: '', category: 'Ecossistema' },
  { name: 'Global Invest PALOP', logo: '', category: 'Investimento' },
];

export const STATIC_STATS: StaticStat[] = [
  { value: '968+', labelPt: 'Alumni & Empreendedores', labelEn: 'Alumni & Entrepreneurs', labelFr: 'Alumni & Entrepreneurs', iconKey: 'users' },
  { value: '120+', labelPt: 'Startups & PMEs Apoiadas', labelEn: 'Supported Startups & SMEs', labelFr: 'Startups & PME Soutenues', iconKey: 'business' },
  { value: '5K+', labelPt: 'Empregos Impactados', labelEn: 'Jobs Impacted', labelFr: 'Emplois Impactés', iconKey: 'growth' },
  { value: '5', labelPt: 'Países de Representação', labelEn: 'Countries Covered', labelFr: 'Pays Couverts', iconKey: 'globe' },
  { value: '14+', labelPt: 'Parceiros Estratégicos', labelEn: 'Strategic Partners', labelFr: 'Partenaires Stratégiques', iconKey: 'partners' },
];

export const STATIC_REPRESENTATIONS: StaticRepresentation[] = [
  {
    country: 'Moçambique (Sede)',
    flagCode: 'mz',
    role: 'Sede Internacional & Hub Central',
    city: 'Maputo',
    focus: 'Coordenação global, incubação de startups, programas executivos e parcerias institucionais.',
    email: 'info@abnafrobiznetwork.com',
  },
  {
    country: 'Angola',
    flagCode: 'ao',
    role: 'Representação Nacional',
    city: 'Luanda',
    focus: 'Aceleração tecnológica, ligação a investidores e redes empresariais.',
    email: 'angola@abnafrobiznetwork.com',
  },
  {
    country: 'Guiné-Bissau',
    flagCode: 'gw',
    role: 'Representação Nacional',
    city: 'Bissau',
    focus: 'Incubação jovem, liderança sustentável e negócios de impacto verde.',
    email: 'guinebissau@abnafrobiznetwork.com',
  },
  {
    country: 'São Tomé e Príncipe',
    flagCode: 'st',
    role: 'Representação Nacional',
    city: 'São Tomé',
    focus: 'Capacitação de PMEs, turismo sustentável e economia azul.',
    email: 'saotome@abnafrobiznetwork.com',
  },
  {
    country: 'Cabo Verde',
    flagCode: 'cv',
    role: 'Representação Nacional',
    city: 'Praia',
    focus: 'Inovação digital, diáspora empreendedora e corredores de mercado.',
    email: 'caboverde@abnafrobiznetwork.com',
  },
];
