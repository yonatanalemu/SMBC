import type { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { siteData } from "@/constants/data";

export const metadata: Metadata = {
  title: "About Us | SMBC — Sitti Medical and Business College",
  description:
    "Founded in 2017 G.C., SMBC was established to transform how professionals are trained in Ethiopia.",
};

export default function AboutPage() {
  const { headline, subline, story, quote, quoteAuthor, foundedYear, foundedNote, departments } =
    siteData.about;

  return (
    <main className="bg-white">
      <Navigation />

      {/* Hero */}
      <section
        className="relative flex items-end justify-start pb-10 sm:pb-14 md:pb-16 px-5 sm:px-10 md:px-24"
        style={{
          minHeight: "clamp(280px, 50vh, 520px)",
          backgroundImage: "url(/campus.jpg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.2) 0%, rgba(15,37,72,0.88) 100%)",
          }}
        />
        <div className="relative z-10 pt-20">
          <span
            className="font-inter text-white/50 text-[10px] sm:text-xs uppercase tracking-widest block mb-3"
            style={{ letterSpacing: "0.2em" }}
          >
            {subline}
          </span>
          <h1
            className="font-playfair text-white font-bold"
            style={{ fontSize: "clamp(2rem, 6vw, 3.75rem)" }}
          >
            {headline}
          </h1>
        </div>
      </section>

      {/* Story + Founded */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 md:px-12 py-14 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-start">
          {/* Story */}
          <div>
            <div className="flex items-center gap-4 mb-7">
              <span className="block h-px w-12 bg-[#1a3a6b]" />
              <span
                className="font-inter text-[#1a3a6b] text-[10px] uppercase tracking-widest"
                style={{ letterSpacing: "0.2em" }}
              >
                The SMBC Story
              </span>
            </div>
            <p className="font-inter text-gray-600 text-sm sm:text-base leading-relaxed mb-8 md:mb-10">
              {story}
            </p>
            <blockquote className="border-l-4 border-[#D4AF37] pl-5 sm:pl-6">
              <p className="font-playfair text-[#0f2548] text-lg sm:text-xl italic leading-relaxed mb-3">
                &ldquo;{quote}&rdquo;
              </p>
              <cite className="font-inter text-[#1a3a6b] text-[10px] uppercase tracking-widest not-italic">
                — {quoteAuthor}
              </cite>
            </blockquote>
          </div>

          {/* Founded panel */}
          <div className="bg-[#0f2548] p-8 sm:p-10 text-white">
            <span
              className="font-inter text-white/40 text-[10px] uppercase tracking-widest block mb-5"
              style={{ letterSpacing: "0.2em" }}
            >
              Founded
            </span>
            <p className="font-playfair text-white font-bold mb-4" style={{ fontSize: "clamp(3rem, 10vw, 5rem)" }}>
              {foundedYear}
            </p>
            <p className="font-inter text-white/60 text-sm leading-relaxed">
              {foundedNote}
            </p>
          </div>
        </div>
      </section>

      {/* Departments */}
      <section className="bg-gray-50 py-14 md:py-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 md:px-12">
          <div className="text-center mb-10 md:mb-16">
            <div className="flex items-center justify-center gap-4 mb-5">
              <span className="block h-px w-10 md:w-16 bg-[#1a3a6b]" />
              <span
                className="font-inter text-[#1a3a6b] text-[10px] sm:text-xs uppercase tracking-widest"
                style={{ letterSpacing: "0.2em" }}
              >
                Departments of Excellence
              </span>
              <span className="block h-px w-10 md:w-16 bg-[#1a3a6b]" />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-8">
            {departments.map((dept) => (
              <div
                key={dept.title}
                className="group bg-white border border-gray-100 p-7 sm:p-10 hover:border-[#1a3a6b] hover:shadow-lg transition-all duration-300 relative overflow-hidden"
              >
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#D4AF37] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                <h3 className="font-playfair text-[#0f2548] text-xl sm:text-2xl font-bold mb-3">
                  {dept.title}
                </h3>
                <p className="font-inter text-gray-500 text-sm leading-relaxed">
                  {dept.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
