import { NextRequest, NextResponse } from 'next/server';
import rawDefaultContent from '@/data/siteContent.json';
import { getMongoDb } from '@/lib/mongodb';
import type { SiteContent } from '@/types/siteContent';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

// Reuse existing `site_content` collection to stay within Atlas M0 500-collection limit.
const COLLECTION = 'site_content';

export type StartupStatus = 'pendente' | 'em_analise' | 'verificada' | 'rejeitada';

export interface StartupDoc {
  _id: string;
  docType: 'startup_application';
  id: string;
  name: string;
  founder: string;
  email: string;
  whatsapp: string;
  country: string;
  sector: string;
  stage: string;
  fundingAmount: string;
  useOfFunds: string;
  estimates: string;
  summary: string;
  pitchDeckUrl?: string;
  pitchVideoUrl?: string;
  images?: string[];
  status: StartupStatus;
  createdAt: string;
  updatedAt: string;
}

export interface InvestorInterestDoc {
  _id: string;
  docType: 'investor_interest';
  id: string;
  startupId: string;
  startupName: string;
  investorName: string;
  email: string;
  whatsapp: string;
  ticketRange: string;
  message: string;
  createdAt: string;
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

function cleanStr(val: unknown, max = 300): string {
  return typeof val === 'string' ? val.trim().slice(0, max) : '';
}

function isValidHttpUrl(raw: string): boolean {
  if (!raw) return true;
  try {
    const parsed = new URL(raw);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export async function GET(req: NextRequest) {
  try {
    const providedHash = (req.headers.get('x-admin-pin-hash') || '').trim();
    const expectedHash = await getExpectedPinHash();
    const isAdmin = Boolean(providedHash) && providedHash === expectedHash;

    const db = await getMongoDb();

    if (isAdmin) {
      const startups = await db
        .collection<StartupDoc>(COLLECTION)
        .find({ docType: 'startup_application' })
        .sort({ createdAt: -1 })
        .toArray();

      const interests = await db
        .collection<InvestorInterestDoc>(COLLECTION)
        .find({ docType: 'investor_interest' })
        .sort({ createdAt: -1 })
        .toArray();

      return NextResponse.json({ startups, interests });
    }

    // Public: only verified startups, without exposing founder private contact details
    const verified = await db
      .collection<StartupDoc>(COLLECTION)
      .find({ docType: 'startup_application', status: 'verificada' })
      .sort({ updatedAt: -1 })
      .toArray();

    const publicStartups = verified.map((s) => ({
      id: s.id,
      name: s.name,
      country: s.country,
      sector: s.sector,
      stage: s.stage,
      fundingAmount: s.fundingAmount,
      useOfFunds: s.useOfFunds,
      estimates: s.estimates,
      summary: s.summary,
      pitchDeckUrl: s.pitchDeckUrl || undefined,
      pitchVideoUrl: s.pitchVideoUrl || undefined,
      images: Array.isArray(s.images) ? s.images.filter(Boolean) : undefined,
      status: s.status,
    }));

    return NextResponse.json({ startups: publicStartups });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Erro ao carregar startups.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Record<string, unknown>;
    const action = cleanStr(body.action, 40);
    const db = await getMongoDb();
    const nowIso = new Date().toISOString();

    if (action === 'apply_startup') {
      const name = cleanStr(body.name, 100);
      const founder = cleanStr(body.founder, 100);
      const email = cleanStr(body.email, 120);
      const whatsapp = cleanStr(body.whatsapp, 40);
      const country = cleanStr(body.country, 60);
      const sector = cleanStr(body.sector, 80);
      const stage = cleanStr(body.stage, 50) || 'MVP';
      const fundingAmount = cleanStr(body.fundingAmount, 80);
      const useOfFunds = cleanStr(body.useOfFunds, 500);
      const estimates = cleanStr(body.estimates, 600);
      const summary = cleanStr(body.summary, 1200);
      const pitchDeckUrl = cleanStr(body.pitchDeckUrl, 400);
      const pitchVideoUrl = cleanStr(body.pitchVideoUrl, 400);

      if (!name || !founder || !email || !fundingAmount || !summary) {
        return NextResponse.json(
          { error: 'Preencha os campos obrigatórios: nome da startup, fundador(a), email, valor pretendido e resumo.' },
          { status: 400 }
        );
      }

      if (!isValidHttpUrl(pitchDeckUrl)) {
        return NextResponse.json(
          { error: 'O link do Pitch Deck (PDF) deve começar com https:// ou http://.' },
          { status: 400 }
        );
      }

      if (!isValidHttpUrl(pitchVideoUrl)) {
        return NextResponse.json(
          { error: 'O link do Vídeo Pitch deve começar com https:// ou http://.' },
          { status: 400 }
        );
      }

      const id = `st-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
      const doc: StartupDoc = {
        _id: `startup:${id}`,
        docType: 'startup_application',
        id,
        name,
        founder,
        email,
        whatsapp,
        country: country || 'Moçambique',
        sector: sector || 'Geral',
        stage,
        fundingAmount,
        useOfFunds,
        estimates,
        summary,
        ...(pitchDeckUrl ? { pitchDeckUrl } : {}),
        ...(pitchVideoUrl ? { pitchVideoUrl } : {}),
        status: 'pendente',
        createdAt: nowIso,
        updatedAt: nowIso,
      };

      await db.collection<StartupDoc>(COLLECTION).insertOne(doc);
      return NextResponse.json({
        ok: true,
        id,
        message: 'Candidatura submetida! A equipa ABN irá verificar as informações antes de publicar.',
      });
    }

    if (action === 'investor_interest') {
      const startupId = cleanStr(body.startupId, 80);
      const startupName = cleanStr(body.startupName, 120);
      const investorName = cleanStr(body.investorName, 100);
      const email = cleanStr(body.email, 120);
      const whatsapp = cleanStr(body.whatsapp, 40);
      const ticketRange = cleanStr(body.ticketRange, 80);
      const message = cleanStr(body.message, 800);

      if (!startupName || !investorName || !email) {
        return NextResponse.json(
          { error: 'Indique o seu nome, email e a startup de interesse.' },
          { status: 400 }
        );
      }

      const id = `inv-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
      const doc: InvestorInterestDoc = {
        _id: `investor_interest:${id}`,
        docType: 'investor_interest',
        id,
        startupId,
        startupName,
        investorName,
        email,
        whatsapp,
        ticketRange,
        message,
        createdAt: nowIso,
      };

      await db.collection<InvestorInterestDoc>(COLLECTION).insertOne(doc);
      return NextResponse.json({
        ok: true,
        id,
        message: 'Interesse registado! A equipa ABN entrará em contacto consigo em breve.',
      });
    }

    // Admin actions below
    const providedHash = (req.headers.get('x-admin-pin-hash') || '').trim();
    const expectedHash = await getExpectedPinHash();
    if (!providedHash || providedHash !== expectedHash) {
      return NextResponse.json({ error: 'Não autorizado.' }, { status: 401 });
    }

    if (action === 'update_status') {
      const id = cleanStr(body.id, 80);
      const status = cleanStr(body.status, 30) as StartupStatus;
      const validStatuses: StartupStatus[] = ['pendente', 'em_analise', 'verificada', 'rejeitada'];
      if (!id || !validStatuses.includes(status)) {
        return NextResponse.json({ error: 'ID ou estado inválido.' }, { status: 400 });
      }
      await db.collection<StartupDoc>(COLLECTION).updateOne(
        { _id: `startup:${id}` },
        { $set: { status, updatedAt: nowIso } }
      );
      return NextResponse.json({ ok: true, id, status });
    }

    if (action === 'create_startup' || action === 'update_startup') {
      const name = cleanStr(body.name, 100);
      const founder = cleanStr(body.founder, 100);
      const email = cleanStr(body.email, 120);
      const whatsapp = cleanStr(body.whatsapp, 40);
      const country = cleanStr(body.country, 60) || 'Moçambique';
      const sector = cleanStr(body.sector, 80) || 'Geral';
      const stage = cleanStr(body.stage, 50) || 'MVP';
      const fundingAmount = cleanStr(body.fundingAmount, 80);
      const useOfFunds = cleanStr(body.useOfFunds, 500);
      const estimates = cleanStr(body.estimates, 600);
      const summary = cleanStr(body.summary, 1500);
      const pitchDeckUrl = cleanStr(body.pitchDeckUrl, 400);
      const pitchVideoUrl = cleanStr(body.pitchVideoUrl, 400);
      const validStatuses: StartupStatus[] = ['pendente', 'em_analise', 'verificada', 'rejeitada'];
      const rawStatus = cleanStr(body.status, 30) as StartupStatus;
      const status: StartupStatus = validStatuses.includes(rawStatus) ? rawStatus : 'verificada';

      const images = Array.isArray(body.images)
        ? body.images
            .filter((img): img is string => typeof img === 'string' && img.trim().length > 0)
            .map((img) => img.trim().slice(0, 400))
            .slice(0, 10)
        : [];

      if (!name || !fundingAmount || !summary) {
        return NextResponse.json(
          { error: 'Preencha pelo menos o nome, o valor pretendido e o resumo.' },
          { status: 400 }
        );
      }

      if (!isValidHttpUrl(pitchDeckUrl) || !isValidHttpUrl(pitchVideoUrl)) {
        return NextResponse.json(
          { error: 'Os links de Pitch Deck e Vídeo devem começar com https:// ou http://.' },
          { status: 400 }
        );
      }

      if (action === 'create_startup') {
        const id = `st-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
        const doc: StartupDoc = {
          _id: `startup:${id}`,
          docType: 'startup_application',
          id,
          name,
          founder: founder || 'Equipa ABN',
          email: email || '',
          whatsapp,
          country,
          sector,
          stage,
          fundingAmount,
          useOfFunds,
          estimates,
          summary,
          ...(pitchDeckUrl ? { pitchDeckUrl } : {}),
          ...(pitchVideoUrl ? { pitchVideoUrl } : {}),
          ...(images.length > 0 ? { images } : {}),
          status,
          createdAt: nowIso,
          updatedAt: nowIso,
        };
        await db.collection<StartupDoc>(COLLECTION).insertOne(doc);
        return NextResponse.json({ ok: true, startup: doc });
      }

      const id = cleanStr(body.id, 80);
      if (!id) {
        return NextResponse.json({ error: 'ID inválido.' }, { status: 400 });
      }

      const updateFields: Record<string, unknown> = {
        name,
        founder,
        email,
        whatsapp,
        country,
        sector,
        stage,
        fundingAmount,
        useOfFunds,
        estimates,
        summary,
        pitchDeckUrl: pitchDeckUrl || '',
        pitchVideoUrl: pitchVideoUrl || '',
        images,
        status,
        updatedAt: nowIso,
      };

      await db.collection<StartupDoc>(COLLECTION).updateOne(
        { _id: `startup:${id}` },
        { $set: updateFields }
      );
      const updated = await db.collection<StartupDoc>(COLLECTION).findOne({ _id: `startup:${id}` });
      return NextResponse.json({ ok: true, startup: updated });
    }

    if (action === 'delete_startup') {
      const id = cleanStr(body.id, 80);
      if (!id) return NextResponse.json({ error: 'ID inválido.' }, { status: 400 });
      await db.collection<StartupDoc>(COLLECTION).deleteOne({ _id: `startup:${id}` });
      return NextResponse.json({ ok: true, id });
    }

    if (action === 'delete_interest') {
      const id = cleanStr(body.id, 80);
      if (!id) return NextResponse.json({ error: 'ID inválido.' }, { status: 400 });
      await db
        .collection<InvestorInterestDoc>(COLLECTION)
        .deleteOne({ _id: `investor_interest:${id}` });
      return NextResponse.json({ ok: true, id });
    }

    return NextResponse.json({ error: 'Ação inválida.' }, { status: 400 });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Erro ao processar pedido.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
