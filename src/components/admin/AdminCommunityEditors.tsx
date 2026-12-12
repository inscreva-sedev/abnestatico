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

export function ArticlesEditor({ content, onChange, registerUpload }: EditorProps) {
  const { articles } = content;
  return (
    <>
      <div className={styles.sectionHeader}>
        <div>
          <h2 className={styles.sectionTitle}>Notícias & Comunicados ({articles.items.length})</h2>
          <p className={styles.sectionHint}>Adicione, edite ou remova notícias, histórias de sucesso e fotos de capa.</p>
        </div>
        <button
          type="button"
          className={styles.btnForest}
          onClick={() =>
            onChange({
              ...content,
              articles: {
                ...articles,
                items: [
                  {
                    id: `art-${Date.now()}`,
                    type: 'news',
                    location: 'Maputo · Moçambique',
                    title: 'Nova Notícia ABN',
                    date: new Date().toISOString().slice(0, 10),
                    desc: 'Escreva aqui o texto completo da notícia...',
                    img: '/noticiadefautl.png',
                  },
                  ...articles.items,
                ],
              },
            })
          }
        >
          <Plus size={15} /> Publicar Nova Notícia
        </button>
      </div>

      <div className={styles.card}>
        <div className={styles.grid2}>
          <TextField label="Etiqueta" value={articles.eyebrow} onChange={(v) => onChange({ ...content, articles: { ...articles, eyebrow: v } })} />
          <TextField label="Título da Secção" value={articles.title} onChange={(v) => onChange({ ...content, articles: { ...articles, title: v } })} />
        </div>
      </div>

      {articles.items.map((art, idx) => (
        <ArrayItemCard
          key={art.id}
          title={art.title || `Notícia #${idx + 1}`}
          index={idx}
          total={articles.items.length}
          onMove={(dir) =>
            onChange({
              ...content,
              articles: { ...articles, items: moveArrayItem(articles.items, idx, dir) },
            })
          }
          onDelete={() =>
            onChange({
              ...content,
              articles: { ...articles, items: articles.items.filter((_, i) => i !== idx) },
            })
          }
        >
          <div className={styles.grid2}>
            <TextField
              label="Título"
              value={art.title}
              onChange={(v) => {
                const items = [...articles.items];
                items[idx] = { ...art, title: v };
                onChange({ ...content, articles: { ...articles, items } });
              }}
            />
            <SelectField
              label="Categoria"
              value={art.type}
              onChange={(v) => {
                const items = [...articles.items];
                items[idx] = { ...art, type: v as 'news' | 'sucesso' | 'comunicado' };
                onChange({ ...content, articles: { ...articles, items } });
              }}
              options={[
                { label: 'Notícia', value: 'news' },
                { label: 'História de Sucesso', value: 'sucesso' },
                { label: 'Comunicado', value: 'comunicado' },
              ]}
            />
            <TextField
              label="Localização"
              value={art.location}
              onChange={(v) => {
                const items = [...articles.items];
                items[idx] = { ...art, location: v };
                onChange({ ...content, articles: { ...articles, items } });
              }}
            />
            <TextField
              label="Data (AAAA-MM-DD)"
              value={art.date}
              onChange={(v) => {
                const items = [...articles.items];
                items[idx] = { ...art, date: v };
                onChange({ ...content, articles: { ...articles, items } });
              }}
            />
          </div>
          <ImageField
            label="Imagem de Capa"
            value={art.img}
            onChange={(v) => {
              const items = [...articles.items];
              items[idx] = { ...art, img: v };
              onChange({ ...content, articles: { ...articles, items } });
            }}
            registerUpload={registerUpload}
          />
          <PdfField
            label="Documento PDF (opcional — edital, comunicado, programa...)"
            value={art.pdfUrl || ''}
            onChange={(v) => {
              const items = [...articles.items];
              items[idx] = { ...art, pdfUrl: v || undefined };
              onChange({ ...content, articles: { ...articles, items } });
            }}
            registerUpload={registerUpload}
          />
          <TextField
            label="Texto do botão PDF (opcional)"
            value={art.pdfLabel || ''}
            placeholder="Descarregar PDF"
            onChange={(v) => {
              const items = [...articles.items];
              items[idx] = { ...art, pdfLabel: v || undefined };
              onChange({ ...content, articles: { ...articles, items } });
            }}
          />
          <TextAreaField
            label="Conteúdo Completo"
            value={art.desc}
            onChange={(v) => {
              const items = [...articles.items];
              items[idx] = { ...art, desc: v };
              onChange({ ...content, articles: { ...articles, items } });
            }}
            rows={5}
          />
        </ArrayItemCard>
      ))}
    </>
  );
}

