/**
 * About page content. Everything here comes from Elite Hive's own published text.
 * Missing items are null so the site can flag them instead of inventing facts.
 */
export const ABOUT = {
  background:
    "Elite Hive is a technology, media and communications company providing creative, digital, technical and business solutions to individuals, businesses, institutions and organisations. We deliver independent journalism, professional media production, aerial intelligence and innovative digital solutions from Nairobi, Kenya, for audiences across Kenya, Africa and the world.",
  mission: "To inform, inspire and connect audiences through credible journalism, powerful storytelling and innovative technology.",
  /** Not yet provided. Add the vision statement here (text) when confirmed. */
  vision: null as string | null,
  /** Not yet provided. Add leaders as { name, role, bio } when confirmed. */
  leadership: [] as { name: string; role: string; bio?: string }[],
  values: [
    { title: "Professional quality", text: "Certified pilots and cinematographers working to the highest industry standards." },
    { title: "Creative excellence", text: "Original ideas, carefully produced, from first concept to final delivery." },
    { title: "Client focused", text: "Tailored packages that match your objectives, budget and timeline." },
    { title: "Safe and compliant", text: "Strict adherence to regulations, risk assessments and insurance protocols." },
  ],
};

/** Show clearly marked "to be confirmed" notes for missing About information. Set NEXT_PUBLIC_SHOW_PLACEHOLDERS=false to hide them. */
export const SHOW_PLACEHOLDERS = process.env.NEXT_PUBLIC_SHOW_PLACEHOLDERS !== "false";
