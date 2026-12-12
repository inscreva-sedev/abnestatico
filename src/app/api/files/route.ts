import { NextRequest, NextResponse } from 'next/server';
import { Binary } from 'mongodb';
import rawDefaultContent from '@/data/siteContent.json';
import { getMongoDb } from '@/lib/mongodb';
import type { SiteContent } from '@/types/siteContent';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

// Reuse `site_content` collection with chunked Binary documents
// so uploads work even when Atlas M0 has hit the 500-collection limit.
const COLLECTION = 'site_content';
const MAX_UPLOAD_BYTES = 25 * 1024 * 1024; // 25 MB
const CHUNK_SIZE = 8 * 1024 * 1024; // 8 MB per chunk (< 16 MB BSON limit)

interface FileMetaDoc {
  _id: string;
  docType: 'file_meta';
  fileName: string;
  originalName: string;
  contentType: string;
  sizeBytes: number;
  chunkCount: number;
  uploadedAt: string;
}

interface FileChunkDoc {
  _id: string;
  docType: 'file_chunk';
  fileId: string;
  index: number;
  data: Binary;
}

async function getExpectedPinHash(): Promise<string> {
  try {
    const db = await getMongoDb();
    const doc = await db
      .collection<{ _id: string; content?: SiteContent }>(COLLECTION)
      .findOne({ _id: 'main' });
    return (
      doc?.content?.config?.adminPinHash ||
      (rawDefaultContent as unknown as SiteContent).config.adminPinHash
    );
  } catch {
    return (rawDefaultContent as unknown as SiteContent).config.adminPinHash;
  }
}

export async function POST(req: NextRequest) {
  try {
    const providedHash = (req.headers.get('x-admin-pin-hash') || '').trim();
    const expectedHash = await getExpectedPinHash();
    if (!providedHash || providedHash !== expectedHash) {
      return NextResponse.json(
        { error: 'Sessão não autorizada. Volte a iniciar sessão com o PIN de administrador.' },
        { status: 401 }
      );
    }

    const body = (await req.json()) as {
      fileName?: string;
      mimeType?: string;
      base64Data?: string;
    };

    if (!body?.base64Data || typeof body.base64Data !== 'string') {
      return NextResponse.json({ error: 'Ficheiro inválido.' }, { status: 400 });
    }

    const buffer = Buffer.from(body.base64Data, 'base64');
    if (buffer.length === 0) {
      return NextResponse.json({ error: 'Ficheiro vazio.' }, { status: 400 });
    }
    if (buffer.length > MAX_UPLOAD_BYTES) {
      return NextResponse.json(
        { error: 'Ficheiro ultrapassa o limite máximo de 25 MB.' },
        { status: 413 }
      );
    }

    const safeName = (body.fileName || 'ficheiro')
      .replace(/[^a-zA-Z0-9._-]/g, '-')
      .toLowerCase();
    const mimeType = body.mimeType || 'application/octet-stream';
    const fileId = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`;

    const db = await getMongoDb();
    const chunkCount = Math.ceil(buffer.length / CHUNK_SIZE);

    const chunkCol = db.collection<FileChunkDoc>(COLLECTION);
    for (let i = 0; i < chunkCount; i++) {
      const slice = buffer.subarray(i * CHUNK_SIZE, (i + 1) * CHUNK_SIZE);
      await chunkCol.insertOne({
        _id: `file_chunk:${fileId}:${i}`,
        docType: 'file_chunk',
        fileId,
        index: i,
        data: new Binary(slice),
      });
    }

    const metaCol = db.collection<FileMetaDoc>(COLLECTION);
    await metaCol.insertOne({
      _id: `file:${fileId}`,
      docType: 'file_meta',
      fileName: safeName,
      originalName: body.fileName || safeName,
      contentType: mimeType,
      sizeBytes: buffer.length,
      chunkCount,
      uploadedAt: new Date().toISOString(),
    });

    return NextResponse.json({
      ok: true,
      id: fileId,
      url: `/api/files/${fileId}`,
      fileName: safeName,
      mimeType,
      sizeBytes: buffer.length,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Erro ao enviar ficheiro para MongoDB.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
