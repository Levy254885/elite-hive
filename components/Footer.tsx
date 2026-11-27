import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import SocialLinks from "./SocialLinks";
import { BRAND, QUOTE_HREF, SITE, TEL_HREF } from "@/lib/site";
import { SERVICES } from "@/lib/services";
import { NEWS_CATEGORIES } from "@/lib/categories";

const TOPICS = ["news", "technology", "business", "entertainment", "education", "kenya", "africa", "world"] as const;

export default function Footer() {
  return (
    <footer className="ft2">
      <div className="cx ft2g">
        <div className="ft2b">
          <span className="fl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/logo.png" width={334} height={303} alt="Elite Hive Kenya" />
          </span>
          <p>{SITE.description}</p>
          {SITE.socials.length > 0 && <p className="ft2s">Follow Elite Hive</p>}
          <SocialLinks />
        </div>

        <nav className="ft2c" aria-label="Explore">
          <h3>Explore</h3>
          <ul>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/about">About us</Link></li>
            <li><Link href="/services">Services</Link></li>
            <li><Link href="/portfolio">Portfolio</Link></li>
            <li><Link href="/newsroom">Newsroom</Link></li>
            <li><Link href="/clients">Clients</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </nav>

        <nav className="ft2c" aria-label="Services">
          <h3>Services</h3>
          <ul>
            {SERVICES.map((s) => (<li key={s.slug}><Link href={`/services/${s.slug}`}>{s.title}</Link></li>))}
          </ul>
        </nav>

        <nav className="ft2c" aria-label="Newsroom topics">
          <h3>Newsroom</h3>
          <ul>
            {TOPICS.map((t) => {
              const c = NEWS_CATEGORIES.find((x) => x.slug === t)!;
              return <li key={t}><Link href={t === "news" ? "/newsroom" : `/newsroom?category=${t}`}>{c.label}</Link></li>;
            })}
          </ul>
        </nav>

        <div className="ft2c ft2k">
          <h3>Contact</h3>
          <ul>
            <li><Mail aria-hidden /><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
            {SITE.phoneDisplay && TEL_HREF && <li><Phone aria-hidden /><a href={TEL_HREF}>{SITE.phoneDisplay}</a></li>}
            <li><MapPin aria-hidden /><span>{SITE.city}, {SITE.country}</span></li>
            <li><Clock aria-hidden /><span>{SITE.hours}</span></li>
          </ul>
          <a className="ft2q" href={QUOTE_HREF}>Request a quote</a>
        </div>
      </div>

      <div className="ft2z">
        <div className="cx ft2zz">
          <p>© {new Date().getFullYear()} Elite Hive Kenya Ltd. All Rights Reserved.</p>
          <p className="ft2l">
            <Link href="/terms">Terms of Use</Link>
            <Link href="/terms#part-b-privacy-policy">Privacy Policy</Link>
            {BRAND.reach.map((r) => (<Link key={r.label} href={r.href}>{r.label}</Link>))}
          </p>
        </div>
      </div>
    </footer>
  );
}
