import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, PageHead, ServiceIcon } from "@/components/Sections";
import { bg } from "@/lib/media";
import { SERVICES, SERVICE_GROUPS } from "@/lib/services";
import { QUOTE_HREF } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Services",
  description: "Media production, photography, videography, drone and aerial, event coverage, digital communications, branding, media consultancy and technology solutions from Elite Hive Kenya in Nairobi.",
  alternates: { canonical: "/services" },
  openGraph: { url: "/services", title: "Our Services | Elite Hive Kenya" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHead title="Our Services" text="Creative production, communications and technology under one roof." photo="p8" crumbs={[{ label: "Home", href: "/" }, { label: "Our Services" }]} />
      <section className="pg">
        {SERVICE_GROUPS.map((g) => (
          <div key={g}>
            <h2 className="sdg">{g}</h2>
            {SERVICES.filter((s) => s.group === g).map((s) => (
              <article className="sdt" key={s.slug} id={s.slug}>
                <div className="im" role="img" aria-label={`${s.title} by Elite Hive Kenya`} style={bg(s.photo)} />
                <div>
                  <h2><span style={{ display: "inline-grid", placeItems: "center", width: 38, height: 38, background: "#FFD800", marginRight: 12, verticalAlign: "middle" }}><ServiceIcon name={s.icon} /></span>{s.title}</h2>
                  <p>{s.intro}</p>
                  <ul>{s.offerings.map((o) => (<li key={o.title}><b>{o.title}.</b> {o.text}</li>))}</ul>
                  <div className="nhc">
                    <Link className="btn2 y" href={`/services/${s.slug}`}>Read more</Link>
                    <a className="btn2" href={QUOTE_HREF}>Request a quote</a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ))}
      </section>
      <CtaBand />
    </>
  );
}
