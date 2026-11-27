import type { Metadata } from "next";
import { ClientLogos, CtaBand, PageHead } from "@/components/Sections";

export const metadata: Metadata = {
  title: "Our Clients",
  description: "Organisations that work with Elite Hive Kenya on media production, photography, communications and technology projects.",
  alternates: { canonical: "/clients" },
  openGraph: { url: "/clients", title: "Our Clients | Elite Hive Kenya" },
};

export default function ClientsPage() {
  return (
    <>
      <PageHead title="Our Clients" text="We partner with brands, businesses and organisations to tell their stories." photo="p14" crumbs={[{ label: "Home", href: "/" }, { label: "Our Clients" }]} />
      <section className="pg" style={{ maxWidth: 1100 }}>
        <ClientLogos />
      </section>
      <CtaBand />
    </>
  );
}
