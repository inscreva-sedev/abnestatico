'use client';

import React from 'react';
import { Plus } from 'lucide-react';
import type { SiteContent } from '@/types/siteContent';
import type { PendingUpload } from '@/lib/ContentContext';
import {
  ArrayItemCard,
  ImageField,
  PdfField,
  SelectField,
  StringListEditor,
  TextAreaField,
  TextField,
  moveArrayItem,
} from './AdminFields';
import styles from '@/app/admin/admin.module.css';

interface EditorProps {
  content: SiteContent;
  onChange: (next: SiteContent) => void;
  registerUpload: (upload: PendingUpload) => void;
}

export function ConfigEditor({ content, onChange }: EditorProps) {
  const { config, navbar, contact, footer } = content;
  const updateConfig = (patch: Partial<SiteContent['config']>) =>
    onChange({ ...content, config: { ...config, ...patch } });

  return (
    <>
      <div className={styles.sectionHeader}>
        <div>
          <h2 className={styles.sectionTitle}>Configurações Gerais, Contacto & Rodapé</h2>
          <p className={styles.sectionHint}>Número WhatsApp, email, endereço, dados fiscais, links sociais e formulário.</p>
        </div>
      </div>

      <div className={styles.card}>
        <div className={styles.cardTitleRow}>
          <h3 className={styles.cardHeading}>Identidade e Contactos</h3>
        </div>
        <div className={styles.grid2}>
          <TextField label="WhatsApp (só dígitos)" value={config.whatsappNumber} onChange={(v) => updateConfig({ whatsappNumber: v })} />
          <TextField label="WhatsApp (formato visível)" value={config.whatsappDisplay} onChange={(v) => updateConfig({ whatsappDisplay: v })} />
          <TextField label="Email Oficial" value={config.email} onChange={(v) => updateConfig({ email: v })} />
          <TextField label="Nome da Entidade Legal" value={config.entityName} onChange={(v) => updateConfig({ entityName: v })} />
          <TextField label="NUEL" value={config.nuel} onChange={(v) => updateConfig({ nuel: v })} />
          <TextField label="NUIT" value={config.nuit} onChange={(v) => updateConfig({ nuit: v })} />
          <TextField label="Endereço curto (Barra topo)" value={navbar.topLocation} onChange={(v) => onChange({ ...content, navbar: { ...navbar, topLocation: v } })} />
          <TextField label="Sede / País" value={config.headquarters} onChange={(v) => updateConfig({ headquarters: v })} />
        </div>
        <div className={styles.grid2}>
          <TextField label="URL Facebook" value={config.facebookUrl} onChange={(v) => updateConfig({ facebookUrl: v })} />
          <TextField label="URL Instagram" value={config.instagramUrl} onChange={(v) => updateConfig({ instagramUrl: v })} />
          <TextField label="URL LinkedIn" value={config.linkedinUrl} onChange={(v) => updateConfig({ linkedinUrl: v })} />
          <TextField label="URL YouTube" value={config.youtubeUrl} onChange={(v) => updateConfig({ youtubeUrl: v })} />
        </div>
      </div>

      <div className={styles.card}>
        <div className={styles.cardTitleRow}>
          <h3 className={styles.cardHeading}>Secção Fale Connosco & Rodapé</h3>
        </div>
        <div className={styles.grid2}>
          <TextField label="Subtítulo Fale Connosco" value={contact.eyebrow} onChange={(v) => onChange({ ...content, contact: { ...contact, eyebrow: v } })} />
          <TextField label="Título Principal Contacto" value={contact.title} onChange={(v) => onChange({ ...content, contact: { ...contact, title: v } })} />
        </div>
        <TextAreaField label="Texto da Sede (Contacto)" value={contact.addressNote} onChange={(v) => onChange({ ...content, contact: { ...contact, addressNote: v } })} />
        <StringListEditor
          label="Opções do campo Assunto"
          items={contact.subjectOptions}
          onChange={(items) => onChange({ ...content, contact: { ...contact, subjectOptions: items } })}
          addLabel="Adicionar assunto"
        />
        <TextField label="Texto Copyright (Rodapé)" value={footer.copyrightText} onChange={(v) => onChange({ ...content, footer: { copyrightText: v } })} />
      </div>
    </>
  );
}

