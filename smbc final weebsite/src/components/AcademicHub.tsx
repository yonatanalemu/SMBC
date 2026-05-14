"use client";

import { useState, useEffect, useRef } from "react";
import { siteData } from "@/constants/data";

type Program = (typeof siteData.programs)[number];

export default function AcademicHub() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selected, setSelected] = useState<Program | null>(null);
  const [actionVisible, setActionVisible] = useState(false);
  const rightPanelRef = useRef<HTMLDivElement>(null);
  const programRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const programs = siteData.programs;

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    programRefs.current.forEach((el, i) => {
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting && entry.intersectionRatio > 0.4) {
            setActiveIndex(i);
          }
        },
        { threshold: 0.4, rootMargin: "-20% 0px -20% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const openProgram = (program: Program) => {
    setSelected(program);
    setTimeout(() => setActionVisible(true), 50);
    document.body.style.overflow = "hidden";
  };

  const closeProgram = () => {
    setActionVisible(false);
    setTimeout(() => {
      setSelected(null);
      document.body.style.overflow = "";
    }, 400);
  };

  useEffect(() => {
    const fn = (e: KeyboardEvent) => e.key === "Escape" && closeProgram();
    if (selected) document.addEventListener("keydown", fn);
    return () => document.removeEventListener("keydown", fn);
  }, [selected]);

  const degreePrograms = programs.filter((p) => p.tier === "degree");
  const tvetPrograms = programs.filter((p) => p.tier === "tvet");
  const activeProgram = programs[activeIndex];

  return (
    <>
      <section id="academics" className="bg-white">
        {/* Section header */}
        <div className="text-center py-12 md:py-16 px-5">
          <div className="flex items-center justify-center gap-4 mb-5">
            <span className="block h-px w-12 md:w-16 bg-[#1a3a6b]" />
            <span className="font-inter text-[#1a3a6b] text-[10px] sm:text-xs uppercase tracking-widest" style={{ letterSpacing: "0.2em" }}>
              Academics
            </span>
            <span className="block h-px w-12 md:w-16 bg-[#1a3a6b]" />
          </div>
          <h2 className="font-playfair text-[#0f2548] font-bold" style={{ fontSize: "clamp(1.6rem, 5vw, 3rem)" }}>
            Programs Designed for Impact
          </h2>
        </div>

        {/* Mobile: active program strip */}
        <div
          className="md:hidden sticky top-0 z-20 px-5 py-3 border-b border-gray-100"
          style={{ background: activeProgram?.color ?? "#1a3a6b" }}
        >
          <span className="font-inter text-white/60 text-[10px] uppercase tracking-widest block" style={{ letterSpacing: "0.18em" }}>
            {activeProgram?.tier === "degree" ? "Degree" : "TVET"} · {activeProgram?.award}
          </span>
          <span className="font-playfair text-white text-base font-bold leading-snug">{activeProgram?.title}</span>
        </div>

        {/* 50/50 split */}
        <div className="flex relative" style={{ minHeight: "clamp(1200px, 200vh, 2400px)" }}>
          {/* LEFT — sticky image (desktop only) */}
          <div
            className="hidden md:block sticky top-0 w-1/2 overflow-hidden"
            style={{ height: "100vh" }}
          >
            <div
              className="absolute inset-0 transition-all duration-700"
              style={{
                backgroundImage: "url(/campus.jpg)",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />
            <div
              className="absolute inset-0 transition-all duration-700"
              style={{
                background: `linear-gradient(135deg, ${activeProgram?.color ?? "#1a3a6b"}cc 0%, rgba(0,0,0,0.55) 100%)`,
              }}
            />
            <div className="absolute bottom-14 left-10 right-10 lg:bottom-16 lg:left-12 lg:right-12">
              <span className="font-inter text-white/50 text-xs uppercase tracking-widest block mb-3" style={{ letterSpacing: "0.2em" }}>
                {activeProgram?.tier === "degree" ? "Degree Program" : "TVET Program"}
              </span>
              <h3 className="font-playfair text-white text-3xl lg:text-4xl font-bold leading-tight">
                {activeProgram?.title}
              </h3>
              <div className="flex items-center gap-4 mt-4">
                <span className="font-inter text-white/70 text-sm">{activeProgram?.award}</span>
                <span className="block w-1 h-1 rounded-full bg-white/40" />
                <span className="font-inter text-white/70 text-sm">{activeProgram?.duration}</span>
              </div>
            </div>
          </div>

          {/* RIGHT — scrolling list */}
          <div ref={rightPanelRef} className="w-full md:w-1/2 px-5 sm:px-8 md:px-10 lg:px-12 pb-16 md:pb-24">
            <div className="pt-8 md:pt-12 pb-5">
              <span className="font-inter text-[#1a3a6b] text-[10px] sm:text-xs uppercase tracking-widest" style={{ letterSpacing: "0.2em" }}>
                Tier I — Degree Programs
              </span>
            </div>
            {degreePrograms.map((program, i) => {
              const globalIdx = programs.indexOf(program);
              const isActive = activeIndex === globalIdx;
              return (
                <button
                  key={program.id}
                  ref={(el) => { programRefs.current[globalIdx] = el; }}
                  onClick={() => openProgram(program)}
                  className="w-full text-left border-b border-gray-100 py-8 md:py-10 group cursor-pointer transition-all duration-300 hover:pl-1 sm:hover:pl-2"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <span className="font-inter text-gray-300 text-[10px] uppercase tracking-widest block mb-2" style={{ letterSpacing: "0.14em" }}>
                        {String(i + 1).padStart(2, "0")} · {program.award} · {program.duration}
                      </span>
                      <h3
                        className="font-playfair font-bold leading-tight transition-colors duration-300 truncate-none"
                        style={{
                          fontSize: "clamp(1.25rem, 3.5vw, 1.875rem)",
                          color: isActive ? "#1a3a6b" : "#0f2548",
                        }}
                      >
                        {program.title}
                      </h3>
                      <p className="font-inter text-gray-400 text-sm mt-2">{program.stream}</p>
                    </div>
                    <span className="font-inter text-[#1a3a6b] text-sm mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200 shrink-0 hidden sm:block">
                      Explore →
                    </span>
                    <span className="font-inter text-[#1a3a6b] text-xs mt-3 shrink-0 sm:hidden opacity-60">›</span>
                  </div>
                  {isActive && <div className="mt-3 h-0.5 w-10 bg-[#1a3a6b]" />}
                </button>
              );
            })}

            <div className="pt-12 md:pt-16 pb-5">
              <span className="font-inter text-[#2a52a0] text-[10px] sm:text-xs uppercase tracking-widest" style={{ letterSpacing: "0.2em" }}>
                Tier II — TVET Programs
              </span>
            </div>
            {tvetPrograms.map((program, i) => {
              const globalIdx = programs.indexOf(program);
              const isActive = activeIndex === globalIdx;
              return (
                <button
                  key={program.id}
                  ref={(el) => { programRefs.current[globalIdx] = el; }}
                  onClick={() => openProgram(program)}
                  className="w-full text-left border-b border-gray-100 py-8 md:py-10 group cursor-pointer transition-all duration-300 hover:pl-1 sm:hover:pl-2"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <span className="font-inter text-gray-300 text-[10px] uppercase tracking-widest block mb-2" style={{ letterSpacing: "0.14em" }}>
                        {String(i + 1).padStart(2, "0")} · {program.award} · {program.duration}
                      </span>
                      <h3
                        className="font-playfair font-bold leading-tight transition-colors duration-300"
                        style={{
                          fontSize: "clamp(1.25rem, 3.5vw, 1.875rem)",
                          color: isActive ? "#2a52a0" : "#0f2548",
                        }}
                      >
                        {program.title}
                      </h3>
                      <p className="font-inter text-gray-400 text-sm mt-2">{program.stream}</p>
                    </div>
                    <span className="font-inter text-[#1a3a6b] text-sm mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200 shrink-0 hidden sm:block">
                      Explore →
                    </span>
                    <span className="font-inter text-[#1a3a6b] text-xs mt-3 shrink-0 sm:hidden opacity-60">›</span>
                  </div>
                  {isActive && <div className="mt-3 h-0.5 w-10 bg-[#2a52a0]" />}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Program Detail — Full Screen */}
      {selected && (
        <div
          className={`fixed inset-0 z-[50000] flex items-start md:items-center justify-center overflow-y-auto transition-all duration-400 ${actionVisible ? "opacity-100" : "opacity-0"}`}
        >
          {/* Blurred bg */}
          <div
            className="fixed inset-0"
            style={{
              backgroundImage: "url(/campus.jpg)",
              backgroundSize: "cover",
              backgroundPosition: "center",
              filter: "blur(20px) brightness(0.35)",
              transform: "scale(1.08)",
            }}
          />
          <div className="fixed inset-0" style={{ background: `${selected.color}e0` }} />

          {/* Close X button */}
          <button
            onClick={closeProgram}
            className="fixed top-4 right-4 md:top-6 md:right-6 w-11 h-11 md:w-12 md:h-12 rounded-full bg-white/10 border border-white/30 flex items-center justify-center text-white hover:bg-white hover:text-[#0f2548] active:scale-95 transition-all duration-300 cursor-pointer"
            style={{ zIndex: 50002 }}
            aria-label="Close"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>

          {/* Content card */}
          <div
            className={`relative z-10 w-full max-w-3xl mx-4 md:mx-auto my-16 md:my-8 transition-all duration-400 ${actionVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}
          >
            <div className="bg-white/96 p-6 sm:p-8 md:p-12">
              <div className="mb-6 md:mb-8">
                <span
                  className="font-inter text-[#1a3a6b] text-[10px] uppercase tracking-widest block mb-3"
                  style={{ letterSpacing: "0.2em" }}
                >
                  {selected.tier === "degree" ? "Degree Program" : "TVET Program"} · {selected.award} · {selected.duration}
                </span>
                <h2
                  className="font-playfair text-[#0f2548] font-bold"
                  style={{ fontSize: "clamp(1.6rem, 5vw, 3rem)" }}
                >
                  {selected.title}
                </h2>
              </div>

              <div className="mb-6 md:mb-8">
                <h4 className="font-inter text-[#1a3a6b] text-[10px] uppercase tracking-widest mb-3" style={{ letterSpacing: "0.16em" }}>
                  How the College Sees This Work
                </h4>
                <p className="font-inter text-gray-600 text-sm md:text-base leading-relaxed whitespace-pre-line">
                  {selected.vision}
                </p>
              </div>

              <div className="mb-6 md:mb-8">
                <h4 className="font-inter text-[#1a3a6b] text-[10px] uppercase tracking-widest mb-3" style={{ letterSpacing: "0.16em" }}>
                  The Action: Learning by Doing
                </h4>
                <p className="font-inter text-gray-600 text-sm md:text-base leading-relaxed">
                  {selected.action}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-5 border-t border-gray-100">
                <div>
                  <p className="font-inter text-gray-400 text-[10px] uppercase tracking-widest mb-2" style={{ letterSpacing: "0.14em" }}>Duration</p>
                  <p className="font-playfair text-[#0f2548] font-bold text-sm">
                    {selected.duration} of {selected.tier === "degree" ? "Full Time Study" : "Vocational Training"}
                  </p>
                </div>
                <div>
                  <p className="font-inter text-gray-400 text-[10px] uppercase tracking-widest mb-2" style={{ letterSpacing: "0.14em" }}>What You Will Learn</p>
                  <p className="font-inter text-gray-600 text-sm leading-relaxed">{selected.learn}</p>
                </div>
                <div>
                  <p className="font-inter text-gray-400 text-[10px] uppercase tracking-widest mb-2" style={{ letterSpacing: "0.14em" }}>Future Jobs</p>
                  <p className="font-inter text-gray-600 text-sm leading-relaxed">{selected.jobs}</p>
                </div>
              </div>
            </div>

            {/* Close button below card */}
            <button
              onClick={closeProgram}
              className="w-full mt-3 bg-white/10 border border-white/30 text-white font-inter font-medium py-4 text-[10px] uppercase tracking-widest hover:bg-white hover:text-[#1a3a6b] active:scale-[0.99] transition-all duration-300 cursor-pointer flex items-center justify-center gap-3"
              style={{ letterSpacing: "0.16em" }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
              </svg>
              Close Program
            </button>
          </div>
        </div>
      )}
    </>
  );
}
