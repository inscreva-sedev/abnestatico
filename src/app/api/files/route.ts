import { NextRequest, NextResponse } from 'next/server';
import { Readable } from 'stream';
import rawDefaultContent from '@/data/siteContent.json';
import { getMongoDb, getUploadsBucket } from '@/lib/mongodb';
import type { SiteContent } from '@/types/siteContent';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

const MAX_UPLOAD_BYTES = 25 * 1024 * 1024; // 25 MB

async function getExpectedPinHash(): Promise<string> {
  try {
    const db = await getMongoDb();
    const doc = await db
      .collection<{ _id: string; content?: SiteContent }>('site_content')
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

    const bucket = await getUploadsBucket();
    const uploadStream = bucket.openUploadStream(safeName, {
      metadata: {
        contentType: mimeType,
        originalName: body.fileName || safeName,
        sizeBytes: buffer.length,
        uploadedAt: new Date().toISOString(),
      },
    });

    await new Promise<void>((resolve, reject) => {
      Readable.from(buffer)
        .pipe(uploadStream)
        .on('error', reject)
        .on('finish', () => resolve());
    });

    const id = uploadStream.id.toString();
    return NextResponse.json({
      ok: true,
      id,
      url: `/api/files/${id}`,
      fileName: safeName,
      mimeType,
      sizeBytes: buffer.length,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Erro ao enviar ficheiro para MongoDB.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
