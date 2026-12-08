'use client';

import { useState } from 'react';
import styles from './Services.module.css';
import { STATIC_CONFIG } from '@/data/staticData';

interface CompanyService {
  id: string;
  title: string;
  description: string;
  featured?: boolean;
  badge?: string;
  previewTitle?: string;
  previewCaption?: string;
  priceText?: string;
  priceRows?: { label: string; value: string }[];
  ctaLabel: string;
}

const COMPANY_SERVICES: CompanyService[] = [
  {
    id: 'cs-1',
    featured: true,
    badge: 'Oferta de entrada',
    title: 'Criação de site e portfólio',
    description:
      'Grátis nos primeiros 4 meses. Alojamento, domínio, manutenção e SEO básico incluídos.',
    previewTitle: 'Marca, website e redes sociais',
    previewCaption: 'Identidade digital pronta para desktop e mobile com SEO básico.',
    ctaLabel: 'Solicitar',
  },
  {
    id: 'cs-2',
    title: 'Mentoria estratégica e preparação de pitch',
    description:
      'Sessões com especialistas antes de falar com bancos, clientes grandes ou investidores.',
    previewTitle: 'Academia & Preparação ABN',
    previewCaption: 'Diagnóstico financeiro, deck executivo e ensaio de apresentação.',
    priceText: 'Preço sob consulta',
    ctaLabel: 'Solicitar',
  },
  {
    id: 'cs-3',
    title: 'Gestão de redes sociais e marca',
    description: 'Identidade, gestão das páginas e relatório mensal com métricas.',
    previewTitle: 'Painéis & Relatórios de Crescimento',
    previewCaption: 'Calendário editorial, design e indicadores mensais de desempenho.',
    priceText: '15.000 MT por mês',
    ctaLabel: 'Solicitar',
  },
  {
    id: 'cs-4',
    title: 'Formação para a sua equipa',
    description:
      'Curso de Planeamento Estratégico e Gestão e bilhetes de grupo para o Business Leaders Connect.',
    priceRows: [
      { label: 'Curso · pequena / média / grande', value: '1.000 / 1.500 / 2.000 MT' },
      { label: 'Business Leaders Connect · 10 pessoas', value: '200 MT cada' },
    ],
    ctaLabel: 'Inscrever a equipa',
  },
  {
    id: 'cs-5',
    title: 'Especialista dentro da sua empresa',
    description:
      'Um consultor dedicado por um período, uma equipa por projecto ou sessões pontuais. Gestão, finanças, tecnologia e IA, marketing, jurídico, dados e MEAL, RH e captação de investimento.',
    priceText: 'Proposta à medida',
    ctaLabel: 'Pedir especialista',
  },
  {
    id: 'cs-6',
    title: 'Planos de negócio, estudos e candidaturas',
    description:
      'Estudos de viabilidade e de mercado, planos de negócio, desenho de projectos e candidaturas a fundos e investidores.',
    priceText: 'Proposta à medida',
    ctaLabel: 'Pedir proposta',
  },
];

const ALSO_DO = [
  'Incubação e aceleração',
  'Consultoria técnica e científica',
  'Planos de negócio e estudos',
  'Legalização de empresas',
  'Contabilidade e fiscalidade',
  'Tecnologia, IA e automação',
  'Captação de financiamento',
  'Projectos, MEAL e relatórios',
  'Sustentabilidade e ESG',
  'Eventos e comunicação',
];

export default function Services() {
  const [selectedService, setSelectedService] = useState<CompanyService | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    description: '',
  });

  const handleRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedService) return;
    const text = `Olá ABN! Gostaria de solicitar *${selectedService.title}*.\n\n*Nome:* ${formData.name}\n*Email:* ${formData.email}\n*Contacto:* ${formData.phone}\n*Empresa:* ${formData.company || 'N/A'}\n*Detalhes:* ${formData.description}`;
    window.open(
      `https://wa.me/${STATIC_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer',
    );
    setSelectedService(null);
  };

  return (
    <section className={styles.section} id="marketplace">
      <div className={styles.container}>
        <div className={styles.header}>
          <p className={styles.eyebrow}>PARA EMPRESAS</p>
          <h2 className={styles.title}>Serviços para empresas, PMEs e instituições</h2>
          <p className={styles.subtitle}>
            Começamos com um diagnóstico, fazemos uma proposta à medida e acompanhamos os resultados.
          </p>
        </div>

        <div className={styles.grid}>
          {COMPANY_SERVICES.map((service) => (
            <article
              key={service.id}
              className={`${styles.card} ${service.featured ? styles.cardFeatured : ''}`}
            >
              <div>
                {service.previewTitle && (
                  <div className={styles.previewBox}>
                    <p className={styles.previewTitle}>{service.previewTitle}</p>
                    <p className={styles.previewCaption}>{service.previewCaption}</p>
                  </div>
                )}

                {service.badge && <span className={styles.badgeFeatured}>{service.badge}</span>}
                <h3 className={styles.cardTitle}>{service.title}</h3>
                <p className={styles.cardDesc}>{service.description}</p>
              </div>

              <div>
                {service.priceText && <p className={styles.priceNote}>{service.priceText}</p>}
                {service.priceRows && (
                  <div className={styles.priceRows}>
                    {service.priceRows.map((row) => (
                      <div key={row.label} className={styles.priceRow}>
                        <span className={styles.priceLabel}>{row.label}</span>
                        <span className={styles.priceValue}>{row.value}</span>
                      </div>
                    ))}
                  </div>
                )}

                <button
                  type="button"
                  className={service.featured ? styles.btnGold : styles.btnForest}
                  onClick={() => setSelectedService(service)}
                >
                  {service.ctaLabel}
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className={styles.alsoSection}>
          <p className={styles.alsoLabel}>TAMBÉM FAZEMOS</p>
          <div className={styles.alsoPills}>
            {ALSO_DO.map((item) => (
              <span key={item} className={styles.alsoPill}>
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>

      {selectedService && (
        <div className={styles.modalOverlay} onClick={() => setSelectedService(null)}>
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className={styles.closeBtn}
              onClick={() => setSelectedService(null)}
              aria-label="Fechar"
            >
              &times;
            </button>
            <h3 className={styles.modalTitle}>Solicitar Serviço</h3>
            <p className={styles.modalSubtitle}>
              Serviço escolhido: <strong>{selectedService.title}</strong>
            </p>

            <form className={styles.modalForm} onSubmit={handleRequest}>
              <input
                type="text"
                required
                placeholder="Nome completo *"
                className={styles.modalInput}
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
              <input
                type="email"
                required
                placeholder="Email *"
                className={styles.modalInput}
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
              <input
                type="tel"
                required
                placeholder="WhatsApp / Telefone *"
                className={styles.modalInput}
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
              <input
                type="text"
                placeholder="Empresa / Instituição"
                className={styles.modalInput}
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
              />
              <textarea
                rows={3}
                placeholder="Conte-nos brevemente o que procura..."
                className={styles.modalTextarea}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
              <button type="submit" className={styles.btnForest}>
                Enviar pedido via WhatsApp
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
