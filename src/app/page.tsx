import type { Metadata } from "next";
import rawDefaultContent from "@/data/siteContent.json";
import { getMongoDb } from "@/lib/mongodb";
import type { SiteContent } from "@/types/siteContent";
import HomePageClient from "@/components/HomePageClient";

export const dynamic = "force-dynamic";

const SITE_URL = "https://www.abnafrobiznetwork.com";
const DEFAULT_TITLE = "AfroBiz Network (ABN) – Ecossistema africano de empreendedorismo e negócios";
const DEFAULT_DESC =
  "Formação, mentoria, incubação, clientes e parceiros para o seu negócio crescer em Moçambique, Angola, Guiné-Bissau, São Tomé e Príncipe e Cabo Verde.";
const DEFAULT_IMAGE = `${SITE_URL}/abn-logo.png`;

function toAbsoluteUrl(img?: string): string {
  if (!img || img.startsWith("data:")) return DEFAULT_IMAGE;
  if (img.startsWith("http://") || img.startsWith("https://")) return img;
  const path = img.startsWith("/") ? img : `/${img}`;
  return `${SITE_URL}${encodeURI(path)}`;
}

function truncateText(text: string | undefined, max = 160): string {
  const clean = (text || "").replace(/\s+/g, " ").trim();
  if (!clean) return DEFAULT_DESC;
  return clean.length > max ? `${clean.slice(0, max - 1).trim()}…` : clean;
}

async function loadSiteContent(): Promise<SiteContent> {
  try {
    const db = await getMongoDb();
    const doc = await db
      .collection<{ _id: string; content?: SiteContent }>("site_content")
      .findOne({ _id: "main" });
    if (doc?.content) return doc.content;
  } catch {
    // Fallback cleanly to bundled JSON
  }
  return rawDefaultContent as unknown as SiteContent;
}

type SearchParamsInput = Promise<{
  noticia?: string;
  pesquisa?: string;
  curso?: string;
  evento?: string;
}>;

export async function generateMetadata({
  searchParams,
}: {
  searchParams: SearchParamsInput;
}): Promise<Metadata> {
  const params = await searchParams;
  const content = await loadSiteContent();

  let title = DEFAULT_TITLE;
  let description = DEFAULT_DESC;
  let image = DEFAULT_IMAGE;
  let shareUrl = SITE_URL;

  if (params.noticia) {
    const art = content.articles?.items?.find((a) => a.id === params.noticia && !a.hidden);
    if (art) {
      title = `${art.title} | ABN`;
      description = truncateText(art.desc);
      image = toAbsoluteUrl(art.img);
      shareUrl = `${SITE_URL}/?noticia=${encodeURIComponent(art.id)}`;
    }
  } else if (params.pesquisa) {
    const item = content.research?.items?.find((r) => r.id === params.pesquisa && !r.hidden);
    if (item) {
      title = `${item.title} | ABN`;
      description = truncateText(item.summary || item.body);
      image = toAbsoluteUrl(item.image);
      shareUrl = `${SITE_URL}/?pesquisa=${encodeURIComponent(item.id)}`;
    }
  } else if (params.curso) {
    const course = content.forIndividuals?.offers?.find((o) => o.id === params.curso);
    if (course) {
      title = `${course.title} | ABN`;
      description = truncateText(course.description);
      shareUrl = `${SITE_URL}/?curso=${encodeURIComponent(course.id)}`;
    }
  } else if (params.evento) {
    const allEvents = [
      ...(content.events?.upcoming || []),
      ...(content.events?.past || []),
    ];
    const ev = allEvents.find((e) => e.id === params.evento);
    if (ev) {
      title = `${ev.title} | ABN`;
      description = truncateText(ev.description);
      shareUrl = `${SITE_URL}/?evento=${encodeURIComponent(ev.id)}`;
    }
  }

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    openGraph: {
      title,
      description,
      url: shareUrl,
      siteName: "AfroBiz Network (ABN)",
      type: "article",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export default function Home() {
  return <HomePageClient />;
}
