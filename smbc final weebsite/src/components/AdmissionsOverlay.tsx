"use client";

import { useState, useEffect, useRef } from "react";
import { useAdmissions } from "@/context/AdmissionsContext";
import { siteData } from "@/constants/data";
import { saveProspectiveLead } from "@/lib/supabase";

type CardAState = "default" | "input" | "success";

export default function AdmissionsOverlay() {
  const { isOpen, closeAdmissions } = useAdmissions();
  const [cardAState, setCardAState] = useState<CardAState>("default");
  const [contact, setContact] = useState("");
  const [loading, setLoading] = useState(false);
  const [visible, setVisible] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const { overlay } = siteData.admissions;

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      requestAnimationFrame(() => setVisible(true));
    } else {
      setVisible(false);
      const t = setTimeout(() => {
        document.body.style.overflow = "";
        setCardAState("default");
        setContact("");
      }, 450);
      return () => clearTimeout(t);
    }
  }, [isOpen]);

  useEffect(() => {
    if (cardAState === "input") setTimeout(() => inputRef.current?.focus(), 60);
  }, [cardAState]);

  useEffect(() => {
    const fn = (e: KeyboardEvent) => e.key === "Escape" && closeAdmissions();
    if (isOpen) document.addEventListener("keydown", fn);
    return () => document.removeEventListener("keydown", fn);
  }, [isOpen, closeAdmissions]);

  const handleDownload = () => {
    const a = document.createElement("a");
    a.href = overlay.cardB.pdfPath;
    a.download = overlay.cardB.fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contact.trim()) return;
    setLoading(true);
    await saveProspectiveLead(contact.trim());
    setLoading(false);
    setCardAState("success");
  };

  if (!isOpen && !visible) return null;

  return (
    <div
      className="fixed inset-0 flex items-start md:items-center justify-center overflow-y-auto"
      style={{ zIndex: 99999 }}
    >
      {/* BACKDROP */}
      <div
        className="fixed inset-0 transition-opacity duration-500"
        style={{ opacity: visible ? 1 : 0 }}
        onClick={closeAdmissions}
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "url(/campus.jpg)",
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "blur(28px) brightness(0.3)",
            transform: "scale(1.1)",
          }}
        />
        <div className="absolute inset-0" style={{ background: "rgba(9,20,46,0.78)" }} />
      </div>

      {/* CLOSE BUTTON — large tap target, always visible */}
      <button
        onClick={closeAdmissions}
        className="fixed top-4 right-4 md:top-6 md:right-6 w-11 h-11 md:w-12 md:h-12 rounded-full border border-white/30 bg-black/20 flex items-center justify-center text-white hover:bg-white hover:text-[#0f2548] active:scale-95 transition-all duration-300 cursor-pointer"
        style={{ zIndex: 100001 }}
        aria-label="Close admissions overlay"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>

      {/* CONTENT WRAPPER */}
      <div
        className="relative w-full max-w-5xl mx-auto px-4 sm:px-6 md:px-8 py-16 md:py-10 transition-all duration-500"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0) scale(1)" : "translateY(20px) scale(0.98)",
          zIndex: 100000,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="text-center mb-8 md:mb-10 px-2">
          <p
            className="font-inter text-[#D4AF37] text-[10px] sm:text-xs uppercase tracking-widest mb-3 md:mb-4"
            style={{ letterSpacing: "0.22em" }}
          >
            {overlay.status}
          </p>
          <h2
            className="font-playfair text-white font-bold leading-tight"
            style={{
              fontSize: "clamp(1.75rem, 6vw, 3.5rem)",
              whiteSpace: "pre-line",
            }}
          >
            {overlay.heading}
          </h2>
        </div>

        {/* Cards — stacked on mobile, side-by-side on md+ */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-5">

          {/* ── CARD A: Priority Waitlist ── */}
          <div className="bg-white relative overflow-hidden">
            <div className="h-1 w-full bg-gradient-to-r from-[#D4AF37] via-[#f5d980] to-[#D4AF37]" />

            <div className="relative overflow-hidden" style={{ minHeight: 320 }}>
              {/* Default view */}
              <div
                className="absolute inset-0 p-6 sm:p-8 flex flex-col transition-all duration-400"
                style={{
                  transform: cardAState === "default" ? "translateX(0)" : "translateX(-100%)",
                  opacity: cardAState === "default" ? 1 : 0,
                  pointerEvents: cardAState === "default" ? "auto" : "none",
                }}
              >
                <span className="font-inter text-[#D4AF37] text-[10px] uppercase tracking-widest mb-3" style={{ letterSpacing: "0.2em" }}>
                  {overlay.cardA.label}
                </span>
                <h3
                  className="font-playfair text-[#0f2548] font-bold mb-3 leading-snug flex-1"
                  style={{ fontSize: "clamp(1.2rem, 3vw, 1.6rem)", whiteSpace: "pre-line" }}
                >
                  {overlay.cardA.headline}
                </h3>
                <p className="font-inter text-gray-500 text-sm leading-relaxed mb-6">
                  {overlay.cardA.body}
                </p>
                <button
                  onClick={() => setCardAState("input")}
                  className="w-full bg-[#1a3a6b] text-white font-inter font-semibold py-4 text-[10px] sm:text-xs uppercase tracking-widest hover:bg-[#0f2548] active:scale-[0.98] transition-all duration-300 cursor-pointer"
                  style={{ letterSpacing: "0.18em" }}
                >
                  {overlay.cardA.cta}
                </button>
              </div>

              {/* Input view */}
              <form
                onSubmit={handleSubmit}
                className="absolute inset-0 p-6 sm:p-8 flex flex-col transition-all duration-400"
                style={{
                  transform: cardAState === "input" ? "translateX(0)" : "translateX(100%)",
                  opacity: cardAState === "input" ? 1 : 0,
                  pointerEvents: cardAState === "input" ? "auto" : "none",
                }}
              >
                <button
                  type="button"
                  onClick={() => setCardAState("default")}
                  className="text-gray-400 text-xs hover:text-gray-600 transition-colors mb-6 text-left flex items-center gap-2 cursor-pointer w-fit"
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polyline points="15 18 9 12 15 6" /></svg>
                  Back
                </button>
                <span className="font-inter text-[#D4AF37] text-[10px] uppercase tracking-widest mb-3" style={{ letterSpacing: "0.2em" }}>
                  Reserve Your Place
                </span>
                <p className="font-playfair text-[#0f2548] text-lg font-bold mb-6 flex-1 flex items-start pt-2">
                  Your email or phone
                </p>
                <div
                  className="border-b-2 transition-colors duration-300 mb-6"
                  style={{ borderColor: contact ? "#D4AF37" : "#e5e7eb" }}
                >
                  <input
                    ref={inputRef}
                    type="text"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="email@example.com or 09XX XXX XXX"
                    className="w-full pb-3 font-inter text-gray-800 text-sm sm:text-base bg-transparent outline-none placeholder-gray-300"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading || !contact.trim()}
                  className="w-full py-4 font-inter font-semibold text-[10px] sm:text-xs uppercase tracking-widest transition-all duration-300 active:scale-[0.98] cursor-pointer"
                  style={{
                    letterSpacing: "0.18em",
                    backgroundColor: contact.trim() ? "#1a3a6b" : "#f3f4f6",
                    color: contact.trim() ? "#fff" : "#9ca3af",
                  }}
                >
                  {loading ? "Confirming..." : "Confirm My Place"}
                </button>
              </form>

              {/* Success */}
              <div
                className="absolute inset-0 p-6 sm:p-8 flex flex-col items-center justify-center text-center transition-all duration-400"
                style={{
                  opacity: cardAState === "success" ? 1 : 0,
                  transform: cardAState === "success" ? "scale(1)" : "scale(0.95)",
                  pointerEvents: cardAState === "success" ? "auto" : "none",
                }}
              >
                <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-[#1a3a6b] flex items-center justify-center mb-5 shadow-lg">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <h3 className="font-playfair text-[#0f2548] text-xl md:text-2xl font-bold mb-3">
                  {overlay.cardA.successTitle}
                </h3>
                <p className="font-inter text-gray-500 text-sm leading-relaxed">
                  {overlay.cardA.successBody}
                </p>
              </div>
            </div>
          </div>

          {/* ── CARD B: Download Guide ── */}
          <div
            className="relative overflow-hidden border border-white/20 cursor-pointer group"
            style={{
              background: "rgba(255,255,255,0.06)",
              backdropFilter: "blur(12px)",
              minHeight: 320,
            }}
            onClick={handleDownload}
          >
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: "linear-gradient(135deg, rgba(212,175,55,0.08) 0%, transparent 60%)" }} />
            <div className="h-1 w-full bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-400 origin-left" />

            <div className="p-6 sm:p-8 flex flex-col h-full">
              <span className="font-inter text-[#D4AF37] text-[10px] uppercase tracking-widest mb-4" style={{ letterSpacing: "0.2em" }}>
                {overlay.cardB.label}
              </span>
              <div className="mb-5">
                <div className="w-12 h-12 md:w-14 md:h-14 border border-white/20 flex items-center justify-center">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <line x1="16" y1="13" x2="8" y2="13" />
                    <line x1="16" y1="17" x2="8" y2="17" />
                  </svg>
                </div>
              </div>
              <h3
                className="font-playfair text-white font-bold mb-3 leading-snug flex-1"
                style={{ fontSize: "clamp(1.2rem, 3vw, 1.6rem)", whiteSpace: "pre-line" }}
              >
                {overlay.cardB.headline}
              </h3>
              <p className="font-inter text-white/60 text-sm leading-relaxed mb-6">
                {overlay.cardB.body}
              </p>
              <button
                className="w-full border-2 border-white/40 text-white font-inter font-semibold py-4 text-[10px] sm:text-xs uppercase tracking-widest group-hover:bg-white group-hover:text-[#1a3a6b] group-hover:border-white active:scale-[0.98] transition-all duration-300 cursor-pointer flex items-center justify-center gap-3"
                style={{ letterSpacing: "0.18em" }}
                onClick={(e) => { e.stopPropagation(); handleDownload(); }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                {overlay.cardB.cta}
              </button>
            </div>
          </div>
        </div>

        {/* Timeline — scrollable row on mobile */}
        <div className="mt-6 md:mt-8 overflow-x-auto pb-1">
          <div className="flex items-center justify-start md:justify-center gap-0 min-w-max mx-auto px-2 md:px-0">
            {siteData.admissions.timeline.map((item, i) => (
              <div key={item.label} className="flex items-center">
                <div className="text-center px-5 md:px-6">
                  <p className="font-playfair text-white font-bold text-sm">{item.date}</p>
                  <p className="font-inter text-white/40 text-[10px] uppercase tracking-widest mt-1">{item.label}</p>
                </div>
                {i < siteData.admissions.timeline.length - 1 && (
                  <div className="w-px h-7 bg-white/20 shrink-0" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
