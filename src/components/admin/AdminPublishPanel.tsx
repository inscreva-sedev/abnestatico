'use client';

import React, { useState } from 'react';
import { Database, Download, KeyRound, RotateCcw, Upload } from 'lucide-react';
import type { SiteContent } from '@/types/siteContent';
import { defaultSiteContent, PendingUpload } from '@/lib/ContentContext';
import { hashPinSha256 } from '@/lib/githubCms';
import { publishSiteContentToMongo } from '@/lib/mongoCms';
import { TextField } from './AdminFields';
import styles from '@/app/admin/admin.module.css';

interface PublishPanelProps {
  content: SiteContent;
  hasLocalDraft: boolean;
  pendingUploads: Record<string, PendingUpload>;
  adminPinHash: string;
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
  externalError,
  onClearExternalError,
  onChangeContent,
  onPublishSuccess,
  onResetDraft,
  onUpdateSessionHash,
}: PublishPanelProps) {
  const [publishing, setPublishing] = useState(false);
  const [publishMessage, setPublishMessage] = useState<string | null>(null);
  const [publishError, setPublishError] = useState<string | null>(null);

  const [newPin, setNewPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [pinMsg, setPinMsg] = useState<string | null>(null);

  const handlePublish = async () => {
    setPublishing(true);
    setPublishError(null);
    setPublishMessage(null);
    onClearExternalError?.();
    try {
      const result = await publishSiteContentToMongo(content, pendingUploads, adminPinHash);
      onPublishSuccess(result.publishedContent);
      setPublishMessage(
        result.uploadedCount > 0
          ? `Publicado com sucesso (${result.uploadedCount} ficheiro(s) enviado(s)). As alterações já estão visíveis no site!`
          : 'Publicado com sucesso. As alterações já estão visíveis no site!'
      );
    } catch (err) {
      setPublishError(err instanceof Error ? err.message : 'Erro desconhecido ao publicar.');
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
    setPinMsg('PIN atualizado no rascunho. Clique em "Publicar no Site" para guardar.');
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
  const pendingCount = Object.keys(pendingUploads).length;

  return (
    <>
      <div className={styles.sectionHeader}>
        <div>
          <h2 className={styles.sectionTitle}>Publicar no Site & Segurança</h2>
        </div>
      </div>

      {publishMessage && <div className={styles.successBox} style={{ marginBottom: '1rem' }}>{publishMessage}</div>}
      {activeError && <div className={styles.errorBox} style={{ marginBottom: '1rem' }}>{activeError}</div>}

      <div className={styles.card}>
        <div className={styles.cardTitleRow}>
          <h3 className={styles.cardHeading}>Publicar Alterações</h3>
          {pendingCount > 0 && (
            <span style={{ fontSize: '0.78rem', color: '#6b7280' }}>
              Ficheiros pendentes: {pendingCount}
            </span>
          )}
        </div>

        <p style={{ fontSize: '0.84rem', color: '#4b5563', margin: 0, lineHeight: 1.55 }}>
          As alterações ficam logo visíveis para todos os visitantes após clicar abaixo.
        </p>

        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={styles.btnGold}
            onClick={handlePublish}
            disabled={publishing}
          >
            <Database size={15} />
            <span>{publishing ? 'A publicar...' : 'Publicar no Site'}</span>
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