export function NavbarEditor({ content, onChange }: EditorProps) {
  const { navbar } = content;
  return (
    <>
      <div className={styles.sectionHeader}>
        <div>
          <h2 className={styles.sectionTitle}>Menu de Navegação</h2>
          <p className={styles.sectionHint}>Edite os links do cabeçalho e o botão de contacto.</p>
        </div>
        <button
          type="button"
          className={styles.btnForest}
          onClick={() =>
            onChange({
              ...content,
              navbar: { ...navbar, links: [...navbar.links, { label: 'Novo Link', href: '#inicio' }] },
            })
          }
        >
          <Plus size={15} /> Adicionar Link
        </button>
      </div>

      <div className={styles.card}>
        <TextField
          label="Botão CTA do Menu"
          value={navbar.contactLabel}
          onChange={(v) => onChange({ ...content, navbar: { ...navbar, contactLabel: v } })}
        />
      </div>

      {navbar.links.map((link, idx) => (
        <ArrayItemCard
          key={idx}
          title={`Link #${idx + 1}: ${link.label}`}
          index={idx}
          total={navbar.links.length}
          onMove={(dir) =>
            onChange({ ...content, navbar: { ...navbar, links: moveArrayItem(navbar.links, idx, dir) } })
          }
          onDelete={() =>
            onChange({ ...content, navbar: { ...navbar, links: navbar.links.filter((_, i) => i !== idx) } })
          }
        >
          <div className={styles.grid2}>
            <TextField
              label="Texto do Link"
              value={link.label}
              onChange={(v) => {
                const links = [...navbar.links];
                links[idx] = { ...link, label: v };
                onChange({ ...content, navbar: { ...navbar, links } });
              }}
            />
            <TextField
              label="Destino (#secção ou URL)"
              value={link.href}
              onChange={(v) => {
                const links = [...navbar.links];
                links[idx] = { ...link, href: v };
                onChange({ ...content, navbar: { ...navbar, links } });
              }}
            />
          </div>
        </ArrayItemCard>
      ))}
    </>
  );
}

