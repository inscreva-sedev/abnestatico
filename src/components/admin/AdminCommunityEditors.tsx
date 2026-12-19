'use client';

import React, { useRef, useState } from 'react';
import { ArrowDown, ArrowUp, ChevronDown, ChevronUp, Plus, Search, Trash2 } from 'lucide-react';
import type { SiteContent } from '@/types/siteContent';
import type { PendingUpload } from '@/lib/ContentContext';
import { sortArticlesChronologically } from '@/lib/contentHelpers';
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
  const [searchTerm, setSearchTerm] = useState('');
  const normalizedQuery = searchTerm.trim().toLowerCase();
  const sortedItems = sortArticlesChronologically(articles.items);

  const updateArticles = (nextItems: typeof articles.items) => {
    onChange({
      ...content,
      articles: {
        ...articles,
        items: sortArticlesChronologically(nextItems),
      },
    });
  };

  return (
    <>
      <div className={styles.sectionHeader}>
        <div>
          <h2 className={styles.sectionTitle}>Notícias & Comunicados ({articles.items.length})</h2>
          <p className={styles.sectionHint}>
            Organizadas automaticamente por ordem cronológica — as notícias mais recentes aparecem sempre primeiro.
          </p>
        </div>
        <button
          type="button"
          className={styles.btnForest}
          onClick={() => {
            setSearchTerm('');
            updateArticles([
              {
                id: `art-${Date.now()}`,
                type: 'news',
                location: 'Maputo · Moçambique',
                title: 'Nova Notícia ABN',
                date: new Date().toISOString().slice(0, 10),
                createdAt: Date.now(),
                desc: 'Escreva aqui o texto completo da notícia...',
                img: '/noticiadefautl.png',
              },
              ...sortedItems,
            ]);
          }}
        >
          <Plus size={15} /> Publicar Nova Notícia
        </button>
      </div>

      <div className={styles.card}>
        <div className={styles.grid2}>
          <TextField label="Etiqueta" value={articles.eyebrow} onChange={(v) => onChange({ ...content, articles: { ...articles, eyebrow: v } })} />
          <TextField label="Título da Secção" value={articles.title} onChange={(v) => onChange({ ...content, articles: { ...articles, title: v } })} />
        </div>
        <div className={styles.field}>
          <label className={styles.label} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
            <Search size={13} /> Pesquisar notícias
          </label>
          <input
            type="search"
            className={styles.input}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Filtrar por título, localização ou data..."
          />
        </div>
      </div>

      {sortedItems.map((art, idx) => {
        if (normalizedQuery) {
          const haystack = `${art.title} ${art.location} ${art.date} ${art.type}`.toLowerCase();
          if (!haystack.includes(normalizedQuery)) return null;
        }
        return (
          <ArrayItemCard
            key={art.id}
            title={`${art.hidden ? '[OCULTA] ' : ''}${art.date ? `${art.date} · ` : ''}${art.title || `Notícia #${idx + 1}`}`}
            index={idx}
            total={sortedItems.length}
            onMove={(dir) =>
              onChange({
                ...content,
                articles: { ...articles, items: moveArrayItem(sortedItems, idx, dir) },
              })
            }
            onDelete={() => updateArticles(sortedItems.filter((item) => item.id !== art.id))}
          >
            <div className={styles.grid2}>
              <TextField
                label="Título"
                value={art.title}
                onChange={(v) => {
                  const items = [...sortedItems];
                  items[idx] = { ...art, title: v };
                  onChange({ ...content, articles: { ...articles, items } });
                }}
              />
              <SelectField
                label="Categoria"
                value={art.type}
                onChange={(v) => {
                  const items = [...sortedItems];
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
                  const items = [...sortedItems];
                  items[idx] = { ...art, location: v };
                  onChange({ ...content, articles: { ...articles, items } });
                }}
              />
              <TextField
                label="Data de Publicação"
                type="date"
                value={art.date}
                onChange={(v) => {
                  const items = [...sortedItems];
                  items[idx] = { ...art, date: v };
                  updateArticles(items);
                }}
              />
              <SelectField
                label="Visibilidade no site"
                value={art.hidden ? 'hidden' : 'published'}
                onChange={(v) => {
                  const items = [...sortedItems];
                  items[idx] = { ...art, hidden: v === 'hidden' ? true : undefined };
                  onChange({ ...content, articles: { ...articles, items } });
                }}
                options={[
                  { label: 'Publicada (visível)', value: 'published' },
                  { label: 'Oculta (rascunho)', value: 'hidden' },
                ]}
              />
            </div>
            <ImageField
              label="Imagem de Capa"
              value={art.img}
              onChange={(v) => {
                const items = [...sortedItems];
                items[idx] = { ...art, img: v };
                onChange({ ...content, articles: { ...articles, items } });
              }}
              registerUpload={registerUpload}
            />
            <PdfField
              label="Documento PDF (opcional — edital, comunicado, programa...)"
              value={art.pdfUrl || ''}
              onChange={(v) => {
                const items = [...sortedItems];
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
                const items = [...sortedItems];
                items[idx] = { ...art, pdfLabel: v || undefined };
                onChange({ ...content, articles: { ...articles, items } });
              }}
            />
            <div className={styles.grid2}>
              <TextField
                label="Botão externo — Texto (opcional)"
                value={art.ctaLabel || ''}
                placeholder="Ex.: Inscrever-se"
                onChange={(v) => {
                  const items = [...sortedItems];
                  items[idx] = { ...art, ctaLabel: v || undefined };
                  onChange({ ...content, articles: { ...articles, items } });
                }}
              />
              <TextField
                label="Botão externo — Link URL (opcional)"
                value={art.ctaUrl || ''}
                placeholder="https://..."
                onChange={(v) => {
                  const items = [...sortedItems];
                  items[idx] = { ...art, ctaUrl: v || undefined };
                  onChange({ ...content, articles: { ...articles, items } });
                }}
              />
            </div>
            <TextAreaField
              label="Conteúdo Completo"
              value={art.desc}
              onChange={(v) => {
                const items = [...sortedItems];
                items[idx] = { ...art, desc: v };
                onChange({ ...content, articles: { ...articles, items } });
              }}
              rows={5}
            />
          </ArrayItemCard>
        );
      })}
    </>
  );
}

