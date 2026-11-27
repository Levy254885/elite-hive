import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, PageHead } from "@/components/Sections";
import { FeaturedStory, NewsCard } from "@/components/Newsroom";
import { NEWS_CATEGORIES, categoryLabel, isCategory } from "@/lib/categories";
import { listPublished } from "@/lib/posts";
import { tagSlug } from "@/lib/tags";

export const metadata: Metadata = {
  title: "Newsroom",
  description: "Independent journalism, news and blog posts from Elite Hive on technology, business, entertainment, education and more across Kenya, Africa and the world.",
  alternates: { canonical: "/newsroom" },
  openGraph: { url: "/newsroom", title: "Newsroom | Elite Hive Kenya" },
};

type SP = { category?: string; type?: string; tag?: string };
const MAIN = ["news", "technology", "business", "entertainment", "education"] as const;

export default async function NewsroomPage({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const category = isCategory(sp.category) ? sp.category : undefined;
  const type = sp.type === "blog" || sp.type === "news" ? sp.type : undefined;
  const tag = sp.tag ? tagSlug(sp.tag) : undefined;
  const all = await listPublished(200);

  const counts = new Map<string, { label: string; n: number }>();
  for (const p of all) for (const t of p.tags) {
    const k = tagSlug(t);
    if (!k) continue;
    const cur = counts.get(k);
    counts.set(k, { label: cur?.label ?? t, n: (cur?.n ?? 0) + 1 });
  }
  const topTags = [...counts.entries()].sort((a, b) => b[1].n - a[1].n).slice(0, 14);
  const tagName = tag ? counts.get(tag)?.label ?? tag.replace(/-/g, " ") : undefined;

  const posts = all.filter((p) => (!category || p.category === category) && (!type || p.type === type) && (!tag || p.tags.some((t) => tagSlug(t) === tag)));
  const href = (c?: string, t?: string, g?: string) => {
    const q = new URLSearchParams();
    if (c && c !== "news") q.set("category", c);
    if (t) q.set("type", t);
    if (g) q.set("tag", g);
    const s = q.toString();
    return s ? `/newsroom?${s}` : "/newsroom";
  };
  const filtered = Boolean(category || type || tag);
  const lead = !filtered ? posts[0] : undefined;
  const rest = lead ? posts.slice(1) : posts;
  const side = lead ? rest.slice(0, 3) : [];
  const grid = lead ? rest.slice(3) : rest;
  const others = NEWS_CATEGORIES.filter((c) => !(MAIN as readonly string[]).includes(c.slug));
  const title = tagName ? `#${tagName}` : category && category !== "news" ? categoryLabel(category) : "Newsroom";

  return (
    <>
      <PageHead title={title} text="Independent journalism, news and stories from Elite Hive. Kenya, Africa and the world." photo="p1" crumbs={[{ label: "Home", href: "/" }, { label: "Newsroom", href: filtered ? "/newsroom" : undefined }, ...(tagName ? [{ label: `Tag: ${tagName}` }] : category && category !== "news" ? [{ label: categoryLabel(category) }] : [])]} />
      <section className="pg" style={{ maxWidth: 1280 }}>
        <nav className="nrn" aria-label="Newsroom categories">
          {MAIN.map((c) => {
            const current = c === "news" ? !category : category === c;
            return <Link key={c} href={href(c, type, tag)} aria-current={current ? "page" : undefined}>{categoryLabel(c)}</Link>;
          })}
        </nav>
        <details className="nrm" open={category ? others.some((c) => c.slug === category) : false}>
          <summary>More categories</summary>
          <nav className="chips" aria-label="More categories">
            {others.map((c) => (<Link key={c.slug} href={href(c.slug, type, tag)} aria-current={category === c.slug ? "page" : undefined}>{c.label}</Link>))}
          </nav>
        </details>
        <nav className="chips sc" aria-label="Article type">
          <Link href={href(category, undefined, tag)} aria-current={!type ? "page" : undefined}>All</Link>
          <Link href={href(category, "news", tag)} aria-current={type === "news" ? "page" : undefined}>News</Link>
          <Link href={href(category, "blog", tag)} aria-current={type === "blog" ? "page" : undefined}>Blogs</Link>
          {tag && <Link href={href(category, type)}>Clear tag ×</Link>}
        </nav>
        {topTags.length > 0 && (
          <nav className="chips sc tagrow" aria-label="Popular tags">
            {topTags.map(([k, v]) => (<Link key={k} href={href(category, type, k)} aria-current={tag === k ? "page" : undefined}>#{v.label}</Link>))}
          </nav>
        )}

        {posts.length === 0 ? (
          <p>No articles here yet. Try another category or tag, or <Link href="/contact">contact us</Link>.</p>
        ) : (
          <>
            {lead && (
              <div className="nrl">
                <FeaturedStory post={lead} />
                <div className="ng2">{side.map((p) => (<NewsCard key={p.id} post={p} />))}</div>
              </div>
            )}
            {grid.length > 0 && <div className="ng2 nrg">{grid.map((p) => (<NewsCard key={p.id} post={p} />))}</div>}
          </>
        )}
      </section>
      <CtaBand />
    </>
  );
}
