import type { Metadata } from "next";
import { ContactBlock, PageHead } from "@/components/Sections";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact Elite Hive Kenya in Nairobi. Send an enquiry, request a quote or email us about media production, photography, communications and technology.",
  alternates: { canonical: "/contact" },
  openGraph: { url: "/contact", title: "Contact Elite Hive Kenya" },
};

export default function ContactPage() {
  return (
    <>
      <PageHead title="Contact Us" text="Tell us about your project and we will get back to you on the next working day." photo="p9" crumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]} />
      <ContactBlock />
    </>
  );
}
