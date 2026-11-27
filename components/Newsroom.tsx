import Link from "next/link";
import { bgUrl, cld } from "@/lib/media";
import { categoryLabel } from "@/lib/categories";
import { fmtDate, readMinutes } from "@/lib/format";
import { listPublished, type Post } from "@/lib/posts";

export { fmtDate };

const FALLBACK = { background: "linear-gradient(135deg,#2a3148,#07080c)" };
export const coverStyle = (p: Post, w = 800, overlay?: string) => (p.coverUrl ? bgUrl(cld(p.coverUrl, w), overlay) : FALLBACK);

/** Standard story card. Image beside the text on phones, image on top from tablet up. */
export function NewsCard({ post }: { post: Post }) {
  return (
    <Link className="nc2" href={`/newsroom/${post.slug}`}>
      <div className="nc2i" style={coverStyle(post)} role="img" aria-label={post.title}>
        <span className="cat">{post.type === "blog" ? "Blog" : categoryLabel(post.category)}</span>
      </div>
      <div className="nc2b">
        <h3>{post.title}</h3>
        <p className="meta"><span>{fmtDate(post.publishedAt)}</span><span>{readMinutes(post.content)} min read</span></p>
      </div>
    </Link>
  );
}

/** Large lead story used at the top of the homepage and the newsroom. */
export function FeaturedStory({ post }: { post: Post }) {
  return (
    <Link className="fs" href={`/newsroom/${post.slug}`} style={coverStyle(post, 1400, "linear-gradient(180deg,#0000 20%,#000d 100%)")}>
      <span className="cat">{post.type === "blog" ? "Blog" : categoryLabel(post.category)}</span>
      <h2>{post.title}</h2>
      {post.excerpt && <p>{post.excerpt}</p>}
      <span className="fsm"><span>{fmtDate(post.publishedAt)}</span><span>{readMinutes(post.content)} min read</span><b>Read story</b></span>
    </Link>
  );
}

/** Ranked list used in the "Top stories" sidebar. */
export function RankedList({ posts }: { posts: Post[] }) {
  return (
    <ol className="rl2">
      {posts.map((p, i) => (
        <li key={p.id}>
          <Link href={`/newsroom/${p.slug}`}>
            <span className="rn2">{i + 1}</span>
            <span className="rt2"><strong>{p.title}</strong><small>{p.type === "blog" ? "Blog" : categoryLabel(p.category)} · {fmtDate(p.publishedAt)}</small></span>
          </Link>
        </li>
      ))}
    </ol>
  );
}

/** Kept for pages that only need the latest few stories. */
export async function LatestNews() {
  const posts = await listPublished(3);
  if (posts.length === 0) return null;
  return (
    <section className="ln">
      <div className="cx">
        <h2>From the Newsroom</h2>
        <div className="ng2">{posts.map((p) => (<NewsCard key={p.id} post={p} />))}</div>
      </div>
    </section>
  );
}
