import type { Metadata } from "next";
import Link from "next/link";
import { ClientLogos, CtaBand, PageHead } from "@/components/Sections";
import ProjectCard from "@/components/ProjectCard";
import { ALL_CATEGORIES } from "@/lib/projects";
import { allProjects } from "@/lib/projects-db";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Completed projects, selected assignments and clients of Elite Hive Kenya across aerial photography, film production, corporate photography, events and documentaries.",
  alternates: { canonical: "/portfolio" },
  openGraph: { url: "/portfolio", title: "Portfolio | Elite Hive Kenya" },
};

export default async function PortfolioPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams;
  const active = ALL_CATEGORIES.find((c) => c === category);
  const projects = await allProjects();
  const list = active ? projects.filter((p) => p.category === active) : projects;
  return (
    <>
      <PageHead title="Our Work" text="Completed projects, selected assignments and the clients we have worked with." photo="p6" crumbs={[{ label: "Home", href: "/" }, { label: "Portfolio" }]} />
      <section className="pg" style={{ maxWidth: 1280 }}>
        <nav className="chips sc" aria-label="Project categories">
          <Link href="/portfolio" aria-current={!active ? "page" : undefined}>All projects</Link>
          {ALL_CATEGORIES.map((c) => (
            <Link key={c} href={`/portfolio?category=${encodeURIComponent(c)}`} aria-current={active === c ? "page" : undefined}>{c}</Link>
          ))}
        </nav>
        {list.length > 0 ? (
          <div className="pjg">{list.map((p) => (<ProjectCard key={p.slug} project={p} />))}</div>
        ) : (
          <p>No {active} projects are published yet. <Link href="/contact">Contact us</Link> and we will share relevant work.</p>
        )}

        <div className="sh sub"><h2>Clients we work with</h2></div>
        <ClientLogos />
      </section>
      <CtaBand />
    </>
  );
}
