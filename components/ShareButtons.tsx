"use client";

import { useEffect, useState } from "react";
import { Facebook, Link2, Linkedin, Mail, Share2 } from "lucide-react";

type Props = { url: string; title: string };

const XIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L2 3h6.4l4.4 5.8Zm-1.1 16.2h1.7L7.4 4.7H5.6Z" /></svg>
);
const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.100L2 22l5-1.300A10 10 0 1 0 12 2Zm0 18.200a8.200 8.200 0 0 1-4.200-1.200l-.3-.2-3 .8.8-2.900-.2-.3A8.200 8.200 0 1 1 12 20.200Zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8s-.4-.1-.6.100-.6.800-.8 1-.3.200-.6.100a6.700 6.700 0 0 1-3.300-2.900c-.2-.4.300-.4.700-1.300a.5.500 0 0 0 0-.5l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.300 3 3 0 0 0-.9 2.200 5.200 5.200 0 0 0 1.100 2.800 11.900 11.900 0 0 0 4.600 4c1.700.7 2.400.8 3.200.7a2.700 2.700 0 0 0 1.800-1.300 2.200 2.200 0 0 0 .2-1.300c0-.1-.2-.2-.5-.3Z" /></svg>
);

/** Share an article: native share sheet on phones, plus WhatsApp, Facebook, X, LinkedIn, email and copy link. */
export default function ShareButtons({ url, title }: Props) {
  const [copied, setCopied] = useState(false);
  const [canShare, setCanShare] = useState(false);
  useEffect(() => setCanShare(typeof navigator !== "undefined" && typeof navigator.share === "function"), []);

  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.prompt("Copy this link", url);
    }
  }

  return (
    <div className="shr">
      <span className="shl">Share this story</span>
      <ul>
        {canShare && (
          <li><button type="button" aria-label="Share" onClick={() => navigator.share({ title, url }).catch(() => undefined)}><Share2 aria-hidden /><span>Share</span></button></li>
        )}
        <li><a href={`https://wa.me/?text=${t}%20${u}`} target="_blank" rel="noopener noreferrer" aria-label="Share on WhatsApp"><WhatsAppIcon /><span>WhatsApp</span></a></li>
        <li><a href={`https://www.facebook.com/sharer/sharer.php?u=${u}`} target="_blank" rel="noopener noreferrer" aria-label="Share on Facebook"><Facebook aria-hidden /><span>Facebook</span></a></li>
        <li><a href={`https://twitter.com/intent/tweet?url=${u}&text=${t}`} target="_blank" rel="noopener noreferrer" aria-label="Share on X"><XIcon /><span>X</span></a></li>
        <li><a href={`https://www.linkedin.com/sharing/share-offsite/?url=${u}`} target="_blank" rel="noopener noreferrer" aria-label="Share on LinkedIn"><Linkedin aria-hidden /><span>LinkedIn</span></a></li>
        <li><a href={`mailto:?subject=${t}&body=${t}%0A${u}`} aria-label="Share by email"><Mail aria-hidden /><span>Email</span></a></li>
        <li><button type="button" onClick={copy} aria-label="Copy link"><Link2 aria-hidden /><span>{copied ? "Link copied" : "Copy link"}</span></button></li>
      </ul>
    </div>
  );
}
