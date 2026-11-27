import type { Metadata } from "next";
import { Badges, CtaBand, PageHead, ServicesOverview } from "@/components/Sections";
import { bg } from "@/lib/media";
import { ABOUT, SHOW_PLACEHOLDERS } from "@/lib/about";

export const metadata: Metadata = {
  title: "About Us",
  description: "Elite Hive is a digital media and creative technology company delivering independent journalism, professional media production, aerial intelligence and innovative digital solutions from Nairobi, Kenya.",
  alternates: { canonical: "/about" },
  openGraph: { url: "/about", title: "About Elite Hive Kenya" },
};

const Tbc = ({ what }: { what: string }) => (
  <span className="tbc"><b>To be confirmed</b>{what}</span>
);

export default function AboutPage() {
  return (
    <>
      <PageHead title="About Elite Hive" text="Beyond Vision. Beyond Limits. We Capture. We Create. We Inform." photo="p5" crumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]} />
      <section className="pg">
        <div className="abg">
          <div>
            <h2>Company background</h2>
            <p>{ABOUT.background}</p>
            <p>Our team of pilots and cinematographers is certified to the highest industry standards, and every aerial operation follows regulatory requirements, risk assessments and insurance protocols.</p>
            <Badges />
          </div>
          <div className="abp2" role="img" aria-label="Elite Hive crew filming on location" style={bg("p3")} />
        </div>

        <div className="vm">
          <div>
            <h2>Our vision</h2>
            {ABOUT.vision ? <p>{ABOUT.vision}</p> : SHOW_PLACEHOLDERS ? <Tbc what="The company vision statement has not been supplied yet. Add it in lib/about.ts." /> : <p>Coming soon.</p>}
          </div>
          <div>
            <h2>Our mission</h2>
            <p>{ABOUT.mission}</p>
          </div>
        </div>

        <h2 style={{ font: "800 clamp(24px,4vw,34px)/1.15 var(--font-mont),Montserrat,Arial", textTransform: "none", margin: "0 0 18px" }}>What we stand for</h2>
        <ul className="vl2">
          {ABOUT.values.map((v) => (<li key={v.title}><h3>{v.title}</h3><p>{v.text}</p></li>))}
        </ul>

        <div className="ldr">
          <h2>Leadership</h2>
          {ABOUT.leadership.length > 0 ? (
            <div className="ldg">
              {ABOUT.leadership.map((l) => (<article key={l.name}><h3>{l.name}</h3><p className="role">{l.role}</p>{l.bio && <p>{l.bio}</p>}</article>))}
            </div>
          ) : SHOW_PLACEHOLDERS ? (
            <Tbc what="Names, roles and short biographies of the leadership team have not been supplied yet. Add them in lib/about.ts." />
          ) : null}
        </div>
      </section>

      <section className="svh">
        <div className="cx">
          <h2 style={{ font: "800 clamp(24px,4vw,34px)/1.15 var(--font-mont),Montserrat,Arial", textTransform: "none", margin: "0 0 22px" }}>What we do</h2>
          <ServicesOverview compact />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