export function PeopleEditor({ content, onChange, registerUpload }: EditorProps) {
  const { specialists, team } = content;
  const [subTab, setSubTab] = useState<'specialists' | 'team'>('specialists');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedSpecialistIds, setExpandedSpecialistIds] = useState<string[]>([]);
  const [expandedTeamIds, setExpandedTeamIds] = useState<string[]>([]);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const topListRef = useRef<HTMLDivElement | null>(null);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const toggleSpecialist = (id: string) => {
    setExpandedSpecialistIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleTeamMember = (id: string) => {
    setExpandedTeamIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAddSpecialist = () => {
    const newId = `sp-${Date.now()}`;
    setSubTab('specialists');
    setSearchQuery('');
    setRecentlyAddedId(newId);
    setExpandedSpecialistIds([newId]);
    onChange({
      ...content,
      specialists: {
        ...specialists,
        items: [
          {
            id: newId,
            name: 'Novo Especialista',
            role: 'Consultor & Mentor',
            department: 'Área de Especialidade',
            country: 'Moçambique',
            expertise: ['Mentoria'],
            category: 'Desenvolvimento',
            image: '/abn-logo.png',
            bio: 'Biografia profissional.',
          },
          ...specialists.items,
        ],
      },
    });
    setTimeout(() => {
      topListRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const handleAddTeamMember = () => {
    const newId = `t-${Date.now()}`;
    setSubTab('team');
    setRecentlyAddedId(newId);
    setExpandedTeamIds([newId]);
    onChange({
      ...content,
      team: {
        ...team,
        items: [
          {
            id: newId,
            name: 'Novo Membro',
            role: 'Cargo',
            department: 'Direcção',
            expertise: ['Gestão'],
            image: '/abn-logo.png',
          },
          ...team.items,
        ],
      },
    });
    setTimeout(() => {
      topListRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const allSpecialistsExpanded =
    specialists.items.length > 0 &&
    specialists.items.every((sp) => expandedSpecialistIds.includes(sp.id));

  return (
    <>
      <div className={styles.sectionHeader}>
        <div>
          <h2 className={styles.sectionTitle}>Especialistas & Equipa Diretiva</h2>
          <p className={styles.sectionHint}>
            Novos registos aparecem imediatamente no topo da lista. Clique num perfil para expandir e editar.
          </p>
        </div>
        {subTab === 'specialists' ? (
          <button type="button" className={styles.btnForest} onClick={handleAddSpecialist}>
            <Plus size={15} /> Novo Especialista
          </button>
        ) : (
          <button type="button" className={styles.btnForest} onClick={handleAddTeamMember}>
            <Plus size={15} /> Novo Membro Equipa
          </button>
        )}
      </div>

      <div className={styles.subTabBar}>
        <button
          type="button"
          className={`${styles.subTabBtn} ${subTab === 'specialists' ? styles.subTabBtnActive : ''}`}
          onClick={() => setSubTab('specialists')}
        >
          Especialistas ({specialists.items.length})
        </button>
        <button
          type="button"
          className={`${styles.subTabBtn} ${subTab === 'team' ? styles.subTabBtnActive : ''}`}
          onClick={() => setSubTab('team')}
        >
          Equipa Diretiva ({team.items.length})
        </button>
      </div>

      {subTab === 'specialists' && (
        <>
          <div className={styles.card}>
            <div className={styles.cardTitleRow}>
              <h3 className={styles.cardHeading}>Secção Especialistas</h3>
              <button
                type="button"
                className={styles.btnSecondary}
                onClick={() =>
                  setExpandedSpecialistIds(
                    allSpecialistsExpanded ? [] : specialists.items.map((sp) => sp.id)
                  )
                }
              >
                {allSpecialistsExpanded ? 'Recolher todos' : 'Expandir todos'}
              </button>
            </div>
            <div className={styles.grid2}>
              <TextField label="Etiqueta" value={specialists.eyebrow} onChange={(v) => onChange({ ...content, specialists: { ...specialists, eyebrow: v } })} />
              <TextField label="Título" value={specialists.title} onChange={(v) => onChange({ ...content, specialists: { ...specialists, title: v } })} />
            </div>
            <TextField label="Subtítulo" value={specialists.subtitle} onChange={(v) => onChange({ ...content, specialists: { ...specialists, subtitle: v } })} />
            <div className={styles.field}>
              <label className={styles.label} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                <Search size={13} /> Pesquisar especialistas
              </label>
              <input
                type="search"
                className={styles.input}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filtrar por nome, área, cargo ou país..."
              />
            </div>
          </div>

          <div ref={topListRef} />

          {specialists.items.map((sp, idx) => {
            if (normalizedQuery) {
              const haystack = `${sp.name} ${sp.department} ${sp.role} ${sp.country} ${sp.expertise.join(' ')}`.toLowerCase();
              if (!haystack.includes(normalizedQuery)) return null;
            }
            const isExpanded = expandedSpecialistIds.includes(sp.id);
            const isNew = recentlyAddedId === sp.id;

            return (
              <div
                key={sp.id}
                className={`${styles.collapsibleCard} ${isNew ? styles.collapsibleCardNew : ''}`}
              >
                <div className={styles.collapsibleHeader}>
                  <button
                    type="button"
                    className={styles.collapsibleSummary}
                    onClick={() => toggleSpecialist(sp.id)}
                    aria-expanded={isExpanded}
                  >
                    <img
                      src={sp.image || '/abn-logo.png'}
                      alt={sp.name}
                      className={styles.collapsibleAvatar}
                    />
                    <div className={styles.collapsibleMeta}>
                      <div className={styles.collapsibleNameRow}>
                        <span className={styles.collapsibleName}>{sp.name || `Especialista #${idx + 1}`}</span>
                        {isNew && <span className={styles.newBadge}>Novo</span>}
                      </div>
                      <span className={styles.collapsibleSub}>
                        {sp.department} · {sp.country}
                      </span>
                    </div>
                  </button>

                  <div className={styles.itemControls}>
                    <button
                      type="button"
                      className={styles.btnSecondary}
                      onClick={() => toggleSpecialist(sp.id)}
                    >
                      {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                      <span>{isExpanded ? 'Recolher' : 'Editar'}</span>
                    </button>
                    <button
                      type="button"
                      className={styles.iconBtn}
                      disabled={idx === 0}
                      onClick={() =>
                        onChange({
                          ...content,
                          specialists: { ...specialists, items: moveArrayItem(specialists.items, idx, -1) },
                        })
                      }
                      title="Mover para cima"
                    >
                      <ArrowUp size={14} />
                    </button>
                    <button
                      type="button"
                      className={styles.iconBtn}
                      disabled={idx === specialists.items.length - 1}
                      onClick={() =>
                        onChange({
                          ...content,
                          specialists: { ...specialists, items: moveArrayItem(specialists.items, idx, 1) },
                        })
                      }
                      title="Mover para baixo"
                    >
                      <ArrowDown size={14} />
                    </button>
                    <button
                      type="button"
                      className={styles.btnDanger}
                      onClick={() =>
                        onChange({
                          ...content,
                          specialists: {
                            ...specialists,
                            items: specialists.items.filter((_, i) => i !== idx),
                          },
                        })
                      }
                      title="Eliminar"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>

                {isExpanded && (
                  <div className={styles.collapsibleBody}>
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
                  </div>
                )}
              </div>
            );
          })}
        </>
      )}

      {subTab === 'team' && (
        <>
          <div className={styles.card}>
            <div className={styles.cardTitleRow}>
              <h3 className={styles.cardHeading}>A Nossa Equipa ({team.items.length})</h3>
              <button type="button" className={styles.btnForest} onClick={handleAddTeamMember}>
                <Plus size={14} /> Novo Membro Equipa
              </button>
            </div>
            <div className={styles.grid2}>
              <TextField label="Etiqueta" value={team.eyebrow} onChange={(v) => onChange({ ...content, team: { ...team, eyebrow: v } })} />
              <TextField label="Título" value={team.title} onChange={(v) => onChange({ ...content, team: { ...team, title: v } })} />
            </div>
          </div>

          <div ref={topListRef} />

          {team.items.map((member, idx) => {
            const isExpanded = expandedTeamIds.includes(member.id);
            const isNew = recentlyAddedId === member.id;

            return (
              <div
                key={member.id}
                className={`${styles.collapsibleCard} ${isNew ? styles.collapsibleCardNew : ''}`}
              >
                <div className={styles.collapsibleHeader}>
                  <button
                    type="button"
                    className={styles.collapsibleSummary}
                    onClick={() => toggleTeamMember(member.id)}
                    aria-expanded={isExpanded}
                  >
                    <img
                      src={member.image || '/abn-logo.png'}
                      alt={member.name}
                      className={styles.collapsibleAvatar}
                    />
                    <div className={styles.collapsibleMeta}>
                      <div className={styles.collapsibleNameRow}>
                        <span className={styles.collapsibleName}>{member.name}</span>
                        {isNew && <span className={styles.newBadge}>Novo</span>}
                      </div>
                      <span className={styles.collapsibleSub}>{member.role}</span>
                    </div>
                  </button>

                  <div className={styles.itemControls}>
                    <button
                      type="button"
                      className={styles.btnSecondary}
                      onClick={() => toggleTeamMember(member.id)}
                    >
                      {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                      <span>{isExpanded ? 'Recolher' : 'Editar'}</span>
                    </button>
                    <button
                      type="button"
                      className={styles.iconBtn}
                      disabled={idx === 0}
                      onClick={() =>
                        onChange({
                          ...content,
                          team: { ...team, items: moveArrayItem(team.items, idx, -1) },
                        })
                      }
                      title="Mover para cima"
                    >
                      <ArrowUp size={14} />
                    </button>
                    <button
                      type="button"
                      className={styles.iconBtn}
                      disabled={idx === team.items.length - 1}
                      onClick={() =>
                        onChange({
                          ...content,
                          team: { ...team, items: moveArrayItem(team.items, idx, 1) },
                        })
                      }
                      title="Mover para baixo"
                    >
                      <ArrowDown size={14} />
                    </button>
                    <button
                      type="button"
                      className={styles.btnDanger}
                      onClick={() =>
                        onChange({
                          ...content,
                          team: { ...team, items: team.items.filter((_, i) => i !== idx) },
                        })
                      }
                      title="Eliminar"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>

                {isExpanded && (
                  <div className={styles.collapsibleBody}>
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
                  </div>
                )}
              </div>
            );
          })}
        </>
      )}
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
            <ImageField
              label="Foto do Representante (opcional)"
              value={rep.image || ''}
              onChange={(v) => {
                const items = [...representations.items];
                items[idx] = { ...rep, image: v || undefined };
                onChange({ ...content, representations: { ...representations, items } });
              }}
              registerUpload={registerUpload}
            />
            <TextAreaField
              label="Biografia do Representante (opcional)"
              value={rep.bio || ''}
              onChange={(v) => {
                const items = [...representations.items];
                items[idx] = { ...rep, bio: v || undefined };
                onChange({ ...content, representations: { ...representations, items } });
              }}
              rows={3}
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
        <h3 className={styles.cardHeading}>Galeria Institucional (A ABN em imagens)</h3>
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
            <TextField
              label="Link de Vídeo YouTube / Vimeo (opcional — substitui a imagem)"
              value={mg.videoUrl || ''}
              placeholder="https://www.youtube.com/watch?v=... ou https://vimeo.com/..."
              onChange={(v) => {
                const items = [...mediaGallery.items];
                items[idx] = { ...mg, videoUrl: v || undefined };
                onChange({ ...content, mediaGallery: { ...mediaGallery, items } });
              }}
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

export function ResearchEditor({ content, onChange, registerUpload }: EditorProps) {
  const research = content.research || {
    eyebrow: 'Conhecimento & Publicações',
    title: 'Artigos & Pesquisas',
    subtitle: 'Estudos, relatórios e análises técnicas produzidos pela rede ABN.',
    items: [],
  };
  const [searchTerm, setSearchTerm] = useState('');
  const normalizedQuery = searchTerm.trim().toLowerCase();

  const updateResearch = (next: typeof research) => {
    onChange({ ...content, research: next });
  };

  return (
    <>
      <div className={styles.sectionHeader}>
        <div>
          <h2 className={styles.sectionTitle}>Artigos & Pesquisas ({research.items.length})</h2>
          <p className={styles.sectionHint}>
            Publique artigos, pesquisas, estudos e relatórios com resumo, texto completo, capa e PDF para download.
          </p>
        </div>
        <button
          type="button"
          className={styles.btnForest}
          onClick={() => {
            setSearchTerm('');
            updateResearch({
              ...research,
              items: [
                {
                  id: `res-${Date.now()}`,
                  category: 'pesquisa',
                  title: 'Nova Pesquisa / Artigo ABN',
                  author: 'Equipa ABN',
                  date: new Date().toISOString().slice(0, 10),
                  summary: 'Breve resumo da pesquisa ou artigo...',
                  body: 'Escreva aqui o conteúdo completo ou notas metodológicas...',
                },
                ...research.items,
              ],
            });
          }}
        >
          <Plus size={15} /> Novo Artigo / Pesquisa
        </button>
      </div>

      <div className={styles.card}>
        <div className={styles.grid2}>
          <TextField
            label="Etiqueta"
            value={research.eyebrow}
            onChange={(v) => updateResearch({ ...research, eyebrow: v })}
          />
          <TextField
            label="Título da Secção"
            value={research.title}
            onChange={(v) => updateResearch({ ...research, title: v })}
          />
        </div>
        <TextField
          label="Subtítulo"
          value={research.subtitle}
          onChange={(v) => updateResearch({ ...research, subtitle: v })}
        />
        <div className={styles.field}>
          <label className={styles.label} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
            <Search size={13} /> Pesquisar artigos e pesquisas
          </label>
          <input
            type="search"
            className={styles.input}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Filtrar por título, autor, data ou categoria..."
          />
        </div>
      </div>

      {research.items.length === 0 && (
        <div className={styles.card}>
          <p style={{ margin: 0, color: '#4b5563', fontSize: '0.9rem' }}>
            Ainda não existem artigos ou pesquisas. Clique em <strong>Novo Artigo / Pesquisa</strong> acima para começar — a secção aparece automaticamente na página inicial assim que houver pelo menos um item publicado.
          </p>
        </div>
      )}

      {research.items.map((item, idx) => {
        if (normalizedQuery) {
          const haystack = `${item.title} ${item.author} ${item.date} ${item.category}`.toLowerCase();
          if (!haystack.includes(normalizedQuery)) return null;
        }
        return (
          <ArrayItemCard
            key={item.id}
            title={`${item.hidden ? '[OCULTO] ' : ''}${item.title || `Item #${idx + 1}`}`}
            index={idx}
            total={research.items.length}
            onMove={(dir) =>
              updateResearch({ ...research, items: moveArrayItem(research.items, idx, dir) })
            }
            onDelete={() =>
              updateResearch({
                ...research,
                items: research.items.filter((_, i) => i !== idx),
              })
            }
          >
            <div className={styles.grid2}>
              <TextField
                label="Título"
                value={item.title}
                onChange={(v) => {
                  const items = [...research.items];
                  items[idx] = { ...item, title: v };
                  updateResearch({ ...research, items });
                }}
              />
              <SelectField
                label="Tipo"
                value={item.category}
                onChange={(v) => {
                  const items = [...research.items];
                  items[idx] = {
                    ...item,
                    category: v as 'artigo' | 'pesquisa' | 'estudo' | 'relatorio',
                  };
                  updateResearch({ ...research, items });
                }}
                options={[
                  { label: 'Artigo', value: 'artigo' },
                  { label: 'Pesquisa', value: 'pesquisa' },
                  { label: 'Estudo', value: 'estudo' },
                  { label: 'Relatório', value: 'relatorio' },
                ]}
              />
              <TextField
                label="Autor(es)"
                value={item.author}
                onChange={(v) => {
                  const items = [...research.items];
                  items[idx] = { ...item, author: v };
                  updateResearch({ ...research, items });
                }}
              />
              <TextField
                label="Data (AAAA-MM-DD)"
                value={item.date}
                onChange={(v) => {
                  const items = [...research.items];
                  items[idx] = { ...item, date: v };
                  updateResearch({ ...research, items });
                }}
              />
              <SelectField
                label="Visibilidade no site"
                value={item.hidden ? 'hidden' : 'published'}
                onChange={(v) => {
                  const items = [...research.items];
                  items[idx] = { ...item, hidden: v === 'hidden' ? true : undefined };
                  updateResearch({ ...research, items });
                }}
                options={[
                  { label: 'Publicado (visível)', value: 'published' },
                  { label: 'Oculto (rascunho)', value: 'hidden' },
                ]}
              />
            </div>
            <ImageField
              label="Imagem de Capa (opcional)"
              value={item.image || ''}
              onChange={(v) => {
                const items = [...research.items];
                items[idx] = { ...item, image: v || undefined };
                updateResearch({ ...research, items });
              }}
              registerUpload={registerUpload}
            />
            <PdfField
              label="Documento PDF da Pesquisa / Artigo (opcional)"
              value={item.pdfUrl || ''}
              onChange={(v) => {
                const items = [...research.items];
                items[idx] = { ...item, pdfUrl: v || undefined };
                updateResearch({ ...research, items });
              }}
              registerUpload={registerUpload}
            />
            <TextField
              label="Texto do botão PDF (opcional)"
              value={item.pdfLabel || ''}
              placeholder="Descarregar PDF"
              onChange={(v) => {
                const items = [...research.items];
                items[idx] = { ...item, pdfLabel: v || undefined };
                updateResearch({ ...research, items });
              }}
            />
            <div className={styles.grid2}>
              <TextField
                label="Link externo — Texto (opcional)"
                value={item.externalLabel || ''}
                placeholder="Ex.: Ler fonte original"
                onChange={(v) => {
                  const items = [...research.items];
                  items[idx] = { ...item, externalLabel: v || undefined };
                  updateResearch({ ...research, items });
                }}
              />
              <TextField
                label="Link externo — URL (opcional)"
                value={item.externalUrl || ''}
                placeholder="https://..."
                onChange={(v) => {
                  const items = [...research.items];
                  items[idx] = { ...item, externalUrl: v || undefined };
                  updateResearch({ ...research, items });
                }}
              />
            </div>
            <TextAreaField
              label="Resumo (mostrado no cartão)"
              value={item.summary}
              onChange={(v) => {
                const items = [...research.items];
                items[idx] = { ...item, summary: v };
                updateResearch({ ...research, items });
              }}
              rows={2}
            />
            <TextAreaField
              label="Texto completo (mostrado ao abrir)"
              value={item.body || ''}
              onChange={(v) => {
                const items = [...research.items];
                items[idx] = { ...item, body: v };
                updateResearch({ ...research, items });
              }}
              rows={6}
            />
          </ArrayItemCard>
        );
      })}
    </>
  );
}
