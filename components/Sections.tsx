import Link from "next/link";
import { ArrowRight, BadgeCheck, Camera, Clapperboard, Clock, Cpu, Laptop, Mail, MapPin, Megaphone, Palette, Phone, Plane, ShieldCheck, Users, Video } from "lucide-react";
import ContactForm from "./ContactForm";
import SocialLinks from "./SocialLinks";
import { bg } from "@/lib/media";
import { CLIENTS, EMAIL_HREF, QUOTE_HREF, SITE, TEL_HREF, WHATSAPP_HREF } from "@/lib/site";
import { SERVICES, SERVICE_GROUPS, type Service } from "@/lib/services";

const ICONS = { plane: Plane, clapperboard: Clapperboard, users: Users, laptop: Laptop, camera: Camera, video: Video, megaphone: Megaphone, palette: Palette, cpu: Cpu } as const;
export const ServiceIcon = ({ name }: { name: Service["icon"] }) => {
  const I = ICONS[name];
  return <I aria-hidden />;
};

export function PageHead({ title, text, photo, crumbs }: { title: string; text?: string; photo: string; crumbs: { label: string; href?: string }[] }) {
  return (
    <section className="pgh" style={bg(photo, "linear-gradient(#000a,#000c)")}>
      <nav className="crumbs" aria-label="Breadcrumb">
        {crumbs.map((c, i) => (
          <span key={c.label}>{c.href ? <Link href={c.href}>{c.label}</Link> : c.label}{i < crumbs.length - 1 ? " / " : ""}</span>
        ))}
      </nav>
      <h1>{title}</h1>
      {text && <p>{text}</p>}
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="cb" style={bg("p9", "linear-gradient(90deg,#000d,#0009)")}>
      <div className="cx cbi">
        <h2>Ready to Tell Your Story?</h2>
        <p>Get in touch with us today for your next project.</p>
        <div className="cbb">
          <a className="by" href={QUOTE_HREF}>Request a Quote</a>
          <a className="by o" href={EMAIL_HREF}>Email Us</a>
          {WHATSAPP_HREF && <a className="by o" href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer">WhatsApp</a>}
        </div>
      </div>
    </section>
  );
}

/** Client logos supplied by Elite Hive. */
export function ClientLogos() {
  return (
    <ul className="clg">
      {CLIENTS.map((c) => (
        <li key={c.key}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/clients/${c.key}.png`} alt={c.name} loading="lazy" />
        </li>
      ))}
    </ul>
  );
}

/** Services grouped so visitors can scan them quickly. */
export function ServicesOverview({ compact = false }: { compact?: boolean }) {
  return (
    <div className="sgs">
      {SERVICE_GROUPS.map((g) => (
        <div className="sg2" key={g}>
          <h3 className="sgh">{g}</h3>
          <ul className="sl2">
            {SERVICES.filter((s) => s.group === g).map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="sx">
                  <span className="sxi"><ServiceIcon name={s.icon} /></span>
                  <span className="sxt">
                    <strong>{s.title}</strong>
                    <span>{s.short}</span>
                    {!compact && <em>{s.offerings.map((o) => o.title).join(" · ")}</em>}
                  </span>
                  <span className="sxa"><ArrowRight aria-hidden /></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function Badges() {
  return (
    <ul className="bdg2">
      <li><Camera aria-hidden />Certified pilots</li>
      <li><ShieldCheck aria-hidden />Licensed operators</li>
      <li><BadgeCheck aria-hidden />Insurance protocols</li>
    </ul>
  );
}

export function ContactBlock() {
  return (
    <section className="ct2">
      <div className="cx ct2g">
        <div className="ct2i">
          <h2>Contact us</h2>
          <p>Tell us about your project, ask for a quote or send a press enquiry. We reply on the next working day.</p>
          <ul className="ct2l">
            <li><Mail aria-hidden /><div><strong>Email</strong><a href={`mailto:${SITE.email}`}>{SITE.email}</a></div></li>
            {SITE.phoneDisplay && TEL_HREF && <li><Phone aria-hidden /><div><strong>Telephone</strong><a href={TEL_HREF}>{SITE.phoneDisplay}</a></div></li>}
            <li><MapPin aria-hidden /><div><strong>Location</strong><span>{SITE.city}, {SITE.country}</span></div></li>
            <li><Clock aria-hidden /><div><strong>Office hours</strong><span>{SITE.hours}</span></div></li>
          </ul>
          <div className="ct2a">
            <a className="by" href={QUOTE_HREF}>Request a Quote by email</a>
            {WHATSAPP_HREF && <a className="by o" href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer">WhatsApp</a>}
          </div>
          <SocialLinks className="dark" />
        </div>
        <div className="ct2f">
          <h2>Send an enquiry</h2>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
