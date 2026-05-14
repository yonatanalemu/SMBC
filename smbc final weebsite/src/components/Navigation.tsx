"use client";

import { useState } from "react";
import { useAdmissions } from "@/context/AdmissionsContext";
import { siteData } from "@/constants/data";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const { openAdmissions } = useAdmissions();
  const { links, utilityLinks } = siteData.nav;

  const handleNavClick = (link: (typeof links)[number]) => {
    setIsOpen(false);
    if ("action" in link && link.action === "openAdmissions") {
      openAdmissions();
    }
  };

  return (
    <>
      {/* Hamburger */}
      <button
        onClick={() => setIsOpen(true)}
        aria-label="Open navigation"
        className="fixed top-4 right-5 sm:top-5 sm:right-6 flex flex-col gap-[6px] group cursor-pointer p-2 -mr-2"
        style={{ zIndex: 9998 }}
      >
        <span className="block w-6 sm:w-7 h-[2px] bg-white drop-shadow-md transition-all duration-300 group-hover:w-8 sm:group-hover:w-9" />
        <span className="block w-6 sm:w-7 h-[2px] bg-white drop-shadow-md transition-all duration-300" />
        <span className="block w-4 sm:w-5 h-[2px] bg-white drop-shadow-md transition-all duration-300 group-hover:w-6 sm:group-hover:w-7" />
      </button>

      {/* Full-screen overlay */}
      <div
        className={`fixed inset-0 bg-[#0a0a0a] flex flex-col justify-between transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        style={{ zIndex: 10000 }}
      >
        {/* Close button */}
        <button
          onClick={() => setIsOpen(false)}
          aria-label="Close navigation"
          className="absolute top-4 right-4 sm:top-6 sm:right-6 w-11 h-11 sm:w-12 sm:h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black active:scale-95 transition-all duration-300 cursor-pointer"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <nav className="flex flex-col justify-center flex-1 px-8 sm:px-12 md:px-24 pt-20">
          {links.map((link, i) =>
            "href" in link ? (
              <a
                key={link.label}
                href={link.href}
                onClick={() => handleNavClick(link)}
                className="font-playfair text-white font-bold py-3 sm:py-4 border-b border-white/10 hover:opacity-60 transition-opacity duration-200"
                style={{
                  fontSize: "clamp(1.75rem, 7vw, 3.75rem)",
                  transitionDelay: `${i * 30}ms`,
                }}
              >
                {link.label}
              </a>
            ) : (
              <button
                key={link.label}
                onClick={() => handleNavClick(link)}
                className="text-left font-playfair text-white font-bold py-3 sm:py-4 border-b border-white/10 hover:opacity-60 transition-opacity duration-200 cursor-pointer"
                style={{
                  fontSize: "clamp(1.75rem, 7vw, 3.75rem)",
                  transitionDelay: `${i * 30}ms`,
                }}
              >
                {link.label}
              </button>
            )
          )}
        </nav>

        <div className="px-8 sm:px-12 md:px-24 pb-8 sm:pb-10 flex flex-wrap gap-4 sm:gap-6">
          {utilityLinks.map((link) => (
            <a
              key={link}
              href={`/${link.toLowerCase().replace(/\s+/g, "-")}`}
              onClick={() => setIsOpen(false)}
              className="text-gray-500 text-xs font-inter hover:text-white transition-colors duration-200 tracking-widest uppercase"
            >
              {link}
            </a>
          ))}
        </div>
      </div>
    </>
  );
}
