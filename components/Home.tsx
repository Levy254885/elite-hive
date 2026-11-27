import Link from "next/link";
import { ArrowRight } from "lucide-react";
import HeroVideo from "./HeroVideo";
import { Badges, ClientLogos, ServicesOverview } from "./Sections";
import ProjectCard from "./ProjectCard";
import { FeaturedStory, NewsCard, RankedList } from "./Newsroom";
import { bg } from "@/lib/media";
import { NEWS_CATEGORIES, categoryLabel } from "@/lib/categories";
import { ABOUT } from "@/lib/about";
import { allProjects } from "@/lib/projects-db";
import { QUOTE_HREF } from "@/lib/site";
import { SERVICES } from "@/lib/services";
import type { Post } from "@/lib/posts";

/** Phones: looping video strip. Every size: who we are, what we do and the lead story. */
export function HomeHero({ lead }: { lead?: Post }) {
  return (
    <>
      <div className="hv"><HeroVideo /></div>
      <section className="nh">
        <div className="cx nhg">
          <div className="nhi">
            <span className="nht">Elite Hive Kenya</span>
            <h1>Beyond Vision. <em>Beyond Limits.</em></h1>
            <p className="lead">Elite Hive is a digital media and creative technology company delivering independent journalism, professional media production, aerial intelligence and innovative digital solutions.</p>
            <p className="verbs">We Capture. We Create. We Inform.</p>
            <div className="nhc">
              <Link className="btn2 y" href="/newsroom">Read the newsroom <ArrowRight aria-hidden /></Link>
              <a className="btn2" href={QUOTE_HREF}>Request a quote</a>
            </div>
            <ul className="nhs" aria-label="Our services">
              {SERVICES.slice(0, 7).map((s) => (<li key={s.slug}><Link href={`/services/${s.slug}`}>{s.title}</Link></li>))}
            </ul>
          </div>
          <div className="nhf">
            {lead ? (
              <FeaturedStory post={lead} />
            ) : (
              <Link className="fs" href="/newsroom" style={bg("p10", "linear-gradient(180deg,#0000 20%,#000d 100%)")}>
                <span className="cat">Newsroom</span>
                <h2>The Elite Hive Newsroom</h2>
                <p>Independent journalism from Kenya, Africa and the world. Stories appear here as soon as they are published.</p>
                <span className="fsm"><b>Visit the newsroom</b></span>
              </Link>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

const TOPICS: [string, string][] = [
  ["General News", "/newsroom"],
  ["Technology", "/newsroom?category=technology"],
  ["Business", "/newsroom?category=business"],
  ["Entertainment", "/newsroom?category=entertainment"],
  ["Education", "/newsroom?category=education"],
  ["Media", "/newsroom?category=media"],
  ["Innovation", "/newsroom?category=innovation"],
  ["Kenya", "/newsroom?category=kenya"],
  ["Africa", "/newsroom?category=africa"],
  ["The World", "/newsroom?category=world"],
];

export function TopicsBar() {
  return (
    <nav className="tpb" aria-label="Newsroom topics">
      <div className="cx tpi">
        <span className="tpl">Topics</span>
        <ul>
          {TOPICS.map(([label, href]) => (<li key={label}><Link href={href}>{label}</Link></li>))}
          <li><Link href="/newsroom" className="all">All stories <ArrowRight aria-hidden /></Link></li>
        </ul>
      </div>
    </nav>
  );
}

export function HomeNews({ posts }: { posts: Post[] }) {
  const latest = posts.slice(1, 7);
  const top = posts.slice(7, 12);
  const counts = new Map<string, number>();
  posts.forEach((p) => counts.set(p.category, (counts.get(p.category) ?? 0) + 1));
  return (
    <section className="hn2" id="latest">
      <div className="cx hn2g">
        <div>
          <header className="sh"><h2>Latest news</h2><Link href="/newsroom">View all <ArrowRight aria-hidden /></Link></header>
          {latest.length > 0 ? (
            <div className="ng2">{latest.map((p) => (<NewsCard key={p.id} post={p} />))}</div>
          ) : (
            <p className="emp">More stories are on the way. Visit the <Link href="/newsroom">newsroom</Link> for everything we have published.</p>
          )}
        </div>
        <aside className="sd" aria-label="Top stories and topics">
          {top.length > 0 ? (
            <>
              <header className="sh"><h2>Top stories</h2></header>
              <RankedList posts={top} />
            </>
          ) : (
            <>
              <header className="sh"><h2>Browse topics</h2></header>
              <ul className="tl2">
                {NEWS_CATEGORIES.filter((c) => counts.has(c.slug)).map((c) => (<li key={c.slug}><Link href={c.slug === "news" ? "/newsroom" : `/newsroom?category=${c.slug}`}>{c.label}<b>{counts.get(c.slug)}</b></Link></li>))}
                {counts.size === 0 && <li className="emp">Topics appear when stories are published.</li>}
              </ul>
            </>
          )}
        </aside>
      </div>
    </section>
  );
}

const ROWS = ["technology", "business", "entertainment", "education", "news"] as const;

/** One short row per main category, only for categories that have stories. */
export function CategoryRows({ posts }: { posts: Post[] }) {
  const lead = posts[0]?.id;
  const rows = ROWS.map((c) => ({ c, items: posts.filter((p) => p.category === c && p.id !== lead).slice(0, 3) })).filter((r) => r.items.length > 0);
  if (rows.length === 0) return null;
  return (
    <section className="cr2">
      <div className="cx">
        {rows.map(({ c, items }) => (
          <div className="cr2r" key={c}>
            <header className="sh"><h2>{categoryLabel(c)}</h2><Link href={c === "news" ? "/newsroom" : `/newsroom?category=${c}`}>See all <ArrowRight aria-hidden /></Link></header>
            <div className="ng2">{items.map((p) => (<NewsCard key={p.id} post={p} />))}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function WhoWeAre() {
  return (
    <section className="who">
      <div className="cx">
        <span className="eyebrow">About Elite Hive</span>
        <h2>A media and communications company that tells stories and builds technology.</h2>
        <div className="who3">
          <div><h3>Who we are</h3><p>{ABOUT.background}</p></div>
          <div><h3>What we do</h3><p>We produce film, television and video, photography and aerial footage, run digital communications and branding, publish an independent newsroom, and build technology and digital solutions.</p></div>
          <div><h3>The value we bring</h3><p>Credible journalism, professionally produced media, safe and compliant aerial operations, and packages tailored to your objectives, budget and timeline.</p></div>
        </div>
        <Badges />
      </div>
    </section>
  );
}

export function HomeServices() {
  return (
    <section className="svh">
      <div className="cx">
        <header className="sh"><h2>Our services</h2><Link href="/services">All services <ArrowRight aria-hidden /></Link></header>
        <ServicesOverview compact />
      </div>
    </section>
  );
}

export async function SelectedWork() {
  const projects = (await allProjects()).slice(0, 3);
  return (
    <section className="swk">
      <div className="cx">
        <header className="sh"><h2>Selected work</h2><Link href="/portfolio">Full portfolio <ArrowRight aria-hidden /></Link></header>
        <div className="pjg">{projects.map((p) => (<ProjectCard key={p.slug} project={p} />))}</div>
        <header className="sh sub"><h2>Clients we work with</h2><Link href="/clients">All clients <ArrowRight aria-hidden /></Link></header>
        <ClientLogos />
      </div>
    </section>
  );
}

export function Strengths() {
  return (
    <section className="str">
      <div className="cx">
        <h2>Why organisations choose Elite Hive</h2>
        <ul>
          {ABOUT.values.map((v) => (<li key={v.title}><h3>{v.title}</h3><p>{v.text}</p></li>))}
        </ul>
      </div>
    </section>
  );
}
