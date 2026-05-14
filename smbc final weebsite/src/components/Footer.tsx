"use client";

import Image from "next/image";
import { siteData } from "@/constants/data";
import { useAdmissions } from "@/context/AdmissionsContext";

function TikTokIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.75a4.85 4.85 0 0 1-1.01-.06z" />
    </svg>
  );
}
function FacebookIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}
function TelegramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M21.93 3.24L2.46 10.89c-1.32.53-1.31 1.26-.24 1.59l4.87 1.52 1.89 5.73c.23.64.11.89.78.89.52 0 .75-.24 1.04-.52l2.49-2.42 5.17 3.81c.95.53 1.64.26 1.88-.88l3.41-16.07c.35-1.41-.54-2.05-1.82-1.3z" />
    </svg>
  );
}

const socialIconMap: Record<string, React.ReactNode> = {
  TikTok: <TikTokIcon />,
  Facebook: <FacebookIcon />,
  Telegram: <TelegramIcon />,
};

export default function Footer() {
  const { openAdmissions } = useAdmissions();
  const { tagline, contact, navLinks, socials } = siteData.footer;

  return (
    <footer className="relative bg-[#0a1d3a] text-white overflow-hidden">
      {/* ── ANIMATED WAVE ── */}
      <div className="relative w-full overflow-hidden" style={{ height: 72, marginTop: -1 }}>
        <svg
          viewBox="0 0 1440 72"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 w-full h-full"
        >
          <path fill="#0a1d3a">
            <animate
              attributeName="d"
              dur="9s"
              repeatCount="indefinite"
              values="
                M0,36 C180,64 360,8 540,36 C720,64 900,8 1080,36 C1260,64 1380,18 1440,28 L1440,72 L0,72 Z;
                M0,18 C180,46 360,54 540,18 C720,-8 900,62 1080,28 C1260,-2 1380,54 1440,44 L1440,72 L0,72 Z;
                M0,36 C180,64 360,8 540,36 C720,64 900,8 1080,36 C1260,64 1380,18 1440,28 L1440,72 L0,72 Z
              "
            />
          </path>
          <path fill="#0d2550" opacity="0.55">
            <animate
              attributeName="d"
              dur="12s"
              repeatCount="indefinite"
              values="
                M0,50 C240,18 480,64 720,40 C960,18 1200,58 1440,36 L1440,72 L0,72 Z;
                M0,32 C240,58 480,12 720,50 C960,72 1200,16 1440,54 L1440,72 L0,72 Z;
                M0,50 C240,18 480,64 720,40 C960,18 1200,58 1440,36 L1440,72 L0,72 Z
              "
            />
          </path>
          <path fill="#0f2548" opacity="0.38">
            <animate
              attributeName="d"
              dur="15s"
              repeatCount="indefinite"
              values="
                M0,58 C360,26 720,64 1080,44 C1260,36 1380,54 1440,50 L1440,72 L0,72 Z;
                M0,40 C360,72 720,26 1080,58 C1260,72 1380,26 1440,40 L1440,72 L0,72 Z;
                M0,58 C360,26 720,64 1080,44 C1260,36 1380,54 1440,50 L1440,72 L0,72 Z
              "
            />
          </path>
        </svg>
      </div>

      {/* ── FOOTER CONTENT ── */}
      <div className="max-w-6xl mx-auto px-5 sm:px-6 pt-6 pb-10 md:pb-14">
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-8 md:gap-10 mb-10 md:mb-12">

          {/* Logo + tagline + icons — spans full row on mobile */}
          <div className="col-span-2 sm:col-span-2 md:col-span-1">
            <Image
              src="/logo.png"
              alt="SMBC"
              width={110}
              height={55}
              className="object-contain mb-4"
              style={{ maxHeight: "55px", width: "auto" }}
            />
            <p className="font-inter text-white/45 text-sm leading-relaxed mb-5 max-w-xs">
              {tagline}
            </p>
            <div className="flex gap-2">
              {socials.map((s) => (
                <a
                  key={s.platform}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.platform}
                  className="w-9 h-9 border border-white/20 flex items-center justify-center transition-all duration-300 hover:border-[#D4AF37] hover:text-[#D4AF37] active:scale-95"
                  style={{ color: "rgba(255,255,255,0.45)" }}
                >
                  {socialIconMap[s.platform]}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-inter text-white/25 text-[10px] uppercase tracking-widest mb-4" style={{ letterSpacing: "0.2em" }}>
              Navigation
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.label}>
                  {"href" in link ? (
                    <a href={link.href} className="font-inter text-white/55 text-sm hover:text-white transition-colors duration-200">
                      {link.label}
                    </a>
                  ) : (
                    <button
                      onClick={openAdmissions}
                      className="font-inter text-white/55 text-sm hover:text-white transition-colors duration-200 cursor-pointer text-left"
                    >
                      {link.label}
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-inter text-white/25 text-[10px] uppercase tracking-widest mb-4" style={{ letterSpacing: "0.2em" }}>
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="2" strokeLinecap="round" className="mt-0.5 shrink-0">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
                </svg>
                <span className="font-inter text-white/55 text-sm">{contact.location}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="2" strokeLinecap="round" className="mt-0.5 shrink-0">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" />
                </svg>
                <a href={`mailto:${contact.email}`} className="font-inter text-white/55 text-sm hover:text-white transition-colors break-all">{contact.email}</a>
              </li>
              <li className="flex items-start gap-2.5">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="2" strokeLinecap="round" className="mt-0.5 shrink-0">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.5 19.79 19.79 0 0 1 1.57 4.9 2 2 0 0 1 3.54 2.69h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l.77-.77a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21.73 17z" />
                </svg>
                <a href={`tel:${contact.phone}`} className="font-inter text-white/55 text-sm hover:text-white transition-colors">{contact.phone}</a>
              </li>
            </ul>
          </div>

          {/* Follow us */}
          <div>
            <h4 className="font-inter text-white/25 text-[10px] uppercase tracking-widest mb-4" style={{ letterSpacing: "0.2em" }}>
              Follow Us
            </h4>
            <ul className="space-y-3">
              {socials.map((s) => (
                <li key={s.platform}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 group"
                  >
                    <span className="w-7 h-7 border border-white/15 flex items-center justify-center text-white/35 group-hover:text-[#D4AF37] group-hover:border-[#D4AF37] transition-all duration-300 shrink-0">
                      {socialIconMap[s.platform]}
                    </span>
                    <span className="font-inter text-white/45 text-sm group-hover:text-white transition-colors duration-200">
                      {s.label}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <p className="font-inter text-white/20 text-xs">
            &copy; {new Date().getFullYear()} Sitti Medical and Business College. All rights reserved.
          </p>
          <p className="font-inter text-white/20 text-xs">
            Dire Dawa, Ethiopia · Est. 2017 G.C.
          </p>
        </div>
      </div>
    </footer>
  );
}
