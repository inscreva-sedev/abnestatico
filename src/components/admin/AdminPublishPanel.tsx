'use client';

import React, { useState } from 'react';
import { CheckCircle2, Database, Download, Globe, KeyRound, RotateCcw, Upload } from 'lucide-react';
import type { SiteContent } from '@/types/siteContent';
import { defaultSiteContent, PendingUpload } from '@/lib/ContentContext';
import {
  GitHubConfig,
  GITHUB_CONFIG_STORAGE_KEY,
  hashPinSha256,
  publishSiteContentToGitHub,
  testGitHubConnection,
} from '@/lib/githubCms';
import { publishSiteContentToMongo } from '@/lib/mongoCms';
import { TextField } from './AdminFields';
import styles from '@/app/admin/admin.module.css';

interface PublishPanelProps {
  content: SiteContent;
  hasLocalDraft: boolean;
  pendingUploads: Record<string, PendingUpload>;
  adminPinHash: string;
  ghConfig: GitHubConfig;
  setGhConfig: (next: GitHubConfig) => void;
  externalError?: string | null;
  onClearExternalError?: () => void;
  onChangeContent: (next: SiteContent) => void;
  onPublishSuccess: (publishedContent: SiteContent) => void;
  onResetDraft: () => void;
  onUpdateSessionHash: (newHash: string) => void;
}