export function PeopleEditor({ content, onChange, registerUpload }: EditorProps) {
  const { specialists, team } = content;

  return (
    <>
      <div className={styles.sectionHeader}>
        <div>
          <h2 className={styles.sectionTitle}>Especialistas & Equipa Diretiva</h2>
          <p className={styles.sectionHint}>Perfis de mentores/especialistas e membros da direcção ABN.</p>
        </div>
        <button
          type="button"
          className={styles.btnForest}
          onClick={() =>
            onChange({
              ...content,
              specialists: {
                ...specialists,
                items: [
                  ...specialists.items,
                  {
                    id: `sp-${Date.now()}`,
                    name: 'Novo Especialista',
                    role: 'Consultor & Mentor',
                    department: 'Área de Especialidade',
                    country: 'Moçambique',
                    expertise: ['Mentoria'],
                    category: 'Desenvolvimento',
                    image: '/abn-logo.png',
                    bio: 'Biografia profissional.',
                  },
                ],
              },
            })
          }
        >
          <Plus size={15} /> Novo Especialista
        </button>
      </div>

      <div className={styles.card}>
        <h3 className={styles.cardHeading}>Secção Especialistas</h3>
        <div className={styles.grid2}>
          <TextField label="Etiqueta" value={specialists.eyebrow} onChange={(v) => onChange({ ...content, specialists: { ...specialists, eyebrow: v } })} />
          <TextField label="Título" value={specialists.title} onChange={(v) => onChange({ ...content, specialists: { ...specialists, title: v } })} />
        </div>
        <TextField label="Subtítulo" value={specialists.subtitle} onChange={(v) => onChange({ ...content, specialists: { ...specialists, subtitle: v } })} />
      </div>

      {specialists.items.map((sp, idx) => (
        <ArrayItemCard
          key={sp.id}
          title={`Especialista: ${sp.name}`}
          index={idx}
          total={specialists.items.length}
          onMove={(dir) =>
            onChange({
              ...content,
              specialists: { ...specialists, items: moveArrayItem(specialists.items, idx, dir) },
            })
          }
          onDelete={() =>
            onChange({
              ...content,
              specialists: { ...specialists, items: specialists.items.filter((_, i) => i !== idx) },
            })
          }
        >
          <div className={styles.grid2}>
            <TextField
              label="Nome"
              value={sp.name}
              onChange={(v) => {
                const items = [...specialists.items];
                items[idx] = { ...sp, name: v };
                onChange({ ...content, specialists: { ...specialists, items } });
              }}
            />
            <TextField
              label="Departamento / Subtítulo do Cartão"
              value={sp.department}
              onChange={(v) => {
                const items = [...specialists.items];
                items[idx] = { ...sp, department: v };
                onChange({ ...content, specialists: { ...specialists, items } });
              }}
            />
            <TextField
              label="Cargo Completo (Modal)"
              value={sp.role}
              onChange={(v) => {
                const items = [...specialists.items];
                items[idx] = { ...sp, role: v };
                onChange({ ...content, specialists: { ...specialists, items } });
              }}
            />
            <TextField
              label="País"
              value={sp.country}
              onChange={(v) => {
                const items = [...specialists.items];
                items[idx] = { ...sp, country: v };
                onChange({ ...content, specialists: { ...specialists, items } });
              }}
            />
          </div>
          <ImageField
            label="Foto de Perfil"
            value={sp.image}
            onChange={(v) => {
              const items = [...specialists.items];
              items[idx] = { ...sp, image: v };
              onChange({ ...content, specialists: { ...specialists, items } });
            }}
            registerUpload={registerUpload}
          />
          <TextAreaField
            label="Biografia"
            value={sp.bio}
            onChange={(v) => {
              const items = [...specialists.items];
              items[idx] = { ...sp, bio: v };
              onChange({ ...content, specialists: { ...specialists, items } });
            }}
          />
          <StringListEditor
            label="Áreas de Especialidade"
            items={sp.expertise}
            onChange={(expertise) => {
              const items = [...specialists.items];
              items[idx] = { ...sp, expertise };
              onChange({ ...content, specialists: { ...specialists, items } });
            }}
          />
        </ArrayItemCard>
      ))}

      <div className={styles.card}>
        <div className={styles.cardTitleRow}>
          <h3 className={styles.cardHeading}>A Nossa Equipa ({team.items.length})</h3>
          <button
            type="button"
            className={styles.btnForest}
            onClick={() =>
              onChange({
                ...content,
                team: {
                  ...team,
                  items: [
                    ...team.items,
                    {
                      id: `t-${Date.now()}`,
                      name: 'Novo Membro',
                      role: 'Cargo',
                      department: 'Direcção',
                      expertise: ['Gestão'],
                      image: '/abn-logo.png',
                    },
                  ],
                },
              })
            }
          >
            <Plus size={14} /> Novo Membro Equipa
          </button>
        </div>
        <div className={styles.grid2}>
          <TextField label="Etiqueta" value={team.eyebrow} onChange={(v) => onChange({ ...content, team: { ...team, eyebrow: v } })} />
          <TextField label="Título" value={team.title} onChange={(v) => onChange({ ...content, team: { ...team, title: v } })} />
        </div>
      </div>

      {team.items.map((member, idx) => (
        <ArrayItemCard
          key={member.id}
          title={`Equipa: ${member.name}`}
          index={idx}
          total={team.items.length}
          onMove={(dir) =>
            onChange({
              ...content,
              team: { ...team, items: moveArrayItem(team.items, idx, dir) },
            })
          }
          onDelete={() =>
            onChange({
              ...content,
              team: { ...team, items: team.items.filter((_, i) => i !== idx) },
            })
          }
        >
          <div className={styles.grid2}>
            <TextField
              label="Nome"
              value={member.name}
              onChange={(v) => {
                const items = [...team.items];
                items[idx] = { ...member, name: v };
                onChange({ ...content, team: { ...team, items } });
              }}
            />
            <TextField
              label="Cargo"
              value={member.role}
              onChange={(v) => {
                const items = [...team.items];
                items[idx] = { ...member, role: v };
                onChange({ ...content, team: { ...team, items } });
              }}
            />
          </div>
          <ImageField
            label="Foto"
            value={member.image}
            onChange={(v) => {
              const items = [...team.items];
              items[idx] = { ...member, image: v };
              onChange({ ...content, team: { ...team, items } });
            }}
            registerUpload={registerUpload}
          />
        </ArrayItemCard>
      ))}
    </>
  );
}

