import { Facebook, Instagram, Linkedin, Youtube } from "lucide-react";
import { SITE } from "@/lib/site";

const XIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L2 3h6.4l4.4 5.8Zm-1.1 16.2h1.7L7.4 4.7H5.6Z" /></svg>
);
const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.6 3a4.6 4.6 0 0 0 3.6 3.9v3.2a8 8 0 0 1-3.6-1v6.1a5.8 5.8 0 1 1-5.8-5.8c.3 0 .6 0 .9.1v3.300a2.600 2.600 0 1 0 1.700 2.400V3Z" /></svg>
);
const ICONS: Record<string, () => React.JSX.Element> = {
  facebook: () => <Facebook aria-hidden />,
  instagram: () => <Instagram aria-hidden />,
  linkedin: () => <Linkedin aria-hidden />,
  youtube: () => <Youtube aria-hidden />,
  x: XIcon,
  tiktok: TikTokIcon,
};

/** Round social media icons. Only profiles configured in the environment are shown. */
export default function SocialLinks({ className = "" }: { className?: string }) {
  if (SITE.socials.length === 0) return null;
  return (
    <ul className={`soc ${className}`} aria-label="Elite Hive on social media">
      {SITE.socials.map((s) => {
        const Icon = ICONS[s.key];
        return (
          <li key={s.key}>
            <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`Elite Hive on ${s.label}`} title={s.label}>
              {Icon ? <Icon /> : s.label}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
