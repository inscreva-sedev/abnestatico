import { NextRequest, NextResponse } from 'next/server';
import { Binary, ObjectId } from 'mongodb';
import { getMongoDb, getUploadsBucket } from '@/lib/mongodb';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

const COLLECTION = 'site_content';

interface FileMetaDoc {
  _id: string;
  fileName?: string;
  originalName?: string;
  contentType?: string;
  chunkCount?: number;
}

interface FileChunkDoc {
  _id: string;
  index: number;
  data: Binary;
}

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const db = await getMongoDb();

    // Primary storage inside `site_content` collection
    const meta = await db.collection<FileMetaDoc>(COLLECTION).findOne({ _id: `file:${id}` });
    if (meta) {
      const chunkIds = Array.from(
        { length: meta.chunkCount || 1 },
        (_, i) => `file_chunk:${id}:${i}`
      );
      const chunksDocs = await db
        .collection<FileChunkDoc>(COLLECTION)
        .find({ _id: { $in: chunkIds } })
        .sort({ index: 1 })
        .toArray();

      const buffers = chunksDocs.map((c) => Buffer.from(c.data.buffer));
      const data = Buffer.concat(buffers);
      const contentType = meta.contentType || 'application/octet-stream';
      const fileName = (meta.originalName || meta.fileName || 'ficheiro').replace(/"/g, '');

      return new NextResponse(data, {
        status: 200,
        headers: {
          'Content-Type': contentType,
          'Content-Length': String(data.length),
          'Content-Disposition': `inline; filename="${fileName}"`,
          'Cache-Control': 'public, max-age=31536000, immutable',
        },
      });
    }

    // Legacy fallback: GridFS
    if (!ObjectId.isValid(id)) {
      return NextResponse.json({ error: 'Ficheiro não encontrado.' }, { status: 404 });
    }

    const objectId = new ObjectId(id);
    const bucket = await getUploadsBucket();
    const files = await bucket.find({ _id: objectId }).limit(1).toArray();
    if (files.length === 0) {
      return NextResponse.json({ error: 'Ficheiro não encontrado.' }, { status: 404 });
    }

    const fileDoc = files[0];
    const fileMeta = (fileDoc.metadata || {}) as { contentType?: string; originalName?: string };
    const contentType = fileMeta.contentType || 'application/octet-stream';
    const fileName = (fileMeta.originalName || fileDoc.filename || 'ficheiro').replace(/"/g, '');

    const chunks: Buffer[] = [];
    const downloadStream = bucket.openDownloadStream(objectId);
    await new Promise<void>((resolve, reject) => {
      downloadStream.on('data', (chunk) => chunks.push(Buffer.from(chunk)));
      downloadStream.on('error', reject);
      downloadStream.on('end', () => resolve());
    });

    const data = Buffer.concat(chunks);
    return new NextResponse(data, {
      status: 200,
      headers: {
        'Content-Type': contentType,
        'Content-Length': String(data.length),
        'Content-Disposition': `inline; filename="${fileName}"`,
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Erro ao ler ficheiro.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
