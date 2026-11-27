import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/Sections";
import { NewsCard } from "@/components/Newsroom";
import ShareButtons from "@/components/ShareButtons";
import { categoryLabel } from "@/lib/categories";
import { fmtDate, readMinutes } from "@/lib/format";
import { cld } from "@/lib/media";
import { renderMarkdown } from "@/lib/markdown";
import { getPublishedBySlug, listPublished } from "@/lib/posts";
import { SITE } from "@/lib/site";
import { tagHref } from "@/lib/tags";

export const revalidate = 60;
type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = await getPublishedBySlug(slug);
  if (!p) return { title: "Article not found", robots: { index: false } };
  return {
    title: p.title,
    description: p.excerpt || p.content.slice(0, 150),
    alternates: { canonical: `/newsroom/${p.slug}` },
    openGraph: { type: "article", url: `/newsroom/${p.slug}`, title: p.title, description: p.excerpt, publishedTime: p.publishedAt ?? undefined, images: p.coverUrl ? [cld(p.coverUrl, 1200)] : undefined },
  };
}

export default async function ArticlePage({ params }: Params) {
  const { slug } = await params;
  const p = await getPublishedBySlug(slug);
  if (!p) return notFound();
  const sameCat = (await listPublished(30)).filter((x) => x.id !== p.id);
  const more = [...sameCat.filter((x) => x.category === p.category), ...sameCat.filter((x) => x.category !== p.category)].slice(0, 3);
  const url = `${SITE.url}/newsroom/${p.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": p.type === "blog" ? "BlogPosting" : "NewsArticle",
    headline: p.title,
    description: p.excerpt,
    image: p.coverUrl ? [cld(p.coverUrl, 1200)] : undefined,
    datePublished: p.publishedAt,
    dateModified: p.updatedAt,
    author: { "@type": "Organization", name: p.author },
    publisher: { "@type": "Organization", name: SITE.name, logo: { "@type": "ImageObject", url: `${SITE.url}/images/logo.png` } },
    mainEntityOfPage: url,
  };
  return (
    <>
      <article className="art2">
        <nav className="crumbs2" aria-label="Breadcrumb"><Link href="/newsroom">Newsroom</Link> / <Link href={p.category === "news" ? "/newsroom" : `/newsroom?category=${p.category}`}>{categoryLabel(p.category)}</Link></nav>
        <span className="cat">{p.type === "blog" ? "Blog" : categoryLabel(p.category)}</span>
        <h1>{p.title}</h1>
        {p.excerpt && <p className="dek">{p.excerpt}</p>}
        <p className="by2"><span>By <b>{p.author}</b></span><span>{fmtDate(p.publishedAt)}</span><span>{readMinutes(p.content)} min read</span></p>
        {p.coverUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="art-cover" src={cld(p.coverUrl, 1400)} alt={p.title} />
        )}
        <div className="prose" dangerouslySetInnerHTML={{ __html: renderMarkdown(p.content) }} />
        {p.tags.length > 0 && <p className="tags" aria-label="Tags">{p.tags.map((t) => (<Link key={t} href={tagHref(t)}>#{t}</Link>))}</p>}
        <ShareButtons url={url} title={p.title} />
        <p><Link href="/newsroom" className="btn2">Back to the newsroom</Link></p>
      </article>
      {more.length > 0 && (
        <section className="rel">
          <div className="cx">
            <header className="sh"><h2>More from the newsroom</h2><Link href="/newsroom">View all</Link></header>
            <div className="ng2">{more.map((m) => (<NewsCard key={m.id} post={m} />))}</div>
          </div>
        </section>
      )}
      <CtaBand />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
