export type ServiceIcon = "plane" | "clapperboard" | "users" | "laptop" | "camera" | "video" | "megaphone" | "palette" | "cpu";
export type ServiceGroup = "Creative production" | "Communications" | "Technology";

export type Service = {
  slug: string;
  title: string;
  group: ServiceGroup;
  icon: ServiceIcon;
  short: string;
  intro: string;
  photo: string; // key in lib/media.ts
  offerings: { title: string; text: string }[];
};

/**
 * Services listed in the company's own published content (website and Terms of Use).
 * Add or remove a service here and every menu, page and footer updates.
 */
export const SERVICES: Service[] = [
  {
    slug: "media-production",
    title: "Media Production",
    group: "Creative production",
    icon: "clapperboard",
    short: "Film, television and video production.",
    intro: "From concept to final edit, we plan, shoot and produce film, television and video that tells your story clearly and professionally.",
    photo: "p5",
    offerings: [
      { title: "Film, television and video production", text: "Full production for broadcast, online and corporate use." },
      { title: "Corporate documentaries", text: "Long form stories for organisations, causes and communities." },
      { title: "Commercials and promotional production", text: "Campaign films and promotional video." },
    ],
  },
  {
    slug: "photography",
    title: "Photography",
    group: "Creative production",
    icon: "camera",
    short: "Corporate and professional photography.",
    intro: "Photography that presents your people, products and brand with confidence, for websites, publications and campaigns.",
    photo: "p10",
    offerings: [
      { title: "Corporate photography", text: "Teams, offices, products and brand imagery." },
      { title: "Professional photography", text: "Portraits and campaign photography." },
      { title: "Creative content development", text: "Original photographs and visual material for your channels." },
    ],
  },
  {
    slug: "videography",
    title: "Videography",
    group: "Creative production",
    icon: "video",
    short: "Event and commercial video.",
    intro: "Clear, well shot video for events, brands and organisations, edited and delivered ready to publish.",
    photo: "p6",
    offerings: [
      { title: "Commercial video production", text: "Promotional films from concept to final edit." },
      { title: "Event videography", text: "Highlight films and recordings of events and conferences." },
      { title: "Cinematography", text: "Cinematic camera work for films, adverts and stories." },
    ],
  },
  {
    slug: "drone-solutions",
    title: "Drone and Aerial",
    group: "Creative production",
    icon: "plane",
    short: "Aerial photography, filming and documentation.",
    intro: "Drone services in high definition for commercial and creative work. Our licensed operators deliver safe, compliant and precise results.",
    photo: "drone",
    offerings: [
      { title: "Aerial photography", text: "Properties, landscapes, developments and events." },
      { title: "Drone cinematography", text: "Cinematic aerial footage for films, adverts and stories." },
      { title: "Aerial documentation", text: "Clear overhead records of sites and progress." },
    ],
  },
  {
    slug: "event-coverage",
    title: "Event Coverage",
    group: "Creative production",
    icon: "users",
    short: "Photo and video coverage of events.",
    intro: "We cover events in photo and video so the moments that matter are recorded well and ready to share.",
    photo: "p4",
    offerings: [
      { title: "Corporate events", text: "Launches, award nights and showcases." },
      { title: "Conferences", text: "Speakers, panels, delegates and the room." },
      { title: "Special occasions", text: "Private and community events." },
    ],
  },
  {
    slug: "digital-communications",
    title: "Digital Communications",
    group: "Communications",
    icon: "megaphone",
    short: "Digital marketing and social media management.",
    intro: "We help organisations reach the right audience online with consistent, well produced digital communication.",
    photo: "p1",
    offerings: [
      { title: "Digital marketing", text: "Campaigns and content built for your channels." },
      { title: "Social media management", text: "Planning, content and posting across platforms." },
      { title: "Promotional content", text: "Campaign videos, graphics and marketing material." },
    ],
  },
  {
    slug: "branding",
    title: "Branding",
    group: "Communications",
    icon: "palette",
    short: "Brand and visual communication.",
    intro: "Consistent messaging and visuals across every platform, so your organisation is recognised and trusted.",
    photo: "p9",
    offerings: [
      { title: "Branding", text: "Brand development and visual identity support." },
      { title: "Brand communication", text: "Consistent messaging across platforms." },
      { title: "Marketing materials and design", text: "Designs and audiovisual assets that carry your brand." },
    ],
  },
  {
    slug: "media-consultancy",
    title: "Media Consultancy",
    group: "Communications",
    icon: "laptop",
    short: "Media strategy and digital media solutions.",
    intro: "We help organisations plan and run media initiatives that reach the right audience with clear objectives.",
    photo: "p14",
    offerings: [
      { title: "Media strategy", text: "Plans tied to your communication goals." },
      { title: "Digital media solutions", text: "Digital and social content for your channels." },
      { title: "Communication and business development", text: "Support for communication and growth goals." },
    ],
  },
  {
    slug: "technology-solutions",
    title: "Technology and Digital Solutions",
    group: "Technology",
    icon: "cpu",
    short: "AI, websites, software and technology consultancy.",
    intro: "Technology and digital innovation that supports your organisation, from websites and software to automation and AI solutions.",
    photo: "p8",
    offerings: [
      { title: "Website and software development", text: "Websites, applications and digital platforms." },
      { title: "AI solutions and digital innovation", text: "Practical AI and automation for your workflows." },
      { title: "Technology consultancy and integration", text: "Advice, integration and automation support." },
    ],
  },
];

export const SERVICE_GROUPS: ServiceGroup[] = ["Creative production", "Communications", "Technology"];
export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug);
