'use client';

import React from 'react';
import { ArrowDown, ArrowUp, Plus, Trash2, Upload } from 'lucide-react';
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
  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = typeof reader.result === 'string' ? reader.result : '';
      if (!dataUrl) return;
      const base64Data = dataUrl.includes(',') ? dataUrl.split(',')[1] : dataUrl;
      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '-').toLowerCase();
      const fileName = `${Date.now()}-${safeName}`;
      registerUpload({
        id: fileName,
        targetPath: `public/uploads/${fileName}`,
        publicUrl: `/uploads/${fileName}`,
        base64Data,
        previewDataUrl: dataUrl,
      });
      onChange(dataUrl);
    };
    reader.readAsDataURL(file);
    e.target.value = '';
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
        </div>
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
