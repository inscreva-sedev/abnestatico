'use client';

import React, { useState } from 'react';
import { ArrowDown, ArrowUp, FileText, Plus, Trash2, Upload, X } from 'lucide-react';
import type { PendingUpload } from '@/lib/ContentContext';
import styles from '@/app/admin/admin.module.css';

export function TextField({
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
}: {
  label: string;
  value: string;
  onChange: (next: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <div className={styles.field}>
      <label className={styles.label}>{label}</label>
      <input
        type={type}
        className={styles.input}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
    </div>
  );
}

export function TextAreaField({
  label,
  value,
  onChange,
  rows = 3,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (next: string) => void;
  rows?: number;
  placeholder?: string;
}) {
  return (
    <div className={styles.field}>
      <label className={styles.label}>{label}</label>
      <textarea
        rows={rows}
        className={styles.textarea}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
    </div>
  );
}

export function SelectField({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (next: string) => void;
  options: { label: string; value: string }[];
}) {
  return (
    <div className={styles.field}>
      <label className={styles.label}>{label}</label>
      <select className={styles.select} value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}

function compressImageFile(file: File): Promise<{ dataUrl: string; base64Data: string; ext: string }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Falha ao ler imagem.'));
    reader.onload = () => {
      const rawDataUrl = typeof reader.result === 'string' ? reader.result : '';
      if (!rawDataUrl) return reject(new Error('Imagem vazia.'));

      // Keep small images (< 350 KB) or SVGs untouched
      if (file.size < 350_000 || file.type === 'image/svg+xml') {
        const base64Data = rawDataUrl.includes(',') ? rawDataUrl.split(',')[1] : rawDataUrl;
        const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg';
        return resolve({ dataUrl: rawDataUrl, base64Data, ext });
      }

      const img = new Image();
      img.onerror = () => {
        const base64Data = rawDataUrl.includes(',') ? rawDataUrl.split(',')[1] : rawDataUrl;
        const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg';
        resolve({ dataUrl: rawDataUrl, base64Data, ext });
      };
      img.onload = () => {
        const MAX_DIM = 1600;
        let { width, height } = img;
        if (width > MAX_DIM || height > MAX_DIM) {
          if (width >= height) {
            height = Math.round((height * MAX_DIM) / width);
            width = MAX_DIM;
          } else {
            width = Math.round((width * MAX_DIM) / height);
            height = MAX_DIM;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          const base64Data = rawDataUrl.includes(',') ? rawDataUrl.split(',')[1] : rawDataUrl;
          return resolve({ dataUrl: rawDataUrl, base64Data, ext: 'jpg' });
        }
        ctx.drawImage(img, 0, 0, width, height);
        const outMime = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
        const outUrl = canvas.toDataURL(outMime, 0.84);
        const base64Data = outUrl.includes(',') ? outUrl.split(',')[1] : outUrl;
        resolve({ dataUrl: outUrl, base64Data, ext: outMime === 'image/png' ? 'png' : 'jpg' });
      };
      img.src = rawDataUrl;
    };
    reader.readAsDataURL(file);
  });
}