export function NetworkAndImpactEditor({ content, onChange, registerUpload }: EditorProps) {
  const { representations, partners, stats, mediaGallery } = content;

  return (
    <>
      <div className={styles.sectionHeader}>
        <div>
          <h2 className={styles.sectionTitle}>Representações, Parceiros, Impacto & Galeria</h2>
          <p className={styles.sectionHint}>Países, logótipos/parceiros, resultados numéricos e quadros da galeria visual.</p>
        </div>
      </div>

      <div className={styles.card}>
        <div className={styles.cardTitleRow}>
          <h3 className={styles.cardHeading}>Representações Nacionais</h3>
          <button
            type="button"
            className={styles.btnForest}
            onClick={() =>
              onChange({
                ...content,
                representations: {
                  ...representations,
                  items: [
                    ...representations.items,
                    {
                      country: 'Novo País',
                      flagCode: 'mz',
                      role: 'Representação Nacional',
                      city: 'Cidade',
                      representative: 'Nome',
                      focus: 'Área de actuação.',
                      email: content.config.email,
                    },
                  ],
                },
              })
            }
          >
            <Plus size={14} /> País
          </button>
        </div>
        <div className={styles.grid2}>
          <TextField label="Etiqueta" value={representations.eyebrow} onChange={(v) => onChange({ ...content, representations: { ...representations, eyebrow: v } })} />
          <TextField label="Título" value={representations.title} onChange={(v) => onChange({ ...content, representations: { ...representations, title: v } })} />
        </div>
        {representations.items.map((rep, idx) => (
          <div key={idx} className={styles.subList}>
            <div className={styles.grid2}>
              <TextField
                label="País"
                value={rep.country}
                onChange={(v) => {
                  const items = [...representations.items];
                  items[idx] = { ...rep, country: v };
                  onChange({ ...content, representations: { ...representations, items } });
                }}
              />
              <TextField
                label="Código Bandeira (mz, ao, gw, st, cv)"
                value={rep.flagCode}
                onChange={(v) => {
                  const items = [...representations.items];
                  items[idx] = { ...rep, flagCode: v };
                  onChange({ ...content, representations: { ...representations, items } });
                }}
              />
              <TextField
                label="Cidade"
                value={rep.city}
                onChange={(v) => {
                  const items = [...representations.items];
                  items[idx] = { ...rep, city: v };
                  onChange({ ...content, representations: { ...representations, items } });
                }}
              />
              <TextField
                label="Representante (opcional)"
                value={rep.representative || ''}
                onChange={(v) => {
                  const items = [...representations.items];
                  items[idx] = { ...rep, representative: v || undefined };
                  onChange({ ...content, representations: { ...representations, items } });
                }}
              />
            </div>
            <TextAreaField
              label="Foco"
              value={rep.focus}
              onChange={(v) => {
                const items = [...representations.items];
                items[idx] = { ...rep, focus: v };
                onChange({ ...content, representations: { ...representations, items } });
              }}
              rows={2}
            />
          </div>
        ))}
      </div>

      <div className={styles.card}>
        <div className={styles.cardTitleRow}>
          <h3 className={styles.cardHeading}>Parceiros ({partners.items.length})</h3>
          <button
            type="button"
            className={styles.btnForest}
            onClick={() =>
              onChange({
                ...content,
                partners: {
                  ...partners,
                  items: [
                    ...partners.items,
                    { name: 'Novo Parceiro', logo: '', category: 'Parceiro', description: 'Descrição do parceiro' },
                  ],
                },
              })
            }
          >
            <Plus size={14} /> Novo Parceiro
          </button>
        </div>
        <div className={styles.grid2}>
          <TextField label="Etiqueta" value={partners.eyebrow} onChange={(v) => onChange({ ...content, partners: { ...partners, eyebrow: v } })} />
          <TextField label="Título" value={partners.title} onChange={(v) => onChange({ ...content, partners: { ...partners, title: v } })} />
        </div>
        <TextField label="Subtítulo" value={partners.subtitle} onChange={(v) => onChange({ ...content, partners: { ...partners, subtitle: v } })} />
        <div className={styles.grid2}>
          <TextField label="Banner CTA — Título" value={partners.ctaHeading} onChange={(v) => onChange({ ...content, partners: { ...partners, ctaHeading: v } })} />
          <TextField label="Banner CTA — Botão" value={partners.ctaBtnLabel} onChange={(v) => onChange({ ...content, partners: { ...partners, ctaBtnLabel: v } })} />
        </div>
      </div>

      {partners.items.map((partner, idx) => (
        <ArrayItemCard
          key={`${partner.name}-${idx}`}
          title={`Parceiro: ${partner.name}`}
          index={idx}
          total={partners.items.length}
          onMove={(dir) =>
            onChange({
              ...content,
              partners: { ...partners, items: moveArrayItem(partners.items, idx, dir) },
            })
          }
          onDelete={() =>
            onChange({
              ...content,
              partners: { ...partners, items: partners.items.filter((_, i) => i !== idx) },
            })
          }
        >
          <div className={styles.grid2}>
            <TextField
              label="Nome"
              value={partner.name}
              onChange={(v) => {
                const items = [...partners.items];
                items[idx] = { ...partner, name: v };
                onChange({ ...content, partners: { ...partners, items } });
              }}
            />
            <TextField
              label="Descrição"
              value={partner.description || ''}
              onChange={(v) => {
                const items = [...partners.items];
                items[idx] = { ...partner, description: v };
                onChange({ ...content, partners: { ...partners, items } });
              }}
            />
          </div>
          <ImageField
            label="Logótipo (opcional)"
            value={partner.logo}
            onChange={(v) => {
              const items = [...partners.items];
              items[idx] = { ...partner, logo: v };
              onChange({ ...content, partners: { ...partners, items } });
            }}
            registerUpload={registerUpload}
          />
        </ArrayItemCard>
      ))}

      <div className={styles.card}>
        <h3 className={styles.cardHeading}>Impacto (Resultados Numéricos)</h3>
        <div className={styles.grid2}>
          <TextField label="Etiqueta" value={stats.eyebrow} onChange={(v) => onChange({ ...content, stats: { ...stats, eyebrow: v } })} />
          <TextField label="Título" value={stats.title} onChange={(v) => onChange({ ...content, stats: { ...stats, title: v } })} />
        </div>
        {stats.items.map((st, idx) => (
          <div key={idx} className={styles.grid2}>
            <TextField
              label={`Indicador #${idx + 1} — Número`}
              value={st.value}
              onChange={(v) => {
                const items = [...stats.items];
                items[idx] = { ...st, value: v };
                onChange({ ...content, stats: { ...stats, items } });
              }}
            />
            <TextField
              label={`Indicador #${idx + 1} — Descrição (PT)`}
              value={st.labelPt}
              onChange={(v) => {
                const items = [...stats.items];
                items[idx] = { ...st, labelPt: v };
                onChange({ ...content, stats: { ...stats, items } });
              }}
            />
          </div>
        ))}
      </div>

      <div className={styles.card}>
        <h3 className={styles.cardHeading}>Fotos e Vídeos (A ABN em imagens)</h3>
        <div className={styles.grid2}>
          <TextField label="Etiqueta" value={mediaGallery.eyebrow} onChange={(v) => onChange({ ...content, mediaGallery: { ...mediaGallery, eyebrow: v } })} />
          <TextField label="Título" value={mediaGallery.title} onChange={(v) => onChange({ ...content, mediaGallery: { ...mediaGallery, title: v } })} />
        </div>
        {mediaGallery.items.map((mg, idx) => (
          <div key={mg.id} className={styles.subList}>
            <div className={styles.grid2}>
              <TextField
                label="Título no Ecrã"
                value={mg.screenTitle}
                onChange={(v) => {
                  const items = [...mediaGallery.items];
                  items[idx] = { ...mg, screenTitle: v };
                  onChange({ ...content, mediaGallery: { ...mediaGallery, items } });
                }}
              />
              <TextField
                label="Legenda abaixo do cartão"
                value={mg.caption}
                onChange={(v) => {
                  const items = [...mediaGallery.items];
                  items[idx] = { ...mg, caption: v };
                  onChange({ ...content, mediaGallery: { ...mediaGallery, items } });
                }}
              />
            </div>
            <ImageField
              label="Imagem Real (opcional — substitui o mockup se preenchida)"
              value={mg.image || ''}
              onChange={(v) => {
                const items = [...mediaGallery.items];
                items[idx] = { ...mg, image: v || undefined };
                onChange({ ...content, mediaGallery: { ...mediaGallery, items } });
              }}
              registerUpload={registerUpload}
            />
          </div>
        ))}
      </div>
    </>
  );
}