export function HeroEditor({ content, onChange }: EditorProps) {
  const { hero } = content;
  const patchHero = (patch: Partial<SiteContent['hero']>) =>
    onChange({ ...content, hero: { ...hero, ...patch } });

  return (
    <>
      <div className={styles.sectionHeader}>
        <div>
          <h2 className={styles.sectionTitle}>Capa Principal (Hero)</h2>
          <p className={styles.sectionHint}>Texto principal de destaque, botões e cartão da próxima inscrição.</p>
        </div>
      </div>

      <div className={styles.card}>
        <h3 className={styles.cardHeading}>Bloco Esquerdo</h3>
        <TextField label="Subtítulo (Países)" value={hero.eyebrow} onChange={(v) => patchHero({ eyebrow: v })} />
        <TextAreaField label="Título Principal (H1)" value={hero.title} onChange={(v) => patchHero({ title: v })} rows={2} />
        <TextAreaField label="Descrição" value={hero.subtitle} onChange={(v) => patchHero({ subtitle: v })} rows={3} />
        <div className={styles.grid2}>
          <TextField label="Botão 1 — Texto" value={hero.primaryBtnLabel} onChange={(v) => patchHero({ primaryBtnLabel: v })} />
          <TextField label="Botão 1 — Destino" value={hero.primaryBtnHref} onChange={(v) => patchHero({ primaryBtnHref: v })} />
          <TextField label="Botão 2 — Texto" value={hero.secondaryBtnLabel} onChange={(v) => patchHero({ secondaryBtnLabel: v })} />
          <TextField label="Botão 2 — Destino" value={hero.secondaryBtnHref} onChange={(v) => patchHero({ secondaryBtnHref: v })} />
          <TextField label="Botão 3 — Texto" value={hero.outlineBtnLabel} onChange={(v) => patchHero({ outlineBtnLabel: v })} />
          <TextField label="Botão 3 — Destino" value={hero.outlineBtnHref} onChange={(v) => patchHero({ outlineBtnHref: v })} />
        </div>
      </div>

      <div className={styles.card}>
        <h3 className={styles.cardHeading}>Cartão de Destaque (Direita)</h3>
        <div className={styles.grid2}>
          <TextField label="Etiqueta Superior" value={hero.cardEyebrow} onChange={(v) => patchHero({ cardEyebrow: v })} />
          <TextField label="Título do Programa" value={hero.cardTitle} onChange={(v) => patchHero({ cardTitle: v })} />
          <TextField label="Metadados (Data / Duração)" value={hero.cardMeta} onChange={(v) => patchHero({ cardMeta: v })} />
          <TextField label="Preços" value={hero.cardPrice} onChange={(v) => patchHero({ cardPrice: v })} />
          <TextField label="Texto do Botão" value={hero.cardCtaLabel} onChange={(v) => patchHero({ cardCtaLabel: v })} />
          <TextField label="Mensagem WhatsApp" value={hero.cardWhatsappMsg} onChange={(v) => patchHero({ cardWhatsappMsg: v })} />
        </div>

        <div className={styles.subList}>
          <span className={styles.label}>Mini-Estatísticas do Cartão</span>
          {hero.cardStats.map((st, idx) => (
            <div key={idx} className={styles.grid2}>
              <TextField
                label={`Valor #${idx + 1}`}
                value={st.value}
                onChange={(v) => {
                  const cardStats = [...hero.cardStats];
                  cardStats[idx] = { ...st, value: v };
                  patchHero({ cardStats });
                }}
              />
              <TextField
                label={`Legenda #${idx + 1}`}
                value={st.label}
                onChange={(v) => {
                  const cardStats = [...hero.cardStats];
                  cardStats[idx] = { ...st, label: v };
                  patchHero({ cardStats });
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export function MissionAndPresidentEditor({ content, onChange, registerUpload }: EditorProps) {
  const { mission, president } = content;
  return (
    <>
      <div className={styles.sectionHeader}>
        <div>
          <h2 className={styles.sectionTitle}>Quem Somos & Mensagem do Presidente</h2>
          <p className={styles.sectionHint}>Textos institucionais, fotografia de Quem Somos e foto/citação do Presidente.</p>
        </div>
      </div>

      <div className={styles.card}>
        <h3 className={styles.cardHeading}>Quem Somos e Missão</h3>
        <div className={styles.grid2}>
          <TextField label="Subtítulo" value={mission.eyebrow} onChange={(v) => onChange({ ...content, mission: { ...mission, eyebrow: v } })} />
          <TextField label="Título" value={mission.title} onChange={(v) => onChange({ ...content, mission: { ...mission, title: v } })} />
        </div>
        <TextAreaField label="Texto Principal" value={mission.body} onChange={(v) => onChange({ ...content, mission: { ...mission, body: v } })} rows={4} />
        <TextAreaField label="Objectivo / Destaque" value={mission.goalStatement} onChange={(v) => onChange({ ...content, mission: { ...mission, goalStatement: v } })} rows={2} />
        <ImageField label="Fotografia Quem Somos" value={mission.image} onChange={(v) => onChange({ ...content, mission: { ...mission, image: v } })} registerUpload={registerUpload} />
        <StringListEditor label="Etiquetas (Pills)" items={mission.pills} onChange={(pills) => onChange({ ...content, mission: { ...mission, pills } })} addLabel="Adicionar etiqueta" />
      </div>

      <div className={styles.card}>
        <h3 className={styles.cardHeading}>Mensagem do Presidente</h3>
        <div className={styles.grid2}>
          <TextField label="Subtítulo" value={president.eyebrow} onChange={(v) => onChange({ ...content, president: { ...president, eyebrow: v } })} />
          <TextField label="Alt da Fotografia" value={president.photoAlt} onChange={(v) => onChange({ ...content, president: { ...president, photoAlt: v } })} />
        </div>
        <TextAreaField label="Citação" value={president.quote} onChange={(v) => onChange({ ...content, president: { ...president, quote: v } })} rows={2} />
        <TextAreaField label="Texto de Apresentação" value={president.body} onChange={(v) => onChange({ ...content, president: { ...president, body: v } })} rows={3} />
        <ImageField label="Fotografia do Presidente" value={president.photo} onChange={(v) => onChange({ ...content, president: { ...president, photo: v } })} registerUpload={registerUpload} />
        <div className={styles.grid2}>
          <TextField label="Botão Primário" value={president.primaryBtnLabel} onChange={(v) => onChange({ ...content, president: { ...president, primaryBtnLabel: v } })} />
          <TextField label="Botão Secundário" value={president.secondaryBtnLabel} onChange={(v) => onChange({ ...content, president: { ...president, secondaryBtnLabel: v } })} />
        </div>
      </div>
    </>
  );
}

export function VideoDeckEditor({ content, onChange }: EditorProps) {
  const { institutionalVideo } = content;
  const patchVideo = (patch: Partial<SiteContent['institutionalVideo']>) =>
    onChange({ ...content, institutionalVideo: { ...institutionalVideo, ...patch } });

  return (
    <>
      <div className={styles.sectionHeader}>
        <div>
          <h2 className={styles.sectionTitle}>Vídeo Institucional (5 Capítulos)</h2>
          <p className={styles.sectionHint}>Configure os títulos e cada um dos capítulos interativos da apresentação ABN.</p>
        </div>
        <button
          type="button"
          className={styles.btnForest}
          onClick={() =>
            patchVideo({
              slides: [
                ...institutionalVideo.slides,
                {
                  id: `0${institutionalVideo.slides.length + 1}`,
                  tab: `0${institutionalVideo.slides.length + 1} Novo capítulo`,
                  eyebrow: 'CAPÍTULO',
                  heading: 'Novo título do capítulo',
                  pillars: [{ title: 'Pilar 1', desc: 'Descrição' }],
                  caption: 'Legenda',
                  time: '3:00 / 3:00',
                },
              ],
            })
          }
        >
          <Plus size={15} /> Novo Capítulo
        </button>
      </div>

      <div className={styles.card}>
        <TextField
          label="Link do Vídeo Institucional (YouTube ou Vimeo)"
          value={institutionalVideo.videoUrl || 'https://www.youtube.com/watch?v=cOPi8CoHI3o'}
          onChange={(v) => patchVideo({ videoUrl: v })}
          placeholder="https://www.youtube.com/watch?v=..."
        />
        <div className={styles.grid2}>
          <TextField label="Etiqueta Superior" value={institutionalVideo.eyebrow} onChange={(v) => patchVideo({ eyebrow: v })} />
          <TextField label="Título" value={institutionalVideo.title} onChange={(v) => patchVideo({ title: v })} />
          <TextField label="Subtítulo" value={institutionalVideo.subtitle} onChange={(v) => patchVideo({ subtitle: v })} />
          <TextField label="Etiqueta A ABN Conecta" value={institutionalVideo.connectsLabel} onChange={(v) => patchVideo({ connectsLabel: v })} />
        </div>
        <StringListEditor label="Ligações (Pills)" items={institutionalVideo.connectsPills} onChange={(connectsPills) => patchVideo({ connectsPills })} />
      </div>

      {institutionalVideo.slides.map((slide, idx) => (
        <ArrayItemCard
          key={`${slide.id}-${idx}`}
          title={slide.tab}
          index={idx}
          total={institutionalVideo.slides.length}
          onMove={(dir) => patchVideo({ slides: moveArrayItem(institutionalVideo.slides, idx, dir) })}
          onDelete={() => patchVideo({ slides: institutionalVideo.slides.filter((_, i) => i !== idx) })}
        >
          <div className={styles.grid2}>
            <TextField
              label="Nome do Separador"
              value={slide.tab}
              onChange={(v) => {
                const slides = [...institutionalVideo.slides];
                slides[idx] = { ...slide, tab: v };
                patchVideo({ slides });
              }}
            />
            <TextField
              label="Etiqueta Interna"
              value={slide.eyebrow}
              onChange={(v) => {
                const slides = [...institutionalVideo.slides];
                slides[idx] = { ...slide, eyebrow: v };
                patchVideo({ slides });
              }}
            />
          </div>
          <TextAreaField
            label="Frase Principal do Slide"
            value={slide.heading}
            onChange={(v) => {
              const slides = [...institutionalVideo.slides];
              slides[idx] = { ...slide, heading: v };
              patchVideo({ slides });
            }}
            rows={2}
          />
          <div className={styles.grid2}>
            <TextField
              label="Legenda Inferior"
              value={slide.caption}
              onChange={(v) => {
                const slides = [...institutionalVideo.slides];
                slides[idx] = { ...slide, caption: v };
                patchVideo({ slides });
              }}
            />
            <TextField
              label="Tempo (ex: 1:12 / 3:00)"
              value={slide.time}
              onChange={(v) => {
                const slides = [...institutionalVideo.slides];
                slides[idx] = { ...slide, time: v };
                patchVideo({ slides });
              }}
            />
          </div>
        </ArrayItemCard>
      ))}
    </>
  );
}

export function IndividualsAndCompaniesEditor({ content, onChange }: EditorProps) {
  const { forIndividuals, forCompanies } = content;

  return (
    <>
      <div className={styles.sectionHeader}>
        <div>
          <h2 className={styles.sectionTitle}>Para Indivíduos & Para Empresas</h2>
          <p className={styles.sectionHint}>Cursos, preços, mentorias individuais e pacotes empresariais.</p>
        </div>
        <button
          type="button"
          className={styles.btnForest}
          onClick={() =>
            onChange({
              ...content,
              forIndividuals: {
                ...forIndividuals,
                offers: [
                  ...forIndividuals.offers,
                  {
                    id: `ind-${Date.now()}`,
                    badge: 'Online',
                    badgeTone: 'green',
                    title: 'Novo Programa Individual',
                    description: 'Descrição do programa.',
                    prices: [{ label: 'Inscrição', value: 'Sob consulta' }],
                    ctaLabel: 'Reservar vaga',
                    whatsappMsg: 'Olá ABN! Gostaria de saber mais sobre este programa.',
                  },
                ],
              },
            })
          }
        >
          <Plus size={15} /> Novo Curso Individual
        </button>
      </div>

      <div className={styles.card}>
        <h3 className={styles.cardHeading}>Cabeçalho — Para Indivíduos</h3>
        <div className={styles.grid2}>
          <TextField label="Etiqueta" value={forIndividuals.eyebrow} onChange={(v) => onChange({ ...content, forIndividuals: { ...forIndividuals, eyebrow: v } })} />
          <TextField label="Título" value={forIndividuals.title} onChange={(v) => onChange({ ...content, forIndividuals: { ...forIndividuals, title: v } })} />
        </div>
        <TextAreaField label="Subtítulo" value={forIndividuals.subtitle} onChange={(v) => onChange({ ...content, forIndividuals: { ...forIndividuals, subtitle: v } })} />
      </div>

      {forIndividuals.offers.map((offer, idx) => (
        <ArrayItemCard
          key={offer.id}
          title={`Individual: ${offer.title}`}
          index={idx}
          total={forIndividuals.offers.length}
          onMove={(dir) =>
            onChange({
              ...content,
              forIndividuals: { ...forIndividuals, offers: moveArrayItem(forIndividuals.offers, idx, dir) },
            })
          }
          onDelete={() =>
            onChange({
              ...content,
              forIndividuals: { ...forIndividuals, offers: forIndividuals.offers.filter((_, i) => i !== idx) },
            })
          }
        >
          <div className={styles.grid2}>
            <TextField
              label="Título"
              value={offer.title}
              onChange={(v) => {
                const offers = [...forIndividuals.offers];
                offers[idx] = { ...offer, title: v };
                onChange({ ...content, forIndividuals: { ...forIndividuals, offers } });
              }}
            />
            <TextField
              label="Badge (Data / Modalidade)"
              value={offer.badge}
              onChange={(v) => {
                const offers = [...forIndividuals.offers];
                offers[idx] = { ...offer, badge: v };
                onChange({ ...content, forIndividuals: { ...forIndividuals, offers } });
              }}
            />
            <SelectField
              label="Cor do Badge"
              value={offer.badgeTone}
              onChange={(v) => {
                const offers = [...forIndividuals.offers];
                offers[idx] = { ...offer, badgeTone: v as 'green' | 'gold' | 'blue' };
                onChange({ ...content, forIndividuals: { ...forIndividuals, offers } });
              }}
              options={[
                { label: 'Verde', value: 'green' },
                { label: 'Dourado', value: 'gold' },
                { label: 'Azul', value: 'blue' },
              ]}
            />
            <TextField
              label="Texto do Botão"
              value={offer.ctaLabel}
              onChange={(v) => {
                const offers = [...forIndividuals.offers];
                offers[idx] = { ...offer, ctaLabel: v };
                onChange({ ...content, forIndividuals: { ...forIndividuals, offers } });
              }}
            />
          </div>
          <TextAreaField
            label="Descrição"
            value={offer.description}
            onChange={(v) => {
              const offers = [...forIndividuals.offers];
              offers[idx] = { ...offer, description: v };
              onChange({ ...content, forIndividuals: { ...forIndividuals, offers } });
            }}
          />
          <TextField
            label="Mensagem WhatsApp"
            value={offer.whatsappMsg}
            onChange={(v) => {
              const offers = [...forIndividuals.offers];
              offers[idx] = { ...offer, whatsappMsg: v };
              onChange({ ...content, forIndividuals: { ...forIndividuals, offers } });
            }}
          />
          <div className={styles.subList}>
            <div className={styles.cardTitleRow} style={{ paddingBottom: '0.35rem' }}>
              <span className={styles.label}>Preços / Modalidades</span>
              <button
                type="button"
                className={styles.btnSecondary}
                onClick={() => {
                  const offers = [...forIndividuals.offers];
                  offers[idx] = { ...offer, prices: [...offer.prices, { label: 'Tarifa', value: '0 MT' }] };
                  onChange({ ...content, forIndividuals: { ...forIndividuals, offers } });
                }}
              >
                <Plus size={13} /> Preço
              </button>
            </div>
            {offer.prices.map((pr, pIdx) => (
              <div key={pIdx} className={styles.grid2}>
                <TextField
                  label="Categoria"
                  value={pr.label}
                  onChange={(v) => {
                    const offers = [...forIndividuals.offers];
                    const prices = [...offer.prices];
                    prices[pIdx] = { ...pr, label: v };
                    offers[idx] = { ...offer, prices };
                    onChange({ ...content, forIndividuals: { ...forIndividuals, offers } });
                  }}
                />
                <TextField
                  label="Valor"
                  value={pr.value}
                  onChange={(v) => {
                    const offers = [...forIndividuals.offers];
                    const prices = [...offer.prices];
                    prices[pIdx] = { ...pr, value: v };
                    offers[idx] = { ...offer, prices };
                    onChange({ ...content, forIndividuals: { ...forIndividuals, offers } });
                  }}
                />
              </div>
            ))}
          </div>
        </ArrayItemCard>
      ))}

      <div className={styles.card}>
        <div className={styles.cardTitleRow}>
          <h3 className={styles.cardHeading}>Cabeçalho — Para Empresas & Serviços</h3>
          <button
            type="button"
            className={styles.btnForest}
            onClick={() =>
              onChange({
                ...content,
                forCompanies: {
                  ...forCompanies,
                  services: [
                    ...forCompanies.services,
                    {
                      id: `cs-${Date.now()}`,
                      title: 'Novo Serviço Empresarial',
                      description: 'Descrição do serviço.',
                      priceText: 'Proposta à medida',
                      ctaLabel: 'Solicitar',
                    },
                  ],
                },
              })
            }
          >
            <Plus size={14} /> Novo Serviço Empresa
          </button>
        </div>
        <div className={styles.grid2}>
          <TextField label="Etiqueta" value={forCompanies.eyebrow} onChange={(v) => onChange({ ...content, forCompanies: { ...forCompanies, eyebrow: v } })} />
          <TextField label="Título" value={forCompanies.title} onChange={(v) => onChange({ ...content, forCompanies: { ...forCompanies, title: v } })} />
        </div>
        <TextAreaField label="Subtítulo" value={forCompanies.subtitle} onChange={(v) => onChange({ ...content, forCompanies: { ...forCompanies, subtitle: v } })} />
        <StringListEditor
          label={forCompanies.alsoLabel}
          items={forCompanies.alsoItems}
          onChange={(alsoItems) => onChange({ ...content, forCompanies: { ...forCompanies, alsoItems } })}
          addLabel="Adicionar competência"
        />
      </div>

      {forCompanies.services.map((srv, idx) => (
        <ArrayItemCard
          key={srv.id}
          title={`Empresa: ${srv.title}`}
          index={idx}
          total={forCompanies.services.length}
          onMove={(dir) =>
            onChange({
              ...content,
              forCompanies: { ...forCompanies, services: moveArrayItem(forCompanies.services, idx, dir) },
            })
          }
          onDelete={() =>
            onChange({
              ...content,
              forCompanies: { ...forCompanies, services: forCompanies.services.filter((_, i) => i !== idx) },
            })
          }
        >
          <div className={styles.grid2}>
            <TextField
              label="Título"
              value={srv.title}
              onChange={(v) => {
                const services = [...forCompanies.services];
                services[idx] = { ...srv, title: v };
                onChange({ ...content, forCompanies: { ...forCompanies, services } });
              }}
            />
            <TextField
              label="Badge (opcional)"
              value={srv.badge || ''}
              onChange={(v) => {
                const services = [...forCompanies.services];
                services[idx] = { ...srv, badge: v || undefined };
                onChange({ ...content, forCompanies: { ...forCompanies, services } });
              }}
            />
            <TextField
              label="Texto de Preço (opcional)"
              value={srv.priceText || ''}
              onChange={(v) => {
                const services = [...forCompanies.services];
                services[idx] = { ...srv, priceText: v || undefined };
                onChange({ ...content, forCompanies: { ...forCompanies, services } });
              }}
            />
            <TextField
              label="Texto do Botão"
              value={srv.ctaLabel}
              onChange={(v) => {
                const services = [...forCompanies.services];
                services[idx] = { ...srv, ctaLabel: v };
                onChange({ ...content, forCompanies: { ...forCompanies, services } });
              }}
            />
          </div>
          <TextAreaField
            label="Descrição"
            value={srv.description}
            onChange={(v) => {
              const services = [...forCompanies.services];
              services[idx] = { ...srv, description: v };
              onChange({ ...content, forCompanies: { ...forCompanies, services } });
            }}
          />
        </ArrayItemCard>
      ))}
    </>
  );
}

export function OpportunitiesAndEventsEditor({ content, onChange, registerUpload }: EditorProps) {
  const { opportunities, events, newMarkets } = content;

  return (
    <>
      <div className={styles.sectionHeader}>
        <div>
          <h2 className={styles.sectionTitle}>Oportunidades, Eventos & Novos Mercados</h2>
          <p className={styles.sectionHint}>Gerir programas abertos, agenda de eventos (próximos e realizados) e expansão internacional.</p>
        </div>
      </div>

      <div className={styles.card}>
        <div className={styles.cardTitleRow}>
          <h3 className={styles.cardHeading}>Oportunidades em Aberto</h3>
          <button
            type="button"
            className={styles.btnForest}
            onClick={() =>
              onChange({
                ...content,
                opportunities: {
                  ...opportunities,
                  items: [
                    ...opportunities.items,
                    {
                      id: `opp-${Date.now()}`,
                      badge: 'Aberto',
                      title: 'Nova Oportunidade',
                      description: 'Descrição da oportunidade.',
                      ctaLabel: 'Candidatar',
                      msg: 'Olá ABN! Gostaria de saber mais sobre esta oportunidade.',
                    },
                  ],
                },
              })
            }
          >
            <Plus size={14} /> Adicionar Oportunidade
          </button>
        </div>
        <div className={styles.grid2}>
          <TextField label="Etiqueta" value={opportunities.eyebrow} onChange={(v) => onChange({ ...content, opportunities: { ...opportunities, eyebrow: v } })} />
          <TextField label="Título" value={opportunities.title} onChange={(v) => onChange({ ...content, opportunities: { ...opportunities, title: v } })} />
        </div>
      </div>

      {opportunities.items.map((item, idx) => (
        <ArrayItemCard
          key={item.id}
          title={`Oportunidade: ${item.title}`}
          index={idx}
          total={opportunities.items.length}
          onMove={(dir) =>
            onChange({
              ...content,
              opportunities: { ...opportunities, items: moveArrayItem(opportunities.items, idx, dir) },
            })
          }
          onDelete={() =>
            onChange({
              ...content,
              opportunities: { ...opportunities, items: opportunities.items.filter((_, i) => i !== idx) },
            })
          }
        >
          <div className={styles.grid2}>
            <TextField
              label="Título"
              value={item.title}
              onChange={(v) => {
                const items = [...opportunities.items];
                items[idx] = { ...item, title: v };
                onChange({ ...content, opportunities: { ...opportunities, items } });
              }}
            />
            <TextField
              label="Badge"
              value={item.badge}
              onChange={(v) => {
                const items = [...opportunities.items];
                items[idx] = { ...item, badge: v };
                onChange({ ...content, opportunities: { ...opportunities, items } });
              }}
            />
            <TextField
              label="Texto Botão"
              value={item.ctaLabel}
              onChange={(v) => {
                const items = [...opportunities.items];
                items[idx] = { ...item, ctaLabel: v };
                onChange({ ...content, opportunities: { ...opportunities, items } });
              }}
            />
            <TextField
              label="Mensagem WhatsApp"
              value={item.msg}
              onChange={(v) => {
                const items = [...opportunities.items];
                items[idx] = { ...item, msg: v };
                onChange({ ...content, opportunities: { ...opportunities, items } });
              }}
            />
          </div>
          <TextAreaField
            label="Descrição"
            value={item.description}
            onChange={(v) => {
              const items = [...opportunities.items];
              items[idx] = { ...item, description: v };
              onChange({ ...content, opportunities: { ...opportunities, items } });
            }}
          />
        </ArrayItemCard>
      ))}

      <div className={styles.card}>
        <div className={styles.cardTitleRow}>
          <h3 className={styles.cardHeading}>Eventos — Próximos</h3>
          <button
            type="button"
            className={styles.btnForest}
            onClick={() =>
              onChange({
                ...content,
                events: {
                  ...events,
                  upcoming: [
                    ...events.upcoming,
                    {
                      id: `ev-u-${Date.now()}`,
                      badge: 'Data · Local',
                      title: 'Novo Evento',
                      description: 'Detalhes do evento.',
                      ctaLabel: 'Reservar vaga',
                      whatsappMsg: 'Olá ABN! Gostaria de reservar vaga neste evento.',
                    },
                  ],
                },
              })
            }
          >
            <Plus size={14} /> Novo Evento Próximo
          </button>
        </div>
        <div className={styles.grid2}>
          <TextField label="Etiqueta" value={events.eyebrow} onChange={(v) => onChange({ ...content, events: { ...events, eyebrow: v } })} />
          <TextField label="Título" value={events.title} onChange={(v) => onChange({ ...content, events: { ...events, title: v } })} />
        </div>
      </div>

      {events.upcoming.map((ev, idx) => (
        <ArrayItemCard
          key={ev.id}
          title={`Próximo Evento: ${ev.title}`}
          index={idx}
          total={events.upcoming.length}
          onMove={(dir) =>
            onChange({
              ...content,
              events: { ...events, upcoming: moveArrayItem(events.upcoming, idx, dir) },
            })
          }
          onDelete={() =>
            onChange({
              ...content,
              events: { ...events, upcoming: events.upcoming.filter((_, i) => i !== idx) },
            })
          }
        >
          <div className={styles.grid2}>
            <TextField
              label="Título"
              value={ev.title}
              onChange={(v) => {
                const upcoming = [...events.upcoming];
                upcoming[idx] = { ...ev, title: v };
                onChange({ ...content, events: { ...events, upcoming } });
              }}
            />
            <TextField
              label="Data e Local"
              value={ev.badge}
              onChange={(v) => {
                const upcoming = [...events.upcoming];
                upcoming[idx] = { ...ev, badge: v };
                onChange({ ...content, events: { ...events, upcoming } });
              }}
            />
            <TextField
              label="Botão"
              value={ev.ctaLabel}
              onChange={(v) => {
                const upcoming = [...events.upcoming];
                upcoming[idx] = { ...ev, ctaLabel: v };
                onChange({ ...content, events: { ...events, upcoming } });
              }}
            />
            <TextField
              label="Mensagem WhatsApp"
              value={ev.whatsappMsg || ''}
              onChange={(v) => {
                const upcoming = [...events.upcoming];
                upcoming[idx] = { ...ev, whatsappMsg: v };
                onChange({ ...content, events: { ...events, upcoming } });
              }}
            />
          </div>
          <TextAreaField
            label="Descrição"
            value={ev.description}
            onChange={(v) => {
              const upcoming = [...events.upcoming];
              upcoming[idx] = { ...ev, description: v };
              onChange({ ...content, events: { ...events, upcoming } });
            }}
          />
          <PdfField
            label="Programa / Brochura em PDF (opcional)"
            value={ev.pdfUrl || ''}
            onChange={(v) => {
              const upcoming = [...events.upcoming];
              upcoming[idx] = { ...ev, pdfUrl: v || undefined };
              onChange({ ...content, events: { ...events, upcoming } });
            }}
            registerUpload={registerUpload}
          />
          <TextField
            label="Texto do botão PDF (opcional)"
            value={ev.pdfLabel || ''}
            placeholder="Ver Programa (PDF)"
            onChange={(v) => {
              const upcoming = [...events.upcoming];
              upcoming[idx] = { ...ev, pdfLabel: v || undefined };
              onChange({ ...content, events: { ...events, upcoming } });
            }}
          />
        </ArrayItemCard>
      ))}

      <div className={styles.card}>
        <div className={styles.cardTitleRow}>
          <h3 className={styles.cardHeading}>Eventos — Realizados</h3>
          <button
            type="button"
            className={styles.btnForest}
            onClick={() =>
              onChange({
                ...content,
                events: {
                  ...events,
                  past: [
                    ...events.past,
                    {
                      id: `ev-p-${Date.now()}`,
                      badge: '2026 · Local',
                      title: 'Evento Realizado',
                      description: 'Resumo do evento.',
                      ctaLabel: 'Ver notícia',
                      href: '#artigos',
                    },
                  ],
                },
              })
            }
          >
            <Plus size={14} /> Novo Evento Realizado
          </button>
        </div>
      </div>

      {events.past.map((ev, idx) => (
        <ArrayItemCard
          key={ev.id}
          title={`Realizado: ${ev.title}`}
          index={idx}
          total={events.past.length}
          onMove={(dir) =>
            onChange({
              ...content,
              events: { ...events, past: moveArrayItem(events.past, idx, dir) },
            })
          }
          onDelete={() =>
            onChange({
              ...content,
              events: { ...events, past: events.past.filter((_, i) => i !== idx) },
            })
          }
        >
          <div className={styles.grid2}>
            <TextField
              label="Título"
              value={ev.title}
              onChange={(v) => {
                const past = [...events.past];
                past[idx] = { ...ev, title: v };
                onChange({ ...content, events: { ...events, past } });
              }}
            />
            <TextField
              label="Data e Local"
              value={ev.badge}
              onChange={(v) => {
                const past = [...events.past];
                past[idx] = { ...ev, badge: v };
                onChange({ ...content, events: { ...events, past } });
              }}
            />
          </div>
          <TextAreaField
            label="Descrição"
            value={ev.description}
            onChange={(v) => {
              const past = [...events.past];
              past[idx] = { ...ev, description: v };
              onChange({ ...content, events: { ...events, past } });
            }}
          />
          <PdfField
            label="Relatório / Resumo em PDF (opcional)"
            value={ev.pdfUrl || ''}
            onChange={(v) => {
              const past = [...events.past];
              past[idx] = { ...ev, pdfUrl: v || undefined };
              onChange({ ...content, events: { ...events, past } });
            }}
            registerUpload={registerUpload}
          />
          <TextField
            label="Texto do botão PDF (opcional)"
            value={ev.pdfLabel || ''}
            placeholder="Ver Resumo (PDF)"
            onChange={(v) => {
              const past = [...events.past];
              past[idx] = { ...ev, pdfLabel: v || undefined };
              onChange({ ...content, events: { ...events, past } });
            }}
          />
        </ArrayItemCard>
      ))}

      <div className={styles.card}>
        <h3 className={styles.cardHeading}>Novos Mercados</h3>
        <div className={styles.grid2}>
          <TextField label="Etiqueta" value={newMarkets.eyebrow} onChange={(v) => onChange({ ...content, newMarkets: { ...newMarkets, eyebrow: v } })} />
          <TextField label="Título" value={newMarkets.title} onChange={(v) => onChange({ ...content, newMarkets: { ...newMarkets, title: v } })} />
          <TextField label="Texto Botão" value={newMarkets.ctaLabel} onChange={(v) => onChange({ ...content, newMarkets: { ...newMarkets, ctaLabel: v } })} />
          <TextField label="Mensagem WhatsApp" value={newMarkets.whatsappMsg} onChange={(v) => onChange({ ...content, newMarkets: { ...newMarkets, whatsappMsg: v } })} />
        </div>
        <TextAreaField label="Subtítulo" value={newMarkets.subtitle} onChange={(v) => onChange({ ...content, newMarkets: { ...newMarkets, subtitle: v } })} rows={3} />
        {newMarkets.steps.map((st, idx) => (
          <div key={idx} className={styles.subList}>
            <div className={styles.grid2}>
              <TextField
                label={`Passo ${st.num} — Título`}
                value={st.title}
                onChange={(v) => {
                  const steps = [...newMarkets.steps];
                  steps[idx] = { ...st, title: v };
                  onChange({ ...content, newMarkets: { ...newMarkets, steps } });
                }}
              />
              <TextField
                label={`Passo ${st.num} — Número`}
                value={st.num}
                onChange={(v) => {
                  const steps = [...newMarkets.steps];
                  steps[idx] = { ...st, num: v };
                  onChange({ ...content, newMarkets: { ...newMarkets, steps } });
                }}
              />
            </div>
            <TextAreaField
              label={`Passo ${st.num} — Descrição`}
              value={st.desc}
              onChange={(v) => {
                const steps = [...newMarkets.steps];
                steps[idx] = { ...st, desc: v };
                onChange({ ...content, newMarkets: { ...newMarkets, steps } });
              }}
              rows={2}
            />
          </div>
        ))}
      </div>
    </>
  );
}
