import Header from "@/components/Header";
import Effects from "@/components/Effects";
import Footer from "@/components/Footer";
import Tracker from "@/components/Tracker";
import { SITE } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE.url}/#business`,
  name: SITE.name,
  url: SITE.url,
  image: `${SITE.url}/images/logo.png`,
  description: SITE.description,
  email: SITE.email,
  areaServed: "Kenya",
  address: { "@type": "PostalAddress", addressLocality: SITE.city, addressCountry: "KE" },
  openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "17:00" }],
  sameAs: SITE.socials.map((s) => s.href),
};

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main id="top">{children}</main>
      <Footer />
      <Effects />
      <Tracker />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
