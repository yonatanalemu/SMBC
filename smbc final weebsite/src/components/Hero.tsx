"use client";

import { useAdmissions } from "@/context/AdmissionsContext";
import { siteData } from "@/constants/data";

export default function Hero() {
  const { openAdmissions } = useAdmissions();
  const { title, subtext, primaryCTA } = siteData.hero;

  return (
    <section
      className="relative w-full flex items-end justify-center"
      style={{
        minHeight: "100dvh",
        paddingBottom: "clamp(64px, 10vh, 120px)",
        backgroundImage: "url(/campus.jpg)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.05) 40%, rgba(0,0,0,0.75) 100%)",
        }}
      />

      <div className="relative z-10 text-center px-5 sm:px-8 max-w-4xl mx-auto w-full flex flex-col items-center">
        <h1
          className="font-playfair text-white font-bold leading-tight mb-5 drop-shadow-lg"
          style={{
            fontSize: "clamp(2rem, 6vw, 4rem)",
            whiteSpace: "pre-line",
          }}
        >
          {title}
        </h1>

        <p
          className="font-inter text-white/90 font-light mb-8 max-w-[680px] leading-relaxed"
          style={{
            fontSize: "clamp(0.9rem, 2.5vw, 1.125rem)",
            letterSpacing: "0.04em",
          }}
        >
          {subtext}
        </p>

        <button
          onClick={openAdmissions}
          className="inline-block border-2 border-white text-white font-inter font-medium uppercase transition-all duration-300 hover:bg-white hover:text-[#1a3a6b] active:scale-95 cursor-pointer"
          style={{
            letterSpacing: "0.15em",
            fontSize: "clamp(0.7rem, 1.5vw, 0.875rem)",
            padding: "clamp(12px, 2vw, 16px) clamp(24px, 5vw, 40px)",
          }}
        >
          {primaryCTA.label}
        </button>
      </div>
    </section>
  );
}
