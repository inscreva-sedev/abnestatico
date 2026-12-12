import { NextRequest, NextResponse } from 'next/server';
import rawDefaultContent from '@/data/siteContent.json';
import { getMongoDb } from '@/lib/mongodb';
import type { SiteContent } from '@/types/siteContent';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

// Reuse existing `site_content` collection so free M0 Atlas clusters
// at the 500-collection limit never fail trying to create a new collection.
const COLLECTION = 'site_content';
const DOC_PREFIX = 'visit:';

interface DailyVisitDoc {
  _id: string; // visit:YYYY-MM-DD
  docType?: string;
  date?: string;
  count?: number;
  sessions?: string[];
  updatedAt?: string;
}

function getDateKey(offsetDays = 0): string {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() + offsetDays);
  return d.toISOString().slice(0, 10);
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
    let sessionId = '';
    try {
      const body = (await req.json()) as { sessionId?: string };
      if (typeof body?.sessionId === 'string') {
        sessionId = body.sessionId.trim().slice(0, 64);
      }
    } catch {
      // Allow empty POST body
    }

    const todayKey = getDateKey(0);
    const db = await getMongoDb();
    const col = db.collection<DailyVisitDoc>(COLLECTION);

    const update: Record<string, unknown> = {
      $inc: { count: 1 },
      $set: {
        docType: 'daily_visit',
        date: todayKey,
        updatedAt: new Date().toISOString(),
      },
    };
    if (sessionId) {
      update.$addToSet = { sessions: sessionId };
    }

    await col.updateOne({ _id: `${DOC_PREFIX}${todayKey}` }, update, { upsert: true });

    return NextResponse.json({ ok: true, date: todayKey });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Erro ao registar visita.';
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  try {
    const providedHash = (req.headers.get('x-admin-pin-hash') || '').trim();
    const expectedHash = await getExpectedPinHash();
    if (!providedHash || providedHash !== expectedHash) {
      return NextResponse.json({ error: 'Não autorizado.' }, { status: 401 });
    }

    const db = await getMongoDb();
    const col = db.collection<DailyVisitDoc>(COLLECTION);

    const todayKey = getDateKey(0);
    const yesterdayKey = getDateKey(-1);
    const last7Keys = Array.from({ length: 7 }, (_, i) => getDateKey(-(6 - i)));
    const last30Keys = Array.from({ length: 30 }, (_, i) => getDateKey(-(29 - i)));

    const docs = await col
      .find({ _id: { $in: last30Keys.map((k) => `${DOC_PREFIX}${k}`) } })
      .toArray();
    const byDate = new Map(docs.map((d) => [d.date || d._id.replace(DOC_PREFIX, ''), d]));

    const todayDoc = byDate.get(todayKey);
    const yesterdayDoc = byDate.get(yesterdayKey);

    const last7Days = last7Keys.map((date) => {
      const doc = byDate.get(date);
      return {
        date,
        count: doc?.count || 0,
        uniqueCount: doc?.sessions?.length || 0,
      };
    });

    const last30Total = docs.reduce((sum, d) => sum + (d.count || 0), 0);
    const allAgg = await col
      .aggregate<{ total: number }>([
        { $match: { docType: 'daily_visit' } },
        { $group: { _id: null, total: { $sum: '$count' } } },
      ])
      .toArray();
    const totalAllTime = allAgg[0]?.total || 0;

    return NextResponse.json({
      today: {
        date: todayKey,
        count: todayDoc?.count || 0,
        uniqueCount: todayDoc?.sessions?.length || 0,
      },
      yesterday: {
        date: yesterdayKey,
        count: yesterdayDoc?.count || 0,
        uniqueCount: yesterdayDoc?.sessions?.length || 0,
      },
      last7Days,
      last30Total,
      totalAllTime,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Erro ao carregar estatísticas de visitas.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
