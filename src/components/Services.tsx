'use client';

import { useState } from 'react';
import styles from './Services.module.css';
import { useSiteContent } from '@/lib/ContentContext';
import type { CompanyServiceItem } from '@/types/siteContent';

export default function Services() {
  const { content } = useSiteContent();
  const { forCompanies, config } = content;
  const [selectedService, setSelectedService] = useState<CompanyServiceItem | null>(null);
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
      `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer',
    );
    setSelectedService(null);
  };

  return (
    <section className={styles.section} id="marketplace">
      <div className={styles.container}>
        <div className={styles.header}>
          <p className={styles.eyebrow}>{forCompanies.eyebrow}</p>
          <h2 className={styles.title}>{forCompanies.title}</h2>
          <p className={styles.subtitle}>{forCompanies.subtitle}</p>
        </div>

        <div className={styles.grid}>
          {forCompanies.services.map((service) => (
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
                    {service.priceRows.map((row, idx) => (
                      <div key={`${row.label}-${idx}`} className={styles.priceRow}>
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
          <p className={styles.alsoLabel}>{forCompanies.alsoLabel}</p>
          <div className={styles.alsoPills}>
            {forCompanies.alsoItems.map((item, idx) => (
              <span key={`${item}-${idx}`} className={styles.alsoPill}>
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
