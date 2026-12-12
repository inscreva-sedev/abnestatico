import { NextRequest, NextResponse } from 'next/server';
import rawDefaultContent from '@/data/siteContent.json';
import { getMongoDb } from '@/lib/mongodb';
import type { SiteContent } from '@/types/siteContent';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

const COLLECTION_NAME = 'site_content';
const DOC_ID = 'main';

interface SiteContentDoc {
  _id: string;
  content: SiteContent;
  updatedAt: string;
}

function getFallbackPinHash(): string {
  return (rawDefaultContent as unknown as SiteContent).config.adminPinHash;
}

async function getStoredPinHash(): Promise<string> {
  try {
    const db = await getMongoDb();
    const doc = await db.collection<SiteContentDoc>(COLLECTION_NAME).findOne({ _id: DOC_ID });
    return doc?.content?.config?.adminPinHash || getFallbackPinHash();
  } catch {
    return getFallbackPinHash();
  }
}

export async function GET() {
  try {
    const db = await getMongoDb();
    const doc = await db.collection<SiteContentDoc>(COLLECTION_NAME).findOne({ _id: DOC_ID });
    if (!doc?.content) {
      return NextResponse.json({
        source: 'default',
        content: rawDefaultContent,
        updatedAt: null,
      });
    }
    return NextResponse.json({
      source: 'mongodb',
      content: doc.content,
      updatedAt: doc.updatedAt || null,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Erro ao ler MongoDB.';
    return NextResponse.json(
      {
        source: 'default',
        content: rawDefaultContent,
        updatedAt: null,
        error: message,
      },
      { status: 500 }
    );
  }
}

export async function PUT(req: NextRequest) {
  try {
    const providedHash = (req.headers.get('x-admin-pin-hash') || '').trim();
    const expectedHash = await getStoredPinHash();
    if (!providedHash || providedHash !== expectedHash) {
      return NextResponse.json(
        { error: 'Sessão não autorizada. Volte a iniciar sessão com o PIN de administrador.' },
        { status: 401 }
      );
    }

    const body = (await req.json()) as { content?: SiteContent };
    if (!body?.content || typeof body.content !== 'object') {
      return NextResponse.json({ error: 'Dados de conteúdo inválidos.' }, { status: 400 });
    }

    const updatedAt = new Date().toISOString();
    const db = await getMongoDb();
    await db.collection<SiteContentDoc>(COLLECTION_NAME).updateOne(
      { _id: DOC_ID },
      {
        $set: {
          content: body.content,
          updatedAt,
        },
      },
      { upsert: true }
    );

    return NextResponse.json({
      ok: true,
      updatedAt,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Erro ao gravar no MongoDB.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
