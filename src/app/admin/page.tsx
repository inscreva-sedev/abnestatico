'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ExternalLink, Globe, Lock, LogOut } from 'lucide-react';
import { useSiteContent } from '@/lib/ContentContext';
import {
  DEFAULT_GITHUB_CONFIG,
  GITHUB_CONFIG_STORAGE_KEY,
  GitHubConfig,
  hashPinSha256,
} from '@/lib/githubCms';
import { publishSiteContentToMongo } from '@/lib/mongoCms';
import {
  ConfigEditor,
  HeroEditor,
  IndividualsAndCompaniesEditor,
  MissionAndPresidentEditor,
  NavbarEditor,
  OpportunitiesAndEventsEditor,
  VideoDeckEditor,
} from '@/components/admin/AdminTopEditors';
import {
  ArticlesEditor,
  NetworkAndImpactEditor,
  PeopleEditor,
  ResearchEditor,
  VoicesAndFaqEditor,
} from '@/components/admin/AdminCommunityEditors';
import AdminPublishPanel from '@/components/admin/AdminPublishPanel';
import styles from './admin.module.css';

type TabKey =
  | 'publish'
  | 'config'
  | 'navbar'
  | 'hero'
  | 'mission'
  | 'video'
  | 'offers'
  | 'events'
  | 'articles'
  | 'research'
  | 'people'
  | 'network'
  | 'voices';

const SESSION_KEY = 'abn_admin_session_hash_v1';

