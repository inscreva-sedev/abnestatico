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

export interface StaticParticipantVoice {
  id: string;
  name: string;
  location?: string;
  role: string;
  image: string;
  imagePosition?: string;
  paragraphs: string[];
}

export interface StaticWomenCourseCard {
  id: string;
  name: string;
  country: string;
  image: string;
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

export const MISSION_IMAGES = ['/imagens/quem somos.jpg'];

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

export const STATIC_SPECIALISTS: StaticSpecialist[] = [
  {
    id: 's1',
    name: 'Leonel Sapite',
    role: 'Director de Programas & Especialista em Empreendedorismo',
    department: 'Programas, Incubação e Sustentabilidade',
    country: 'Moçambique',
    expertise: ['Empreendedorismo', 'Direitos Humanos', 'Gestão de Programas', 'Incubação'],
    category: 'Desenvolvimento',
    image: '/especialistas/Leonel Sapite.jpg',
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
    image: '/especialistas/Afonso Domingos.jpg',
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
    image: '/especialistas/Josina Aurora Nhantumbo.png',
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
    image: '/especialistas/Gabriel Armingo.jpg',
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
    image: '/especialistas/Lizi Cristina Mulambo.jpg',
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
    image: '/especialistas/Nádya Cristina Cosmo.png',
    bio: 'Especialista em desenvolvimento institucional, negociação e construção de alianças estratégicas nacionais e internacionais.',
  },
];

export const STATIC_ARTICLES: StaticArticle[] = [
  {
    id: 'art-4',
    type: 'news',
    location: 'Nampula · Moçambique',
    title: 'A ABN celebra mais uma conquista do empreendedorismo feminino em Moçambique!',
    date: '2026-12-08',
    desc:
      'A AfroBiz Network (ABN) felicita todas as mulheres e raparigas que concluíram com êxito o Programa Pra Frente, uma iniciativa que fortalece competências empreendedoras, promove a autonomia económica e impulsiona o desenvolvimento sustentável das comunidades.\n\n' +
      'É com enorme satisfação que vemos a realização da Graduação dos Empreendedores, um marco que simboliza dedicação, resiliência e compromisso com a criação de negócios mais fortes e sustentáveis.\n\n' +
      'Como parceiro desta iniciativa, a ABN reafirma o seu compromisso de continuar a conectar empreendedores a oportunidades, conhecimento, redes de contacto e parcerias estratégicas que acelerem o crescimento dos seus negócios.\n\n' +
      'Parabenizamos igualmente a Direcção Provincial do Género, Criança e Acção Social de Nampula, a ODH e todos os parceiros envolvidos pela implementação de uma iniciativa que transforma vidas e fortalece o ecossistema empreendedor em Moçambique.\n\n' +
      'O futuro pertence a quem decide dar o próximo passo. Parabéns a todos os graduados!',
    img: '/articles/graduacao-pra-frente.jpg',
  },
  {
    id: 'art-5',
    type: 'news',
    location: 'Lalaua, Nampula · Moçambique',
    title: 'Lalaua dá mais um passo rumo ao futuro do empreendedorismo!',
    date: '2026-07-25',
    desc:
      'O desenvolvimento sustentável começa quando as pessoas recebem conhecimento, oportunidades e apoio para transformar ideias em negócios e negócios em impacto.\n\n' +
      'A ABN – AfroBiz Network, em parceria com a ODH – Orientadora dos Direitos Humanos, participou da cerimónia de graduação dos participantes do Programa Prafrente, realizada no dia 25 de julho de 2026, no distrito de Lalaua, província de Nampula.\n\n' +
      'Mais do que uma cerimónia de entrega de certificados, este foi um marco na preparação de uma nova geração de empreendedores, líderes comunitários e agentes de transformação.\n\n' +
      'Na ABN acreditamos que formar é apenas o primeiro passo. O verdadeiro impacto acontece quando os participantes continuam a receber orientação, mentoria, acesso a redes de negócios, incubação, aceleração e oportunidades para transformar os seus projetos em empreendimentos sustentáveis.\n\n' +
      'Como empresa dedicada à incubação e aceleração de negócios, a ABN trabalha para ligar talentos, empreendedores, investidores, empresas e mercados, criando um ecossistema capaz de gerar emprego, inovação e crescimento económico em Moçambique e no continente africano.\n\n' +
      'Cada certificado entregue representa uma nova oportunidade para criar empresas, fortalecer negócios existentes e impulsionar o desenvolvimento das comunidades através do empreendedorismo.\n\n' +
      'Agradecemos à ODH, às autoridades governamentais, líderes comunitários, parceiros e a todos os participantes por fazerem parte desta jornada.\n\n' +
      'O futuro constrói-se com conhecimento, ação e colaboração. E a ABN continuará a criar pontes entre pessoas, ideias e oportunidades.\n\n' +
      '🌍 ABN – AfroBiz Network\nConectando mentes, impulsionando negócios e transformando África e o mundo.',
    img: '/articles/lalaua-prafrente.jpg',
  },
  {
    id: 'art-6',
    type: 'news',
    location: 'Moçambique',
    title: 'ABN e 5M Holdings reforçam alinhamento para uma parceria estratégica',
    date: '2026-12-08',
    desc:
      'A AfroBiz Network (ABN) realizou um encontro de trabalho com a 5M Holdings, com o objectivo de discutir e alinhar os próximos passos para uma possível parceria estratégica entre as duas entidades.\n\n' +
      'A ABN esteve representada por Culpa Francisco Xavier, enquanto a 5M Holdings esteve representada pela Dra. Nancy Come, Directora da 5M Holdings e Consultora Financeira.\n\n' +
      'O encontro permitiu partilhar visões, identificar áreas de interesse comum e explorar oportunidades de colaboração capazes de gerar valor para empreendedores, empresas e para o ecossistema de negócios africano.\n\n' +
      'Para a ABN, construir parcerias estratégicas significa conectar competências, valorizar iniciativas e criar oportunidades concretas para o crescimento sustentável dos negócios em África.\n\n' +
      'Seguimos a trabalhar para transformar conexões em oportunidades e oportunidades em impacto.\n\n' +
      'ABN — Conectando mentes, impulsionando negócios e transformando África e o Mundo.',
    img: '/articles/abn-5m-holdings.jpg',
  },
  {
    id: 'art-7',
    type: 'news',
    location: 'Praça dos Heróis · Nacala, Moçambique',
    title: 'ABN apoia a Feira de Exposição de Serviços e Produtos em Nacala',
    date: '2026-09-13',
    desc:
      'A ABN – AfroBiz Network associa-se à Associação dos Empreendedores de Nacala (AEN) e à ODH – Organização dos Direitos Humanos nesta importante iniciativa de promoção do empreendedorismo e valorização dos negócios locais.\n\n' +
      'Data: 13 de Setembro de 2026\nLocal: Praça dos Heróis – Nacala\n\n' +
      'A Feira de Exposição de Serviços e Produtos pretende criar uma plataforma para que empreendedores, empreendedoras, recém-graduados e outros actores do sector empresarial possam apresentar os seus produtos, serviços, negócios e iniciativas ao público.\n\n' +
      'Mais do que uma feira, será um espaço para:\n' +
      '• Dar maior visibilidade aos negócios;\n' +
      '• Apresentar produtos e serviços;\n' +
      '• Conquistar novos clientes;\n' +
      '• Criar contactos e parcerias;\n' +
      '• Promover o empreendedorismo e o desenvolvimento económico local.\n\n' +
      'A ABN acredita que quando empreendedores se conectam, oportunidades são criadas e negócios podem crescer. Como parceira da iniciativa, a ABN – AfroBiz Network reafirma o seu compromisso com a construção de ecossistemas empreendedores mais conectados, inclusivos e orientados para oportunidades concretas.\n\n' +
      'Empreender em Nacala. Crescer em Moçambique. Conectar para transformar.\nA participação é gratuita.',
    img: '/articles/feira-nacala.jpg',
  },
  {
    id: 'art-8',
    type: 'news',
    location: 'Angola',
    title: 'Clube das 100 Startups Angolanas alcança 100 inscrições!',
    date: '2026-12-08',
    desc:
      '🚀 100 STARTUPS. UMA COMUNIDADE. UM FUTURO A CONSTRUIR! 🇦🇴\n\n' +
      'O Clube das 100 Startups Angolanas já alcançou 100 inscrições! 🎉\n\n' +
      'São ideias, negócios e empreendedores que acreditam no poder da inovação e estão prontos para crescer, conectar-se e transformar o futuro.\n\n' +
      '🔥 A jornada está apenas a começar!',
    img: '/articles/100-startups-angolanas.jpg',
  },
  {
    id: 'art-7',
    type: 'news',
    location: 'Praça dos Heróis · Nacala, Moçambique',
    title: 'ABN apoia a Feira de Exposição de Serviços e Produtos em Nacala',
    date: '2026-09-13',
    desc:
      'A ABN – AfroBiz Network associa-se à Associação dos Empreendedores de Nacala (AEN) e à ODH – Organização dos Direitos Humanos nesta importante iniciativa de promoção do empreendedorismo e valorização dos negócios locais.\n\n' +
      'Data: 13 de Setembro de 2026\nLocal: Praça dos Heróis – Nacala\n\n' +
      'A Feira de Exposição de Serviços e Produtos pretende criar uma plataforma para que empreendedores, empreendedoras, recém-graduados e outros actores do sector empresarial possam apresentar os seus produtos, serviços, negócios e iniciativas ao público.\n\n' +
      'Mais do que uma feira, será um espaço para:\n' +
      '• Dar maior visibilidade aos negócios;\n' +
      '• Apresentar produtos e serviços;\n' +
      '• Conquistar novos clientes;\n' +
      '• Criar contactos e parcerias;\n' +
      '• Promover o empreendedorismo e o desenvolvimento económico local.\n\n' +
      'A ABN acredita que quando empreendedores se conectam, oportunidades são criadas e negócios podem crescer. Como parceira da iniciativa, a ABN – AfroBiz Network reafirma o seu compromisso com a construção de ecossistemas empreendedores mais conectados, inclusivos e orientados para oportunidades concretas.\n\n' +
      'Empreender em Nacala. Crescer em Moçambique. Conectar para transformar.\nA participação é gratuita.',
    img: '/articles/feira-nacala.jpg',
  },
  {
    id: 'art-8',
    type: 'news',
    location: 'Angola',
    title: 'Clube das 100 Startups Angolanas alcança 100 inscrições!',
    date: '2026-12-08',
    desc:
      '🚀 100 STARTUPS. UMA COMUNIDADE. UM FUTURO A CONSTRUIR! 🇦🇴\n\n' +
      'O Clube das 100 Startups Angolanas já alcançou 100 inscrições! 🎉\n\n' +
      'São ideias, negócios e empreendedores que acreditam no poder da inovação e estão prontos para crescer, conectar-se e transformar o futuro.\n\n' +
      '🔥 A jornada está apenas a começar!',
    img: '/articles/100-startups-angolanas.jpg',
  },
  {
    id: 'art-1',
    type: 'news',
    location: 'Moçambique',
    title: 'Ecossistema ABN fortalece conexão entre startups e universidades',
    date: '2026-06-02',
    desc: 'Os nossos programas de mentoria e embaixadores desempenham um papel fundamental na ligação entre o meio académico e o mercado, inspirando jovens a criar soluções inovadoras para os desafios reais de África.',
    img: '/imagens/img01.jpg',
  },
  {
    id: 'art-2',
    type: 'sucesso',
    location: 'Moçambique',
    title: 'Inovação limpa: energia inteligente para impulsionar negócios locais',
    date: '2026-08-25',
    desc: 'Empreendedores apoiados pelo ecossistema estão a desenvolver soluções de eficiência energética e economia circular, levando sustentabilidade e competitividade a pequenas empresas e comunidades rurais.',
    img: '/imagens/img02.jpg',
  },
  {
    id: 'art-3',
    type: 'comunicado',
    location: 'Geral (5 Países)',
    title: 'Summit ABN 2026 anunciado oficialmente com foco em investimento',
    date: '2026-09-16',
    desc: 'A AfroBiz Network anunciou as linhas estratégicas para o Summit ABN 2026, reunindo investidores internacionais, delegações dos cinco países de atuação e startups de alto potencial.',
    img: '/noticiadefautl.png',
  },
];

export const STATIC_PARTICIPANT_VOICES: StaticParticipantVoice[] = [
  {
    id: 'pv-1',
    name: 'Rosa Magure',
    location: 'Beira, Sofala · Moçambique',
    role: 'Estudante de Licenciatura em Gestão Ambiental e Desenvolvimento Comunitário · Chefe do Departamento Académico da AUSP – Sofala',
    image: '/participantes/rosa-magure.jpg',
    imagePosition: 'center 20%',
    paragraphs: [
      'Olá a todas! É um prazer fazer parte desta comunidade.',
      'O meu nome é Rosa Magure. Participo a partir da cidade da Beira, província de Sofala- Moçambique. Atualmente sou estudante de Licenciatura em Gestão Ambiental e Desenvolvimento Comunitário e Chefe do Departamento Académico da African Union Students Platform (AUSP) – Sofala. Neste momento, estou a desenvolver um projeto de negócio e encontro-me em busca de financiamento para a sua implementação. As minhas expectativas para este curso são adquirir conhecimentos práticos, fortalecer as minhas competências empreendedoras, aprender sobre gestão de negócios, criar parcerias e conhecer estratégias que me ajudem a transformar este projeto num empreendimento sustentável.',
      'Desejo sucesso e uma excelente aprendizagem para todas nós!',
    ],
  },
  {
    id: 'pv-2',
    name: 'Letícia Zingai Quembo Nhandiro',
    location: 'Pemba, Cabo Delgado · Moçambique',
    role: 'Estudante universitária e empreendedora',
    image: '/participantes/leticia-nhandiro.jpg',
    imagePosition: 'center 32%',
    paragraphs: [
      'Saudações!',
      'Letícia Zingai Quembo Nhandiro é meu nome; Sou Moçambicana residente na província de Cabo Delgado concretamente na cidade de Pemba;',
      'Estudante universitária, com pequenos negócios porém com grandes expectativas certa de que haverá mudanças significativas ao longo da formação.',
    ],
  },
  {
    id: 'pv-3',
    name: 'Ester Laura Gomes Nunda',
    location: 'Luanda · Angola',
    role: 'Palestrante e Professora de Oratória · Desenvolvimento Profissional · Estudante de Gestão Empresarial (IMEL)',
    image: '/participantes/ester-nunda.jpg',
    imagePosition: 'center 18%',
    paragraphs: [
      'Saudações de acordo com o horário.',
      'Meu nome é Ester Laura Gomes Nunda. Morada: Luanda, Angola. Área de atuação: Desenvolvimento Profissional.',
      'Palestrante e Professora de Oratória. Estudante do Instituto Médio de Economia de Luanda - IMEL, 12ª classe, Curso de Gestão Empresarial.',
    ],
  },
  {
    id: 'pv-4',
    name: 'Bélcia Da Fiana Jaime Nhantumbo',
    location: 'Quelimane · Moçambique',
    role: 'Bióloga Marinha · Mestranda em Pescarias Sustentáveis · Fundadora da GreenLoop',
    image: '/participantes/belcia-nhantumbo.jpg',
    imagePosition: 'center 45%',
    paragraphs: [
      'Cordiais saudações Prezados.',
      'É um prazer enorme poder fazer parte deste grupo, e endereço os meus agradecimentos pela oportunidade.',
      'Respondo pelo nome de Bélcia Da Fiana Jaime Nhantumbo, natural de Moçambique, me encontro agora na cidade de Quelimane. Sou Bióloga Marinha, estudante de mestrado em Pescarias Sustentáveis, e fundadora da empresa GreenLoop, que actua principalmente na área de produção cíclica de frangos de corte, galinhas poedeiras para a produção de ovos, peixe tilápia do Nilo, e hortas de primeira necessidade.',
    ],
  },
  {
    id: 'pv-5',
    name: 'Cristina Dias Lohenda',
    location: 'Angola',
    role: 'Estudante universitária · Professora · Empreendedora em formação',
    image: '/participantes/cristina-lohenda.jpg',
    imagePosition: 'center 15%',
    paragraphs: [
      'Localização: Angola. Sou estudante universitário. Sou professora. E pretendo iniciar um negócio!',
      'A expectativa para este curso é poder aprender mais sobre empreendimentos, vendas, marketing e muito mais.',
    ],
  },
  {
    id: 'pv-6',
    name: 'Polyana Polana',
    location: 'Cidade de Maputo · Moçambique',
    role: 'Gestora de Projectos em Energias Renováveis · Fundadora (Plataforma Integrada de Gestão)',
    image: '/participantes/polyana-polana.jpg',
    imagePosition: 'center 25%',
    paragraphs: [
      'Cumprimentos a todos.',
      'Sou Polyana Polana, Moçambicana residente na Cidade de Maputo e trabalho como Gestora de Projectos na indústria de Energias Renováveis.',
      'Estou agora a criar um negócio para implementação de uma plataforma integrada de gestão de empresas em empresas nos diversos ramos em Moçambique mas com foco no mercado Europeu onde vi que existe uma necessidade da experiência que adquiri nessa plataforma.',
      'Estou aqui porque pretendo conhecer a linguagem e o ambiente do empreendedorismo, como se faz marketing e vendas (nunca trabalhei orientada a clientes externos à organização) e como fazer a manutenção do negócio para posterior escalabilidade. Muito obrigada.',
    ],
  },
  {
    id: 'pv-7',
    name: 'Rosa Nguvulo da Silva',
    location: 'Setúbal · Portugal (Angolana)',
    role: 'Estudante na área de Ciências e Tecnologia · Futura empreendedora',
    image: '/participantes/rosa-da-silva.jpg',
    imagePosition: 'center 25%',
    paragraphs: [
      'Tenho 17 anos. Sou Angolana residente em Portugal, propriamente em Setúbal.',
      'Sou estudante, estou a me formar na área de ciências e tecnologia. Tenho objetivo de me tornar uma empreendedora, com este curso tenho como objetivo desenvolver habilidades.',
    ],
  },
  {
    id: 'pv-8',
    name: 'Nsimba Simão',
    location: 'Angola',
    role: 'Assistente de Vendas · Empreendedora',
    image: '/participantes/nsimba-simao.jpg',
    imagePosition: 'center 30%',
    paragraphs: [
      'Saudações, caríssimos.',
      'Sou Assistente de Vendas e empreendedora, residente em Angola.',
      'Estou disponível para adquirir conhecimento e me tornar cada vez melhor como profissional. Obrigada ☺️',
    ],
  },
  {
    id: 'pv-9',
    name: 'Isabel Assane Assuate',
    location: 'Angoche · Moçambique',
    role: 'Empreendedora',
    image: '/participantes/isabel-assuate.jpg',
    imagePosition: 'center 12%',
    paragraphs: [
      'Cordiais saudações,',
      'Respondo pelo nome de Isabel Assane Assuate de 30 anos de idade; residente em Moçambique, concretamente no distrito de Angoche, já tive experiência como empreendedora.',
      'Me inscrevo no curso para adquirir mais conhecimento e desenvolver habilidades para pôr em prática no meu dia-a-dia.',
    ],
  },
  {
    id: 'pv-10',
    name: 'Lívia Maundera',
    location: 'Beira, Macurungo · Moçambique',
    role: 'Empreendedora em formação',
    image: '/participantes/livia-maundera.jpg',
    imagePosition: 'center 25%',
    paragraphs: [
      'Bom dia.',
      'Me chamo Lívia Maundera de 22 anos, residente em Moçambique, concretamente na cidade da Beira, bairro do Macurungo, tenho trabalhado com meus pais mas pretendo abrir meu próprio negócio.',
      'Me inscrevo no curso para aprimorar minhas habilidades na área de empreendedorismo.',
    ],
  },
  {
    id: 'pv-11',
    name: 'Yasmeen Chabane',
    role: 'Activista social · Empreendedora (Produção de Salgados)',
    image: '/participantes/yasmeen-chabane.jpg',
    imagePosition: 'center 24%',
    paragraphs: [
      'Saudações.',
      'Chamo-me Yasmeen Chabane. Activista social.',
      'Faço salgados, e tenho objectivo de me tornar uma grande empreendedora. Me inscrevi para obter mais conhecimento e aprender o quanto eu puder.',
    ],
  },
  {
    id: 'pv-12',
    name: 'Arnalda Chamusse',
    location: 'Cidade de Maputo · Moçambique',
    role: 'Estudante universitária · Empreendedora (Artesanato)',
    image: '/participantes/arnalda-chamusse.jpg',
    imagePosition: 'center 10%',
    paragraphs: [
      'Bom dia a todos.',
      'O meu nome é Arnalda Chamusse. Sou estudante universitária e resido em Moçambique concretamente na Cidade de Maputo e, atualmente, também atuo na área do artesanato, onde desenvolvo e comercializo produtos feitos à mão.',
      'As minhas expectativas em relação a este curso são adquirir conhecimentos e competências que me ajudem a alavancar o meu negócio, aprendendo a gerir de forma mais eficiente os recursos e os meios que tenho disponíveis. Espero que este curso me permita melhorar a organização do meu empreendimento, atrair mais clientes e contribuir para o crescimento sustentável do meu negócio.',
      'Agradeço a oportunidade de fazer parte desta formação e estou motivada para aprender e colocar em prática tudo o que for ensinado.',
    ],
  },
  {
    id: 'pv-13',
    name: 'Adama Baldé',
    location: 'Guiné-Bissau',
    role: 'Desenvolvimento Comunitário · Formadora em Empreendedorismo & Educação Financeira · Empreendedora',
    image: '/participantes/adama-balde.jpg',
    imagePosition: 'center 24%',
    paragraphs: [
      'Olá a todas e todos!',
      'Sou Adama Baldé, da Guiné-Bissau. Trabalho na área de desenvolvimento comunitário, com experiência no empoderamento económico das mulheres, gestão de grupos de poupança e crédito, atribuição de subvenções para pequenos negócios e formação em empreendedorismo, gestão de negócios e educação financeira.',
      'Recentemente, iniciei também o meu próprio negócio, pois acredito que empreender é uma forma de transformar vidas e criar oportunidades.',
      'É um prazer fazer parte deste grupo. Espero aprender com as vossas experiências, partilhar conhecimentos e construir boas parcerias.',
    ],
  },
  {
    id: 'pv-14',
    name: 'Claudina Mambamba Cafeté',
    location: 'Guiné-Bissau',
    role: 'Fundadora da ConectaSaúde · Soluções Digitais para a Saúde',
    image: '/participantes/claudina-cafete.jpg',
    imagePosition: 'center 30%',
    paragraphs: [
      'Oi! Que energia boa ver tantas mulheres unidas para empreender e transformar.',
      'Eu sou a Claudina Mambamba Cafeté, falo da Guiné-Bissau e sou a mente por trás do ConectaSaúde. O meu negócio nasceu do desejo de otimizar a gestão de dados na saúde, trazendo soluções digitais para quem está na linha de frente do atendimento.',
      'Decidi fazer este curso para aprender a gerir o projeto de forma ainda mais sustentável e, claro, para construir uma rede de apoio forte com vocês. Afinal, quando uma mulher avança, ela puxa as outras!',
      'Desejo muito sucesso para cada uma de nós nesta caminhada. Vamos nos conectar?',
    ],
  },
  {
    id: 'pv-15',
    name: 'Maimuna Djalo',
    location: 'Guiné-Bissau',
    role: 'Ex-bancária · Empreendedora (Vendas e Distribuição de Produtos Locais)',
    image: '/participantes/maimuna-djalo.jpg',
    imagePosition: 'center 22%',
    paragraphs: [
      'Saudações.',
      'O meu nome é Maimuna Djalo, da Guiné-Bissau. Ex-bancária que trocou a segurança das grandes instituições pela paixão de empreender.',
      'Tenho uma empresa de vendas e distribuição dos produtos produzidos e transformados localmente, em parceria com diferentes agro-processadores.',
    ],
  },
  {
    id: 'pv-16',
    name: 'Ucaia Assane',
    location: 'Moçambique',
    role: 'Optometrista · Empreendedora (Óptica & Confeitaria)',
    image: '/participantes/ucaia-assane.jpg',
    imagePosition: 'center 30%',
    paragraphs: [
      'Olá rede, respondo pelo nome de Ucaia Assane, Moçambicana, Optometrista e trabalho numa óptica exercendo a minha função que é atender pacientes com problemas de visão.',
      'Sou empreendedora há bastante tempo, porém tratava-se apenas de empreender para sobreviver. Sonho em ter minha própria empresa no ramo da óptica, e sou apaixonada em confeitaria.',
      'Espero adquirir as ferramentas necessárias para alavancar os meus passos na área na qual penso em empreender.',
    ],
  },
  {
    id: 'pv-17',
    name: 'Rosa da Aliança Benedito dos Santos',
    location: 'Manica · Moçambique',
    role: 'Jovem empreendedora · Empresa Agrícola (Sementes, Assistência Técnica & Sustentabilidade)',
    image: '/participantes/rosa-santos.jpg',
    imagePosition: 'center 25%',
    paragraphs: [
      'Saudações a todas mulheres visionárias.',
      'Eu chamo-me Rosa da Aliança Benedito dos Santos, sou de Moçambique, província de Manica.',
      'Sou uma jovem empreendedora, com uma pequena empresa já registada. É uma empresa Agrícola, em venda de sementes de qualidade, comercialização, assistência técnica agrícola e facilitação ao mercado; sou amiga do meio ambiente, por isso apoio as práticas agrícolas sustentáveis.',
      'Espero criar conexões, parcerias a longo prazo e aprender de cada uma de vocês. Acredito que com este curso irei aprender mais sobre como gerir uma empresa, afinal o aprendizado deve ser contínuo. Estou ansiosa para o início das aulas. Muito obrigada.',
    ],
  },
  {
    id: 'pv-18',
    name: 'Anália Valdimar Cutana',
    location: 'Maputo · Moçambique',
    role: 'Técnica de Recursos Humanos · Licencianda em Relações Públicas',
    image: '/participantes/analia-cutana.jpg',
    imagePosition: 'center 30%',
    paragraphs: [
      'Boa noite, meu nome é Anália Valdimar Cutana, vivo em Moçambique / Maputo, sou Técnica de Recursos Humanos e Licencianda em Relações Públicas (2º ano), actualmente sem negócio.',
      'Minha expectativa é ter conhecimento de como fazer um bom marketing, saber lidar com negócios grandes/empresas grandes e ter a capacidade de desenvolvimento e fazer crescer mulheres empreendedoras.',
    ],
  },
  {
    id: 'pv-19',
    name: "N'damese Na Cia",
    location: 'Guiné-Bissau',
    role: 'Empreendedora em formação · Estruturação de Projetos',
    image: '/participantes/ndamese-na-cia.jpg',
    imagePosition: 'center 22%',
    paragraphs: [
      "Olá pessoal, sou N'damese Na Cia.",
      'Sou de Guiné-Bissau e estou aqui para aprender, crescer e trocar ideias com vocês.',
      'Meu objectivo nesse curso é aprender a estruturar melhor meus projetos e transformar meu propósito em negócio.',
    ],
  },
  {
    id: 'pv-20',
    name: 'Suraia Estevão Nanema',
    location: 'Guiné-Bissau',
    role: 'Empreendedora em formação',
    image: '/participantes/suraia-nanema.jpg',
    imagePosition: 'center 24%',
    paragraphs: [
      'Oi família, sou Suraia Estevão Nanema. Vivo em Guiné-Bissau.',
      'Entrei nesse curso porque acredito que empreender é ajustar e melhorar. Tou aqui para aprender com vocês e partilhar minhas ideias.',
    ],
  },
  {
    id: 'pv-16',
    name: 'Ucaia Assane',
    location: 'Moçambique',
    role: 'Optometrista · Empreendedora (Óptica & Confeitaria)',
    image: '/participantes/ucaia-assane.jpg',
    imagePosition: 'center 30%',
    paragraphs: [
      'Olá rede, respondo pelo nome de Ucaia Assane, Moçambicana, Optometrista e trabalho numa óptica exercendo a minha função que é atender pacientes com problemas de visão.',
      'Sou empreendedora há bastante tempo, porém tratava-se apenas de empreender para sobreviver. Sonho em ter minha própria empresa no ramo da óptica, e sou apaixonada em confeitaria.',
      'Espero adquirir as ferramentas necessárias para alavancar os meus passos na área na qual penso em empreender.',
    ],
  },
  {
    id: 'pv-17',
    name: 'Rosa da Aliança Benedito dos Santos',
    location: 'Manica · Moçambique',
    role: 'Jovem empreendedora · Empresa Agrícola (Sementes, Assistência Técnica & Sustentabilidade)',
    image: '/participantes/rosa-santos.jpg',
    imagePosition: 'center 25%',
    paragraphs: [
      'Saudações a todas mulheres visionárias.',
      'Eu chamo-me Rosa da Aliança Benedito dos Santos, sou de Moçambique, província de Manica.',
      'Sou uma jovem empreendedora, com uma pequena empresa já registada. É uma empresa Agrícola, em venda de sementes de qualidade, comercialização, assistência técnica agrícola e facilitação ao mercado; sou amiga do meio ambiente, por isso apoio as práticas agrícolas sustentáveis.',
      'Espero criar conexões, parcerias a longo prazo e aprender de cada uma de vocês. Acredito que com este curso irei aprender mais sobre como gerir uma empresa, afinal o aprendizado deve ser contínuo. Estou ansiosa para o início das aulas. Muito obrigada.',
    ],
  },
  {
    id: 'pv-18',
    name: 'Anália Valdimar Cutana',
    location: 'Maputo · Moçambique',
    role: 'Técnica de Recursos Humanos · Licencianda em Relações Públicas',
    image: '/participantes/analia-cutana.jpg',
    imagePosition: 'center 30%',
    paragraphs: [
      'Boa noite, meu nome é Anália Valdimar Cutana, vivo em Moçambique / Maputo, sou Técnica de Recursos Humanos e Licencianda em Relações Públicas (2º ano), actualmente sem negócio.',
      'Minha expectativa é ter conhecimento de como fazer um bom marketing, saber lidar com negócios grandes/empresas grandes e ter a capacidade de desenvolvimento e fazer crescer mulheres empreendedoras.',
    ],
  },
  {
    id: 'pv-19',
    name: "N'damese Na Cia",
    location: 'Guiné-Bissau',
    role: 'Empreendedora em formação · Estruturação de Projetos',
    image: '/participantes/ndamese-na-cia.jpg',
    imagePosition: 'center 22%',
    paragraphs: [
      "Olá pessoal, sou N'damese Na Cia.",
      'Sou de Guiné-Bissau e estou aqui para aprender, crescer e trocar ideias com vocês.',
      'Meu objectivo nesse curso é aprender a estruturar melhor meus projetos e transformar meu propósito em negócio.',
    ],
  },
  {
    id: 'pv-20',
    name: 'Suraia Estevão Nanema',
    location: 'Guiné-Bissau',
    role: 'Empreendedora em formação',
    image: '/participantes/suraia-nanema.jpg',
    imagePosition: 'center 24%',
    paragraphs: [
      'Oi família, sou Suraia Estevão Nanema. Vivo em Guiné-Bissau.',
      'Entrei nesse curso porque acredito que empreender é ajustar e melhorar. Tou aqui para aprender com vocês e partilhar minhas ideias.',
    ],
  },
  {
    id: 'pv-21',
    name: 'Mariana da Amina Abel (Rihana)',
    location: 'Nampula · Moçambique',
    role: 'Promotora de Produtos · Empreendedora',
    image: '/participantes/mariana-abel.jpg',
    imagePosition: 'center 28%',
    paragraphs: [
      'Boa noite! Chamo-me Mariana da Amina Abel, e sou conhecida como Rihana. Sou natural de Nampula e cresci em Nampula.',
      'Tenho experiência de promover produtos e já trabalhei com 3 empresas; faço negócio com a minha mãe, e estou interessada nesse curso para ter mais capacidade para alcançar os meus objetivos.',
    ],
  },
  {
    id: 'pv-22',
    name: 'Olga Elizeth Tomás Manuel',
    role: 'Formada em Gestão de Empresas · Empreendedora na área da Moda',
    image: '/participantes/olga-manuel.jpg',
    imagePosition: 'center 15%',
    paragraphs: [
      'Saudações.',
      'Eu sou a Olga Elizeth Tomás Manuel, formada em Gestão de Empresas. Sou empreendedora na área da moda.',
      'Ajudo mulheres a resgatarem a sua auto estima por meio das peças 👗🥻 feitas por mim. 🪡',
    ],
  },
];

export const STATIC_WOMEN_COURSE_CARDS: StaticWomenCourseCard[] = [
  {
    id: 'wc-1',
    name: 'Maimuna Djalo',
    country: 'Guiné-Bissau',
    image: '/mulheres-empreendem/maimuna-djalo.jpg',
  },
  {
    id: 'wc-2',
    name: 'Claudina Mambamba Cafeté',
    country: 'Guiné-Bissau',
    image: '/mulheres-empreendem/claudina-cafete.jpg',
  },
  {
    id: 'wc-3',
    name: 'Adama Baldé',
    country: 'Guiné-Bissau',
    image: '/mulheres-empreendem/adama-balde.jpg',
  },
  {
    id: 'wc-4',
    name: 'Rosa Nguvulo da Silva',
    country: 'Portugal (Angola)',
    image: '/mulheres-empreendem/rosa-da-silva.jpg',
  },
  {
    id: 'wc-5',
    name: 'Nsimba Simão',
    country: 'Angola',
    image: '/mulheres-empreendem/nsimba-simao.jpg',
  },
];

export const STATIC_TEAM: StaticTeamMember[] = [
  {
    id: 't0',
    name: 'Culpa Francisco Xavier Lissamo',
    role: 'Presidente e Fundador',
    department: 'Presidência & Conselho de Administração',
    expertise: ['Liderança Africana', 'Posicionamento Estratégico', 'Desenvolvimento de Ecossistemas'],
    image: '/especialistas/Culpa Francisco.jpg',
  },
  {
    id: 't1',
    name: 'Leonel Sapite',
    role: 'Director de Programas',
    department: 'Direcção de Programas, Incubação e Sustentabilidade',
    expertise: ['Desenvolvimento Comunitário', 'Empreendedorismo', 'Direitos Humanos'],
    image: '/especialistas/Leonel Sapite.jpg',
  },
  {
    id: 't2',
    name: 'Josina Aurora Nhantumbo',
    role: 'Directora Adjunta de Programas',
    department: 'Direcção de Programas, Incubação e Sustentabilidade',
    expertise: ['Igualdade de Género', 'Inclusão Social', 'Empoderamento Económico'],
    image: '/especialistas/Josina Aurora Nhantumbo.png',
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
    image: '/especialistas/Afonso Domingos.jpg',
  },
  {
    id: 't5',
    name: 'Lizi Cristina Mulambo',
    role: 'Directora de Administração, Finanças e RH',
    department: 'Direcção de Administração, Finanças e RH',
    expertise: ['Gestão Financeira', 'Recursos Humanos', 'Compliance'],
    image: '/especialistas/Lizi Cristina Mulambo.jpg',
  },
  {
    id: 't6',
    name: 'Nádya Cristina Domingos Cosmo',
    role: 'Directora de Investimentos e Parcerias',
    department: 'Direcção de Investimentos e Parcerias',
    expertise: ['Mobilização de Investimentos', 'Parcerias Estratégicas'],
    image: '/especialistas/Nádya Cristina Cosmo.png',
  },
  {
    id: 't7',
    name: 'Gabriel Armindo',
    role: 'Director de MEAL',
    department: 'Direcção de Monitoria, Avaliação e Aprendizagem',
    expertise: ['MEAL', 'Monitoria e Avaliação', 'Power BI'],
    image: '/especialistas/Gabriel Armingo.jpg',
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
