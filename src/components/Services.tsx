'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import styles from './Services.module.css';
import { useLanguage } from '@/lib/LanguageContext';
import { STATIC_SERVICES, STATIC_CONFIG, StaticService } from '@/data/staticData';

export default function Services() {
  const { t } = useLanguage();
  const [selectedService, setSelectedService] = useState<StaticService | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    description: '',
    timeline: 'Imediato'
  });
  const [step, setStep] = useState(1);
  const [sent, setSent] = useState(false);

  const closeModal = () => {
    setSelectedService(null);
    setStep(1);
    setSent(false);
  };

  const handleRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedService) return;
    const text = `Olá ABN! Gostaria de solicitar o serviço *${selectedService.name}* (${selectedService.price}).\n\n*Nome:* ${formData.name}\n*Email:* ${formData.email}\n*Contacto:* ${formData.phone}\n*Empresa:* ${formData.company || 'N/A'}\n*Início:* ${formData.timeline}\n*Detalhes:* ${formData.description}`;
    window.open(`https://wa.me/${STATIC_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
    setSent(true);
  };

  return (
    <section className={styles.section} id="marketplace">
      <div className={styles.container}>
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className={styles.badge}>{t.services.badge}</span>
          <h2 className={styles.title}>{t.services.title}</h2>
          <p className={styles.subtitle}>{t.services.subtitle}</p>
        </motion.div>

        <div className={styles.grid}>
          {STATIC_SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              className={styles.card}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className={styles.cardHeader}>
                <span className={styles.category}>{service.category}</span>
                <div className={styles.statusIndicator}>
                  <span className={styles.dot}></span>
                </div>
              </div>
              <h3 className={styles.serviceName}>{service.name}</h3>
              <p className={styles.description}>{service.description}</p>
              <div className={styles.footer}>
                <div className={styles.priceTag}>
                  <span className={styles.priceLabel}>Investimento</span>
                  <span className={styles.price}>{service.price}</span>
                </div>
                <button className={styles.btn} onClick={() => setSelectedService(service)}>
                  {t.services.request}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {selectedService && (
        <div className={styles.modalOverlay} onClick={closeModal}>
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <button className={styles.closeBtn} onClick={closeModal}>&times;</button>
            <h3 className={styles.modalTitle}>Solicitar Serviço</h3>
            <p className={styles.modalSubtitle}>Serviço escolhido: <strong>{selectedService.name}</strong></p>

            {sent ? (
              <div className={styles.successMessage}>
                <h4>Solicitação preparada!</h4>
                <p>Abrimos o WhatsApp oficial da ABN com os detalhes do seu pedido. Também pode enviar por e-mail para {STATIC_CONFIG.email}.</p>
                <button className={styles.successCloseBtn} onClick={closeModal}>Fechar</button>
              </div>
            ) : (
              <div>
                <div className={styles.stepIndicator}>
                  <span className={step === 1 ? styles.activeStep : ''}>1. Contacto</span>
                  <span className={styles.stepLine}></span>
                  <span className={step === 2 ? styles.activeStep : ''}>2. Projeto</span>
                </div>

                {step === 1 ? (
                  <div className={styles.modalForm}>
                    <div className={styles.formGroup}>
                      <label>Nome Completo *</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                        placeholder="O seu nome completo"
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label>Email Principal *</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                        placeholder="O seu email principal"
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label>WhatsApp / Telefone *</label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={e => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="Ex: +258 84 123 4567"
                      />
                    </div>
                    <button
                      type="button"
                      className="btn-primary"
                      onClick={() => {
                        if (!formData.name || !formData.email || !formData.phone) {
                          alert('Por favor, preencha todos os campos obrigatórios.');
                          return;
                        }
                        setStep(2);
                      }}
                      style={{ width: '100%', marginTop: '1rem' }}
                    >
                      Seguinte &rarr;
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleRequest} className={styles.modalForm}>
                    <div className={styles.formGroup}>
                      <label>Nome da Empresa / Ideia (Opcional)</label>
                      <input
                        type="text"
                        value={formData.company}
                        onChange={e => setFormData({ ...formData, company: e.target.value })}
                        placeholder="Nome da sua startup ou ideia"
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label>Expectativa de Início *</label>
                      <select
                        value={formData.timeline}
                        onChange={e => setFormData({ ...formData, timeline: e.target.value })}
                        className={styles.selectInput}
                      >
                        <option value="Imediato">Imediato</option>
                        <option value="Em 15 dias">Em 15 dias</option>
                        <option value="Em 30 dias">Em 30 dias</option>
                        <option value="Apenas a sondar">Apenas a sondar</option>
                      </select>
                    </div>
                    <div className={styles.formGroup}>
                      <label>Fale-nos mais sobre a sua necessidade *</label>
                      <textarea
                        required
                        rows={4}
                        value={formData.description}
                        onChange={e => setFormData({ ...formData, description: e.target.value })}
                        placeholder="Descreva o que espera deste serviço..."
                      />
                    </div>
                    <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                      <button type="button" className="btn-outline" onClick={() => setStep(1)} style={{ flex: 1 }}>
                        Voltar
                      </button>
                      <button type="submit" className="btn-primary" style={{ flex: 2 }}>
                        Enviar via WhatsApp
                      </button>
                    </div>
                  </form>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
