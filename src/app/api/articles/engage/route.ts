import { NextRequest, NextResponse } from 'next/server';
import rawDefaultContent from '@/data/siteContent.json';
import { getMongoDb } from '@/lib/mongodb';
import type { SiteContent } from '@/types/siteContent';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

// Reuse existing `site_content` collection to avoid Atlas M0 500-collection limit.
const COLLECTION = 'site_content';
const DOC_PREFIX = 'article_engage:';

export interface ArticleComment {
  id: string;
  name: string;
  text: string;
  createdAt: string;
}

interface ArticleEngageDoc {
  _id: string;
  docType: 'article_engage';
  articleId: string;
  likedBy?: string[];
  comments?: ArticleComment[];
  updatedAt?: string;
}

function sanitizeArticleId(raw: string): string {
  return raw.trim().replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 80);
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

export async function GET(req: NextRequest) {
  try {
    const articleId = sanitizeArticleId(req.nextUrl.searchParams.get('articleId') || '');
    const visitorId = (req.nextUrl.searchParams.get('visitorId') || '').trim().slice(0, 64);

    if (!articleId) {
      return NextResponse.json({ error: 'articleId obrigatório.' }, { status: 400 });
    }

    const db = await getMongoDb();
    const doc = await db
      .collection<ArticleEngageDoc>(COLLECTION)
      .findOne({ _id: `${DOC_PREFIX}${articleId}` });

    const likedBy = doc?.likedBy || [];
    const comments = doc?.comments || [];

    return NextResponse.json({
      articleId,
      likes: likedBy.length,
      liked: Boolean(visitorId) && likedBy.includes(visitorId),
      comments: [...comments].reverse(),
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Erro ao carregar interações.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      action?: 'toggle_like' | 'add_comment' | 'delete_comment';
      articleId?: string;
      visitorId?: string;
      name?: string;
      text?: string;
      commentId?: string;
    };

    const articleId = sanitizeArticleId(body?.articleId || '');
    if (!articleId) {
      return NextResponse.json({ error: 'articleId obrigatório.' }, { status: 400 });
    }

    const db = await getMongoDb();
    const col = db.collection<ArticleEngageDoc>(COLLECTION);
    const docId = `${DOC_PREFIX}${articleId}`;
    const nowIso = new Date().toISOString();

    if (body.action === 'toggle_like') {
      const visitorId = (body.visitorId || '').trim().slice(0, 64);
      if (!visitorId) {
        return NextResponse.json({ error: 'visitorId obrigatório.' }, { status: 400 });
      }

      const existing = await col.findOne({ _id: docId });
      const alreadyLiked = Boolean(existing?.likedBy?.includes(visitorId));

      if (alreadyLiked) {
        await col.updateOne(
          { _id: docId },
          {
            $pull: { likedBy: visitorId },
            $set: { updatedAt: nowIso },
          }
        );
      } else {
        await col.updateOne(
          { _id: docId },
          {
            $addToSet: { likedBy: visitorId },
            $set: { docType: 'article_engage', articleId, updatedAt: nowIso },
          },
          { upsert: true }
        );
      }

      const updated = await col.findOne({ _id: docId });
      const likedBy = updated?.likedBy || [];
      return NextResponse.json({
        ok: true,
        likes: likedBy.length,
        liked: likedBy.includes(visitorId),
      });
    }

    if (body.action === 'add_comment') {
      const name = (body.name || '').trim().slice(0, 60);
      const text = (body.text || '').trim().slice(0, 800);
      if (name.length < 2) {
        return NextResponse.json({ error: 'Indique o seu nome (mín. 2 caracteres).' }, { status: 400 });
      }
      if (text.length < 2) {
        return NextResponse.json({ error: 'Escreva um comentário antes de enviar.' }, { status: 400 });
      }

      const newComment: ArticleComment = {
        id: `c-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
        name,
        text,
        createdAt: nowIso,
      };

      await col.updateOne(
        { _id: docId },
        {
          $push: { comments: newComment },
          $set: { docType: 'article_engage', articleId, updatedAt: nowIso },
        },
        { upsert: true }
      );

      const updated = await col.findOne({ _id: docId });
      return NextResponse.json({
        ok: true,
        comment: newComment,
        comments: [...(updated?.comments || [])].reverse(),
      });
    }

    if (body.action === 'delete_comment') {
      const providedHash = (req.headers.get('x-admin-pin-hash') || '').trim();
      const expectedHash = await getExpectedPinHash();
      if (!providedHash || providedHash !== expectedHash) {
        return NextResponse.json({ error: 'Não autorizado.' }, { status: 401 });
      }

      const commentId = (body.commentId || '').trim();
      if (!commentId) {
        return NextResponse.json({ error: 'commentId obrigatório.' }, { status: 400 });
      }

      await col.updateOne(
        { _id: docId },
        {
          $pull: { comments: { id: commentId } },
          $set: { updatedAt: nowIso },
        }
      );

      const updated = await col.findOne({ _id: docId });
      return NextResponse.json({
        ok: true,
        comments: [...(updated?.comments || [])].reverse(),
      });
    }

    return NextResponse.json({ error: 'Ação inválida.' }, { status: 400 });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Erro ao registar interação.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
