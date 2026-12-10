"use client";

import { ArrowUp, ArrowUpRight, Github, Instagram, Linkedin, Mail, MessageCircle } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const contacts = [
  { label: "Email", href: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.email)}`, icon: Mail },
  { label: "GitHub", href: PROFILE.socials.github, icon: Github },
  { label: "LinkedIn", href: PROFILE.socials.linkedin, icon: Linkedin },
  { label: "Instagram", href: PROFILE.socials.instagram, icon: Instagram },
  { label: "WhatsApp", href: PROFILE.whatsapp, icon: MessageCircle },
];

export default function ContactFooter() {
  return (
    <footer id="contact" className="contact-footer relative z-10 border-t px-6 pb-32 pt-10 sm:px-10">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/50 to-transparent" />
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
          <a href="#home" className="brand inline-flex w-fit items-center gap-3 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400">
            <span className="monogram grid size-11 place-items-center overflow-hidden rounded-2xl border"><img src="/icon.png" alt="" width="44" height="44" className="h-full w-full object-contain p-0.5" /></span>
            <span className="text-sm font-semibold">{PROFILE.name}<span className="muted mt-1.5 block text-[11px] font-normal leading-relaxed">Kecerdasan itu baik, kesabaran itu lebih baik</span></span>
          </a>
          <nav aria-label="Contact and social links" className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
            {contacts.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link group inline-flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-xs font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400"
              >
                <span className="inline-flex items-center gap-2"><Icon size={16} strokeWidth={1.6} aria-hidden="true" />{label}</span>
                <ArrowUpRight size={13} aria-hidden="true" className="muted" />
              </a>
            ))}
          </nav>
        </div>
        <div className="bottom muted mt-8 flex flex-wrap items-center justify-between gap-4 border-t pt-5 text-xs">
          <p>© {new Date().getFullYear()} {PROFILE.name}.</p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" })}
            className="inline-flex items-center gap-2 rounded font-mono text-[11px] transition-colors hover:text-blue-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400"
          >
            Back to top <ArrowUp size={13} aria-hidden="true" />
          </button>
        </div>
      </div>
      <style jsx>{`
        .contact-footer {
          --border: rgba(148, 163, 184, 0.17);
          --muted: #9baec6;
          --surface: rgba(15, 27, 46, 0.7);
          color: #edf4ff;
          border-color: var(--border);
          background: rgba(7, 14, 25, 0.9);
        }
        .monogram { color: #60a5fa; border-color: rgba(96, 165, 250, 0.3); background: rgba(59, 130, 246, 0.1); }
        .muted { color: var(--muted); }
        .contact-link { background: var(--surface); border-color: var(--border); }
        .contact-link:hover { color: #60a5fa; border-color: #3b82f6; background: rgba(59, 130, 246, 0.1); }
        .bottom { border-color: var(--border); }
        :global([data-theme="light"]) .contact-footer {
          --border: rgba(37, 99, 235, 0.18);
          --muted: #475569;
          --surface: rgba(255, 255, 255, 0.6);
          color: #0f172a;
          background: rgba(219, 234, 254, 0.94);
        }
        :global([data-theme="light"]) .monogram,
        :global([data-theme="light"]) .contact-link:hover { color: #2563eb; }
      `}</style>
    </footer>
  );
}
