import { NextRequest, NextResponse } from 'next/server';
import { ObjectId } from 'mongodb';
import { getUploadsBucket } from '@/lib/mongodb';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    if (!ObjectId.isValid(id)) {
      return NextResponse.json({ error: 'ID inválido.' }, { status: 400 });
    }

    const objectId = new ObjectId(id);
    const bucket = await getUploadsBucket();
    const files = await bucket.find({ _id: objectId }).limit(1).toArray();
    if (files.length === 0) {
      return NextResponse.json({ error: 'Ficheiro não encontrado.' }, { status: 404 });
    }

    const fileDoc = files[0];
    const meta = (fileDoc.metadata || {}) as { contentType?: string; originalName?: string };
    const contentType = meta.contentType || 'application/octet-stream';
    const fileName = meta.originalName || fileDoc.filename || 'ficheiro';

    const chunks: Buffer[] = [];
    const downloadStream = bucket.openDownloadStream(objectId);
    await new Promise<void>((resolve, reject) => {
      downloadStream.on('data', (chunk) => chunks.push(Buffer.from(chunk)));
      downloadStream.on('error', reject);
      downloadStream.on('end', () => resolve());
    });

    const data = Buffer.concat(chunks);
    const disposition = contentType === 'application/pdf' ? 'inline' : 'inline';

    return new NextResponse(data, {
      status: 200,
      headers: {
        'Content-Type': contentType,
        'Content-Length': String(data.length),
        'Content-Disposition': `${disposition}; filename="${fileName.replace(/"/g, '')}"`,
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Erro ao ler ficheiro.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