export default function AdminDashboardPage() {
  const {
    content,
    hasLocalDraft,
    lastSavedAt,
    storageError,
    dbSource,
    clearStorageError,
    updateAndSaveDraft,
    markPublished,
    resetLocalDraft,
    pendingUploads,
    registerPendingUpload,
  } = useSiteContent();

  const [sessionHash, setSessionHash] = useState<string>('');
  const [pinInput, setPinInput] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<TabKey>('articles');
  const [ghConfig, setGhConfig] = useState<GitHubConfig>(DEFAULT_GITHUB_CONFIG);
  const [quickPublishing, setQuickPublishing] = useState(false);
  const [quickFeedback, setQuickFeedback] = useState<string | null>(null);
  const [quickError, setQuickError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (!active) return;
      try {
        const savedSession = sessionStorage.getItem(SESSION_KEY) || '';
        setSessionHash(savedSession);
        const savedGh = localStorage.getItem(GITHUB_CONFIG_STORAGE_KEY);
        if (savedGh) {
          setGhConfig({ ...DEFAULT_GITHUB_CONFIG, ...JSON.parse(savedGh) });
        }
      } catch {
        // Ignore storage errors cleanly
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const isAuthenticated = Boolean(sessionHash) && sessionHash === content.config.adminPinHash;

  useEffect(() => {
    if (!isAuthenticated || !hasLocalDraft) return;
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [isAuthenticated, hasLocalDraft]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    const enteredHash = await hashPinSha256(pinInput.trim());
    if (enteredHash === content.config.adminPinHash) {
      setSessionHash(enteredHash);
      try {
        sessionStorage.setItem(SESSION_KEY, enteredHash);
      } catch {
        // Ignore
      }
      setPinInput('');
    } else {
      setLoginError('PIN incorreto. Tente novamente.');
    }
  };

  const handleLogout = () => {
    setSessionHash('');
    try {
      sessionStorage.removeItem(SESSION_KEY);
    } catch {
      // Ignore
    }
  };

  const handleQuickPublish = async () => {
    setQuickError(null);
    setQuickPublishing(true);
    setQuickFeedback(null);
    try {
      const res = await publishSiteContentToMongo(content, pendingUploads, sessionHash);
      markPublished(res.publishedContent);
      setQuickFeedback(
        res.uploadedCount > 0
          ? `Gravado no MongoDB com ${res.uploadedCount} ficheiro(s)!`
          : 'Gravado e publicado no MongoDB!'
      );
    } catch (err) {
      setQuickError(err instanceof Error ? err.message : 'Falha ao gravar no MongoDB.');
      setActiveTab('publish');
    } finally {
      setQuickPublishing(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className={styles.loginPage}>
        <form className={styles.loginCard} onSubmit={handleLogin}>
          <div className={styles.loginLogoRow}>
            <img src="/abn-logo.png" alt="ABN Logo" width={46} height={46} style={{ objectFit: 'contain' }} />
            <div>
              <h1 className={styles.loginTitle}>Painel Admin ABN</h1>
              <p className={styles.loginSubtitle}>Gestão completa de conteúdos e imagens</p>
            </div>
          </div>

          {loginError && <div className={styles.errorBox}>{loginError}</div>}

          <div className={styles.field}>
            <label htmlFor="admin-pin" className={styles.label}>
              PIN de Administrador
            </label>
            <input
              id="admin-pin"
              type="password"
              required
              autoFocus
              className={styles.input}
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
              placeholder="Introduza o seu PIN"
            />
          </div>

          <button type="submit" className={styles.btnForest} style={{ width: '100%', padding: '0.8rem' }}>
            <Lock size={15} />
            <span>Entrar na Dashboard</span>
          </button>

          <Link
            href="/"
            style={{
              textAlign: 'center',
              fontSize: '0.84rem',
              color: '#4b5563',
              textDecoration: 'underline',
            }}
          >
            Voltar ao site público
          </Link>
        </form>
      </div>
    );
  }

  const navGroups: {
    group: string;
    items: { key: TabKey; label: string; count?: number }[];
  }[] = [
    {
      group: 'Publicação & Sistema',
      items: [
        { key: 'publish', label: 'Publicar & Segurança' },
        { key: 'config', label: 'Configurações & Rodapé' },
        { key: 'navbar', label: 'Menu de Navegação', count: content.navbar.links.length },
      ],
    },
    {
      group: 'Topo & Institucional',
      items: [
        { key: 'hero', label: 'Capa (Hero)' },
        { key: 'mission', label: 'Quem Somos & Presidente' },
        { key: 'video', label: 'Vídeo Institucional', count: content.institutionalVideo.slides.length },
      ],
    },
    {
      group: 'Programas & Eventos',
      items: [
        {
          key: 'offers',
          label: 'Indivíduos & Empresas',
          count: content.forIndividuals.offers.length + content.forCompanies.services.length,
        },
        {
          key: 'events',
          label: 'Oportunidades & Eventos',
          count: content.events.upcoming.length + content.events.past.length,
        },
      ],
    },
    {
      group: 'Pessoas, Notícias & Rede',
      items: [
        { key: 'articles', label: 'Notícias & Comunicados', count: content.articles.items.length },
        { key: 'research', label: 'Artigos & Pesquisas', count: content.research?.items.length || 0 },
        {
          key: 'people',
          label: 'Especialistas & Equipa',
          count: content.specialists.items.length + content.team.items.length,
        },
        {
          key: 'network',
          label: 'Países, Parceiros & Impacto',
          count: content.representations.items.length + content.partners.items.length,
        },
        {
          key: 'voices',
          label: 'Testemunhos, Mulheres & FAQ',
          count: content.testimonials.items.length + content.faq.items.length,
        },
      ],
    },
  ];

  const allFlatTabs = navGroups.flatMap((g) => g.items);

  return (
    <div className={styles.shell}>
      <header className={styles.topBar}>
        <div className={styles.topLeft}>
          <img src="/abn-logo.png" alt="ABN Logo" width={36} height={36} style={{ objectFit: 'contain' }} />
          <div>
            <p className={styles.brandTitle}>Dashboard CMS — ABN AfroBiz Network</p>
          </div>
        </div>

        <div className={styles.topActions}>
          {quickFeedback ? (
            <span className={styles.statusPillDraft}>{quickFeedback}</span>
          ) : hasLocalDraft ? (
            <span className={styles.statusPillDraft}>Alterações por publicar</span>
          ) : (
            <span className={styles.statusPillClean}>
              {dbSource === 'mongodb' ? 'Sincronizado (MongoDB)' : 'Versão publicada'}
            </span>
          )}

          <Link href="/" target="_blank" className={styles.btnOutlineLight}>
            <ExternalLink size={14} />
            <span>Pré-visualizar Site</span>
          </Link>

          <button
            type="button"
            className={styles.btnGold}
            onClick={handleQuickPublish}
            disabled={quickPublishing}
          >
            <Globe size={14} />
            <span>{quickPublishing ? 'A publicar...' : 'Publicar no Site'}</span>
          </button>

          <button type="button" className={styles.btnOutlineLight} onClick={handleLogout} title="Terminar sessão">
            <LogOut size={14} />
            <span>Sair</span>
          </button>
        </div>
      </header>

      <div className={styles.mobileNavSelect}>
        <select
          className={styles.select}
          value={activeTab}
          onChange={(e) => setActiveTab(e.target.value as TabKey)}
        >
          {allFlatTabs.map((t) => (
            <option key={t.key} value={t.key}>
              {t.label}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.workspace}>
        <aside className={styles.sidebar}>
          {navGroups.map((group) => (
            <div key={group.group}>
              <div className={styles.navGroupLabel}>{group.group}</div>
              <div className={styles.navGroupList}>
                {group.items.map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    className={`${styles.navBtn} ${activeTab === item.key ? styles.navBtnActive : ''}`}
                    onClick={() => setActiveTab(item.key)}
                  >
                    <span>{item.label}</span>
                    {item.count !== undefined && <span className={styles.navCount}>{item.count}</span>}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </aside>

        <main className={styles.mainContent}>
          {storageError && (
            <div className={styles.errorBox} style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem' }}>
              <span>{storageError}</span>
              <button type="button" className={styles.btnSecondary} onClick={clearStorageError}>
                Fechar
              </button>
            </div>
          )}
          {lastSavedAt && hasLocalDraft && !storageError && activeTab !== 'publish' && (
            <div style={{ fontSize: '0.78rem', color: '#065f46', marginBottom: '0.85rem', fontWeight: 600 }}>
              Rascunho guardado automaticamente neste navegador às {new Date(lastSavedAt).toLocaleTimeString('pt-PT', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}. Para tornar público para todos, clique em &quot;Publicar no Site&quot;.
            </div>
          )}
          {activeTab === 'publish' && (
            <AdminPublishPanel
              content={content}
              hasLocalDraft={hasLocalDraft}
              pendingUploads={pendingUploads}
              adminPinHash={sessionHash}
              ghConfig={ghConfig}
              setGhConfig={setGhConfig}
              externalError={quickError}
              onClearExternalError={() => setQuickError(null)}
              onChangeContent={updateAndSaveDraft}
              onPublishSuccess={(publishedContent) => {
                markPublished(publishedContent);
              }}
              onResetDraft={resetLocalDraft}
              onUpdateSessionHash={(newHash) => {
                setSessionHash(newHash);
                try {
                  sessionStorage.setItem(SESSION_KEY, newHash);
                } catch {
                  // Ignore
                }
              }}
            />
          )}
          {activeTab === 'config' && (
            <ConfigEditor content={content} onChange={updateAndSaveDraft} registerUpload={registerPendingUpload} />
          )}
          {activeTab === 'navbar' && (
            <NavbarEditor content={content} onChange={updateAndSaveDraft} registerUpload={registerPendingUpload} />
          )}
          {activeTab === 'hero' && (
            <HeroEditor content={content} onChange={updateAndSaveDraft} registerUpload={registerPendingUpload} />
          )}
          {activeTab === 'mission' && (
            <MissionAndPresidentEditor content={content} onChange={updateAndSaveDraft} registerUpload={registerPendingUpload} />
          )}
          {activeTab === 'video' && (
            <VideoDeckEditor content={content} onChange={updateAndSaveDraft} registerUpload={registerPendingUpload} />
          )}
          {activeTab === 'offers' && (
            <IndividualsAndCompaniesEditor content={content} onChange={updateAndSaveDraft} registerUpload={registerPendingUpload} />
          )}
          {activeTab === 'events' && (
            <OpportunitiesAndEventsEditor content={content} onChange={updateAndSaveDraft} registerUpload={registerPendingUpload} />
          )}
          {activeTab === 'articles' && (
            <ArticlesEditor content={content} onChange={updateAndSaveDraft} registerUpload={registerPendingUpload} />
          )}
          {activeTab === 'research' && (
            <ResearchEditor content={content} onChange={updateAndSaveDraft} registerUpload={registerPendingUpload} />
          )}
          {activeTab === 'people' && (
            <PeopleEditor content={content} onChange={updateAndSaveDraft} registerUpload={registerPendingUpload} />
          )}
          {activeTab === 'network' && (
            <NetworkAndImpactEditor content={content} onChange={updateAndSaveDraft} registerUpload={registerPendingUpload} />
          )}
          {activeTab === 'voices' && (
            <VoicesAndFaqEditor content={content} onChange={updateAndSaveDraft} registerUpload={registerPendingUpload} />
          )}
        </main>
      </div>
    </div>
  );
}