export function ImageField({
  label,
  value,
  onChange,
  registerUpload,
}: {
  label: string;
  value: string;
  onChange: (next: string) => void;
  registerUpload: (upload: PendingUpload) => void;
}) {
  const [error, setError] = useState<string | null>(null);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setError(null);
    try {
      const { dataUrl, base64Data, ext } = await compressImageFile(file);
      const baseName = file.name.replace(/\.[^.]+$/, '').replace(/[^a-zA-Z0-9_-]/g, '-').toLowerCase() || 'imagem';
      const fileName = `${Date.now()}-${baseName}.${ext}`;
      registerUpload({
        id: fileName,
        targetPath: `public/uploads/${fileName}`,
        publicUrl: `/uploads/${fileName}`,
        base64Data,
        previewDataUrl: dataUrl,
        fileName: file.name,
        mimeType: file.type,
        sizeBytes: Math.round((base64Data.length * 3) / 4),
      });
      onChange(dataUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Falha ao carregar imagem.');
    }
  };

  return (
    <div className={styles.field}>
      <label className={styles.label}>{label}</label>
      <div className={styles.imageFieldRow}>
        {value ? (
          <img src={value} alt={label} className={styles.thumb} />
        ) : (
          <div className={styles.thumb} />
        )}
        <div style={{ flex: 1, minWidth: '220px', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
          <input
            type="text"
            className={styles.input}
            value={value.startsWith('data:') ? '[Nova imagem carregada — será enviada ao publicar]' : value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="/imagens/... ou https://..."
          />
          <label className={styles.btnSecondary} style={{ width: 'fit-content' }}>
            <Upload size={14} />
            <span>Carregar foto do computador</span>
            <input type="file" accept="image/*" onChange={handleFile} style={{ display: 'none' }} />
          </label>
          {error && <span style={{ fontSize: '0.78rem', color: '#b91c1c', fontWeight: 600 }}>{error}</span>}
        </div>
      </div>
    </div>
  );
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function PdfField({
  label,
  value,
  onChange,
  registerUpload,
}: {
  label: string;
  value: string;
  onChange: (next: string) => void;
  registerUpload: (upload: PendingUpload) => void;
}) {
  const [error, setError] = useState<string | null>(null);
  const [pickedInfo, setPickedInfo] = useState<string | null>(null);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setError(null);

    const isPdf = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
    if (!isPdf) {
      setError('Selecione apenas ficheiros PDF (.pdf).');
      return;
    }

    const MAX_BYTES = 20 * 1024 * 1024; // 20 MB (limite seguro abaixo dos 25 MB da API GitHub)
    if (file.size > MAX_BYTES) {
      setError(`O PDF tem ${formatFileSize(file.size)}. O limite máximo para envio direto é 20 MB — comprima o ficheiro ou cole um link externo (ex.: Google Drive).`);
      return;
    }

    try {
      const dataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onerror = () => reject(new Error('Falha ao ler ficheiro PDF.'));
        reader.onload = () => {
          const result = typeof reader.result === 'string' ? reader.result : '';
          if (!result) reject(new Error('Ficheiro PDF vazio.'));
          else resolve(result);
        };
        reader.readAsDataURL(file);
      });

      const base64Data = dataUrl.includes(',') ? dataUrl.split(',')[1] : dataUrl;
      const baseName = file.name.replace(/\.pdf$/i, '').replace(/[^a-zA-Z0-9_-]/g, '-').toLowerCase() || 'documento';
      const fileName = `${Date.now()}-${baseName}.pdf`;

      registerUpload({
        id: fileName,
        targetPath: `public/uploads/${fileName}`,
        publicUrl: `/uploads/${fileName}`,
        base64Data,
        previewDataUrl: dataUrl,
        fileName: file.name,
        mimeType: 'application/pdf',
        sizeBytes: file.size,
      });

      setPickedInfo(`${file.name} (${formatFileSize(file.size)})`);
      onChange(dataUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao processar PDF.');
    }
  };

  return (
    <div className={styles.field}>
      <label className={styles.label}>{label}</label>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
        <input
          type="text"
          className={styles.input}
          value={
            value.startsWith('data:')
              ? `[Novo PDF carregado${pickedInfo ? `: ${pickedInfo}` : ''} — será enviado ao publicar]`
              : value
          }
          onChange={(e) => {
            setPickedInfo(null);
            onChange(e.target.value);
          }}
          placeholder="/uploads/documento.pdf ou https://... (opcional)"
        />
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <label className={styles.btnSecondary} style={{ width: 'fit-content' }}>
            <FileText size={14} />
            <span>Carregar PDF do computador</span>
            <input type="file" accept="application/pdf,.pdf" onChange={handleFile} style={{ display: 'none' }} />
          </label>
          {value && (
            <button
              type="button"
              className={styles.btnDanger}
              onClick={() => {
                setPickedInfo(null);
                setError(null);
                onChange('');
              }}
            >
              <X size={13} />
              <span>Remover PDF</span>
            </button>
          )}
        </div>
        {error && <span style={{ fontSize: '0.78rem', color: '#b91c1c', fontWeight: 600 }}>{error}</span>}
      </div>
    </div>
  );
}

export function StringListEditor({
  label,
  items,
  onChange,
  addLabel = 'Adicionar item',
  multiline = false,
}: {
  label: string;
  items: string[];
  onChange: (next: string[]) => void;
  addLabel?: string;
  multiline?: boolean;
}) {
  return (
    <div className={styles.subList}>
      <div className={styles.cardTitleRow} style={{ paddingBottom: '0.4rem' }}>
        <span className={styles.label}>{label}</span>
        <button
          type="button"
          className={styles.btnSecondary}
          onClick={() => onChange([...items, ''])}
        >
          <Plus size={14} />
          <span>{addLabel}</span>
        </button>
      </div>
      {items.map((item, idx) => (
        <div key={idx} style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
          {multiline ? (
            <textarea
              rows={2}
              className={styles.textarea}
              value={item}
              onChange={(e) => {
                const next = [...items];
                next[idx] = e.target.value;
                onChange(next);
              }}
            />
          ) : (
            <input
              type="text"
              className={styles.input}
              value={item}
              onChange={(e) => {
                const next = [...items];
                next[idx] = e.target.value;
                onChange(next);
              }}
            />
          )}
          <button
            type="button"
            className={styles.iconBtn}
            onClick={() => onChange(items.filter((_, i) => i !== idx))}
            title="Remover"
          >
            <Trash2 size={14} />
          </button>
        </div>
      ))}
    </div>
  );
}

export function moveArrayItem<T>(arr: T[], index: number, direction: -1 | 1): T[] {
  const target = index + direction;
  if (target < 0 || target >= arr.length) return arr;
  const next = [...arr];
  const [item] = next.splice(index, 1);
  next.splice(target, 0, item);
  return next;
}

export function ArrayItemCard({
  title,
  index,
  total,
  onMove,
  onDelete,
  children,
}: {
  title: string;
  index: number;
  total: number;
  onMove: (dir: -1 | 1) => void;
  onDelete: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className={styles.card}>
      <div className={styles.cardTitleRow}>
        <h3 className={styles.cardHeading}>{title}</h3>
        <div className={styles.itemControls}>
          <button
            type="button"
            className={styles.iconBtn}
            disabled={index === 0}
            onClick={() => onMove(-1)}
            title="Mover para cima"
          >
            <ArrowUp size={14} />
          </button>
          <button
            type="button"
            className={styles.iconBtn}
            disabled={index === total - 1}
            onClick={() => onMove(1)}
            title="Mover para baixo"
          >
            <ArrowDown size={14} />
          </button>
          <button type="button" className={styles.btnDanger} onClick={onDelete} title="Eliminar">
            <Trash2 size={13} />
            <span>Eliminar</span>
          </button>
        </div>
      </div>
      {children}
    </div>
  );
}