export default function AdminPublishPanel({
  content,
  hasLocalDraft,
  pendingUploads,
  adminPinHash,
  ghConfig,
  setGhConfig,
  externalError,
  onClearExternalError,
  onChangeContent,
  onPublishSuccess,
  onResetDraft,
  onUpdateSessionHash,
}: PublishPanelProps) {
  const [testing, setTesting] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [publishingMongo, setPublishingMongo] = useState(false);
  const [publishMessage, setPublishMessage] = useState<string | null>(null);
  const [publishError, setPublishError] = useState<string | null>(null);

  const [newPin, setNewPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [pinMsg, setPinMsg] = useState<string | null>(null);

  const saveGhCfg = (next: GitHubConfig) => {
    setGhConfig(next);
    try {
      localStorage.setItem(GITHUB_CONFIG_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage warnings
    }
  };

  const handleTest = async () => {
    setTesting(true);
    setPublishError(null);
    setPublishMessage(null);
    onClearExternalError?.();
    try {
      const okMsg = await testGitHubConnection(ghConfig);
      setPublishMessage(okMsg);
    } catch (err) {
      setPublishError(err instanceof Error ? err.message : 'Erro ao testar ligação GitHub.');
    } finally {
      setTesting(false);
    }
  };

  const handlePublishMongo = async () => {
    setPublishingMongo(true);
    setPublishError(null);
    setPublishMessage(null);
    onClearExternalError?.();
    try {
      const result = await publishSiteContentToMongo(content, pendingUploads, adminPinHash);
      onPublishSuccess(result.publishedContent);
      setPublishMessage(
        `Publicado com sucesso no MongoDB (${result.uploadedCount} novo(s) ficheiro(s)). As alterações já estão ativas para todos os visitantes em tempo real!`
      );
    } catch (err) {
      setPublishError(err instanceof Error ? err.message : 'Erro desconhecido ao gravar no MongoDB.');
    } finally {
      setPublishingMongo(false);
    }
  };

  const handlePublish = async () => {
    setPublishing(true);
    setPublishError(null);
    setPublishMessage(null);
    onClearExternalError?.();
    try {
      const result = await publishSiteContentToGitHub(ghConfig, content, pendingUploads);
      onPublishSuccess(result.publishedContent);
      setPublishMessage(
        `Publicado com sucesso no GitHub (commit ${result.commitSha.slice(0, 7)}) com ${result.uploadedCount} novo(s) ficheiro(s). O Vercel irá reconstruir o site automaticamente para todos os visitantes em ~1 minuto.`
      );
    } catch (err) {
      setPublishError(err instanceof Error ? err.message : 'Erro desconhecido ao publicar no GitHub.');
    } finally {
      setPublishing(false);
    }
  };

  const handlePinChange = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPin.trim().length < 4) {
      setPinMsg('O novo PIN deve ter pelo menos 4 caracteres.');
      return;
    }
    if (newPin !== confirmPin) {
      setPinMsg('Os dois campos do novo PIN não coincidem.');
      return;
    }
    const newHash = await hashPinSha256(newPin.trim());
    onChangeContent({
      ...content,
      config: { ...content.config, adminPinHash: newHash },
    });
    onUpdateSessionHash(newHash);
    setNewPin('');
    setConfirmPin('');
    setPinMsg('PIN atualizado no rascunho local! Clique em "Publicar no GitHub" para torná-lo permanente.');
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(content, null, 2) + '\n'], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'siteContent.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as Partial<SiteContent>;
        const merged: SiteContent = {
          ...defaultSiteContent,
          ...parsed,
          config: {
            ...defaultSiteContent.config,
            ...(parsed.config || {}),
            adminPinHash: parsed.config?.adminPinHash || content.config.adminPinHash,
          },
        };
        onChangeContent(merged);
        setPublishMessage('Ficheiro JSON importado para o rascunho local!');
        setPublishError(null);
      } catch {
        setPublishError('O ficheiro selecionado não é um JSON válido.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const activeError = publishError || externalError;

  return (
    <>
      <div className={styles.sectionHeader}>
        <div>
          <h2 className={styles.sectionTitle}>Publicar no Site & Segurança</h2>
          <p className={styles.sectionHint}>
            As suas edições ficam logo visíveis em pré-visualização local neste navegador. Para publicar para todos os visitantes, envie diretamente para o GitHub.
          </p>
        </div>
      </div>

      {publishMessage && <div className={styles.successBox} style={{ marginBottom: '1rem' }}>{publishMessage}</div>}
      {activeError && <div className={styles.errorBox} style={{ marginBottom: '1rem' }}>{activeError}</div>}

      <div className={styles.card}>
        <div className={styles.cardTitleRow}>
          <h3 className={styles.cardHeading}>Publicar Diretamente no MongoDB (Recomendado)</h3>
          <span style={{ fontSize: '0.78rem', color: '#6b7280' }}>
            Ficheiros pendentes (imagens/PDFs): {Object.keys(pendingUploads).length}
          </span>
        </div>

        <p style={{ fontSize: '0.84rem', color: '#4b5563', margin: 0, lineHeight: 1.55 }}>
          Grava todos os textos, imagens e PDFs diretamente na base de dados MongoDB sem precisar de Token GitHub. As alterações ficam logo visíveis para todos os visitantes.
        </p>

        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={styles.btnGold}
            onClick={handlePublishMongo}
            disabled={publishingMongo || publishing || testing}
          >
            <Database size={15} />
            <span>{publishingMongo ? 'A gravar no MongoDB...' : 'Gravar e Publicar no Site (MongoDB)'}</span>
          </button>
        </div>
      </div>

      <div className={styles.card}>
        <div className={styles.cardTitleRow}>
          <h3 className={styles.cardHeading}>Cópia Opcional para GitHub (Backup no Código)</h3>
        </div>

        <div className={styles.grid2}>
          <TextField label="Organização / Conta GitHub" value={ghConfig.owner} onChange={(v) => saveGhCfg({ ...ghConfig, owner: v })} />
          <TextField label="Repositório" value={ghConfig.repo} onChange={(v) => saveGhCfg({ ...ghConfig, repo: v })} />
          <TextField label="Branch" value={ghConfig.branch} onChange={(v) => saveGhCfg({ ...ghConfig, branch: v })} />
          <TextField
            label="Personal Access Token (guardado só neste navegador)"
            type="password"
            value={ghConfig.token}
            onChange={(v) => saveGhCfg({ ...ghConfig, token: v })}
            placeholder="github_pat_... ou ghp_..."
          />
        </div>

        <p style={{ fontSize: '0.82rem', color: '#4b5563', margin: 0, lineHeight: 1.55 }}>
          Nota de segurança: O token fica guardado apenas no seu navegador (`localStorage`) e nunca é enviado para o código público. Crie um Fine-grained Token no GitHub com permissão apenas de <strong>Contents (Read and write)</strong> neste repositório.
        </p>

        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={styles.btnSecondary}
            onClick={handleTest}
            disabled={testing || publishing}
          >
            <CheckCircle2 size={15} />
            <span>{testing ? 'A testar...' : 'Testar Ligação GitHub'}</span>
          </button>

          <button
            type="button"
            className={styles.btnGold}
            onClick={handlePublish}
            disabled={publishing || testing}
          >
            <Globe size={15} />
            <span>{publishing ? 'A publicar no GitHub...' : 'Publicar Alterações para Todos (GitHub)'}</span>
          </button>
        </div>
      </div>

      <form className={styles.card} onSubmit={handlePinChange}>
        <div className={styles.cardTitleRow}>
          <h3 className={styles.cardHeading}>Alterar PIN de Administrador</h3>
        </div>
        {pinMsg && <div className={styles.successBox}>{pinMsg}</div>}
        <div className={styles.grid2}>
          <TextField label="Novo PIN" type="password" value={newPin} onChange={setNewPin} placeholder="Mínimo 4 caracteres" />
          <TextField label="Confirmar Novo PIN" type="password" value={confirmPin} onChange={setConfirmPin} placeholder="Repita o PIN" />
        </div>
        <button type="submit" className={styles.btnForest} style={{ width: 'fit-content' }}>
          <KeyRound size={15} />
          <span>Atualizar PIN</span>
        </button>
      </form>

      <div className={styles.card}>
        <h3 className={styles.cardHeading}>Backup JSON & Rascunho Local</h3>
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <button type="button" className={styles.btnSecondary} onClick={handleExportJson}>
            <Download size={14} />
            <span>Exportar siteContent.json</span>
          </button>

          <label className={styles.btnSecondary}>
            <Upload size={14} />
            <span>Importar JSON</span>
            <input type="file" accept="application/json" onChange={handleImportJson} style={{ display: 'none' }} />
          </label>

          {hasLocalDraft && (
            <button
              type="button"
              className={styles.btnDanger}
              onClick={() => {
                onResetDraft();
                setPublishMessage('Rascunho local descartado. Conteúdo restaurado para a versão publicada.');
              }}
            >
              <RotateCcw size={14} />
              <span>Descartar Rascunho Local</span>
            </button>
          )}
        </div>
      </div>
    </>
  );
}