export function VoicesAndFaqEditor({ content, onChange, registerUpload }: EditorProps) {
  const { testimonials, womenCourse, faq, socialBand } = content;

  return (
    <>
      <div className={styles.sectionHeader}>
        <div>
          <h2 className={styles.sectionTitle}>Testemunhos, Mulheres & FAQ</h2>
          <p className={styles.sectionHint}>Vozes dos participantes, galeria Mulheres que Empreendem, perguntas frequentes e redes.</p>
        </div>
        <button
          type="button"
          className={styles.btnForest}
          onClick={() =>
            onChange({
              ...content,
              testimonials: {
                ...testimonials,
                items: [
                  {
                    id: `pv-${Date.now()}`,
                    name: 'Novo Participante',
                    location: 'Maputo · Moçambique',
                    role: 'Empreendedor(a)',
                    image: '/abn-logo.png',
                    paragraphs: ['Testemunho do participante.'],
                  },
                  ...testimonials.items,
                ],
              },
            })
          }
        >
          <Plus size={15} /> Novo Testemunho
        </button>
      </div>

      <div className={styles.card}>
        <h3 className={styles.cardHeading}>Secção Testemunhos ({testimonials.items.length})</h3>
        <div className={styles.grid2}>
          <TextField label="Etiqueta" value={testimonials.eyebrow} onChange={(v) => onChange({ ...content, testimonials: { ...testimonials, eyebrow: v } })} />
          <TextField label="Título" value={testimonials.title} onChange={(v) => onChange({ ...content, testimonials: { ...testimonials, title: v } })} />
          <TextField label="Botão Deixar Testemunho" value={testimonials.leaveBtnLabel} onChange={(v) => onChange({ ...content, testimonials: { ...testimonials, leaveBtnLabel: v } })} />
          <TextField label="Mensagem WhatsApp" value={testimonials.leaveWhatsappMsg} onChange={(v) => onChange({ ...content, testimonials: { ...testimonials, leaveWhatsappMsg: v } })} />
        </div>
      </div>

      {testimonials.items.map((voice, idx) => (
        <ArrayItemCard
          key={voice.id}
          title={`Testemunho: ${voice.name}`}
          index={idx}
          total={testimonials.items.length}
          onMove={(dir) =>
            onChange({
              ...content,
              testimonials: { ...testimonials, items: moveArrayItem(testimonials.items, idx, dir) },
            })
          }
          onDelete={() =>
            onChange({
              ...content,
              testimonials: { ...testimonials, items: testimonials.items.filter((_, i) => i !== idx) },
            })
          }
        >
          <div className={styles.grid2}>
            <TextField
              label="Nome"
              value={voice.name}
              onChange={(v) => {
                const items = [...testimonials.items];
                items[idx] = { ...voice, name: v };
                onChange({ ...content, testimonials: { ...testimonials, items } });
              }}
            />
            <TextField
              label="Localização"
              value={voice.location || ''}
              onChange={(v) => {
                const items = [...testimonials.items];
                items[idx] = { ...voice, location: v };
                onChange({ ...content, testimonials: { ...testimonials, items } });
              }}
            />
          </div>
          <TextField
            label="Cargo / Curso"
            value={voice.role}
            onChange={(v) => {
              const items = [...testimonials.items];
              items[idx] = { ...voice, role: v };
              onChange({ ...content, testimonials: { ...testimonials, items } });
            }}
          />
          <ImageField
            label="Fotografia"
            value={voice.image}
            onChange={(v) => {
              const items = [...testimonials.items];
              items[idx] = { ...voice, image: v };
              onChange({ ...content, testimonials: { ...testimonials, items } });
            }}
            registerUpload={registerUpload}
          />
          <StringListEditor
            label="Parágrafos da Mensagem"
            items={voice.paragraphs}
            multiline
            onChange={(paragraphs) => {
              const items = [...testimonials.items];
              items[idx] = { ...voice, paragraphs };
              onChange({ ...content, testimonials: { ...testimonials, items } });
            }}
            addLabel="Adicionar parágrafo"
          />
        </ArrayItemCard>
      ))}

      <div className={styles.card}>
        <div className={styles.cardTitleRow}>
          <h3 className={styles.cardHeading}>Mulheres que Empreendem ({womenCourse.items.length})</h3>
          <button
            type="button"
            className={styles.btnForest}
            onClick={() =>
              onChange({
                ...content,
                womenCourse: {
                  ...womenCourse,
                  items: [
                    ...womenCourse.items,
                    { id: `wc-${Date.now()}`, name: 'Nova Participante', country: 'Moçambique', image: '/abn-logo.png' },
                  ],
                },
              })
            }
          >
            <Plus size={14} /> Adicionar Cartão
          </button>
        </div>
        {womenCourse.items.map((wc, idx) => (
          <div key={wc.id} className={styles.subList}>
            <div className={styles.grid2}>
              <TextField
                label="Nome"
                value={wc.name}
                onChange={(v) => {
                  const items = [...womenCourse.items];
                  items[idx] = { ...wc, name: v };
                  onChange({ ...content, womenCourse: { ...womenCourse, items } });
                }}
              />
              <TextField
                label="País"
                value={wc.country}
                onChange={(v) => {
                  const items = [...womenCourse.items];
                  items[idx] = { ...wc, country: v };
                  onChange({ ...content, womenCourse: { ...womenCourse, items } });
                }}
              />
            </div>
            <ImageField
              label="Imagem do Cartão"
              value={wc.image}
              onChange={(v) => {
                const items = [...womenCourse.items];
                items[idx] = { ...wc, image: v };
                onChange({ ...content, womenCourse: { ...womenCourse, items } });
              }}
              registerUpload={registerUpload}
            />
          </div>
        ))}
      </div>

      <div className={styles.card}>
        <div className={styles.cardTitleRow}>
          <h3 className={styles.cardHeading}>Perguntas Frequentes (FAQ)</h3>
          <button
            type="button"
            className={styles.btnForest}
            onClick={() =>
              onChange({
                ...content,
                faq: {
                  ...faq,
                  items: [...faq.items, { question: 'Nova Pergunta?', answer: 'Resposta detalhada.' }],
                },
              })
            }
          >
            <Plus size={14} /> Nova Pergunta
          </button>
        </div>
        {faq.items.map((q, idx) => (
          <ArrayItemCard
            key={idx}
            title={`FAQ #${idx + 1}: ${q.question}`}
            index={idx}
            total={faq.items.length}
            onMove={(dir) => onChange({ ...content, faq: { ...faq, items: moveArrayItem(faq.items, idx, dir) } })}
            onDelete={() => onChange({ ...content, faq: { ...faq, items: faq.items.filter((_, i) => i !== idx) } })}
          >
            <TextField
              label="Pergunta"
              value={q.question}
              onChange={(v) => {
                const items = [...faq.items];
                items[idx] = { ...q, question: v };
                onChange({ ...content, faq: { ...faq, items } });
              }}
            />
            <TextAreaField
              label="Resposta"
              value={q.answer}
              onChange={(v) => {
                const items = [...faq.items];
                items[idx] = { ...q, answer: v };
                onChange({ ...content, faq: { ...faq, items } });
              }}
            />
          </ArrayItemCard>
        ))}
      </div>

      <div className={styles.card}>
        <h3 className={styles.cardHeading}>Faixa de Redes Sociais</h3>
        <div className={styles.grid2}>
          <TextField label="Etiqueta" value={socialBand.eyebrow} onChange={(v) => onChange({ ...content, socialBand: { ...socialBand, eyebrow: v } })} />
          <TextField label="Título" value={socialBand.title} onChange={(v) => onChange({ ...content, socialBand: { ...socialBand, title: v } })} />
        </div>
        {socialBand.items.map((s, idx) => (
          <div key={s.id} className={styles.grid2}>
            <TextField
              label={`${s.name} — Nome visível`}
              value={s.handle}
              onChange={(v) => {
                const items = [...socialBand.items];
                items[idx] = { ...s, handle: v };
                onChange({ ...content, socialBand: { ...socialBand, items } });
              }}
            />
            <TextField
              label={`${s.name} — Link`}
              value={s.href}
              onChange={(v) => {
                const items = [...socialBand.items];
                items[idx] = { ...s, href: v };
                onChange({ ...content, socialBand: { ...socialBand, items } });
              }}
            />
          </div>
        ))}
      </div>
    </>
  );
}
