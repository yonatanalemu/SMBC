import { siteData } from "@/constants/data";

const icons = {
  shield: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  ),
  laptop: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
      <line x1="2" y1="20" x2="22" y2="20" />
    </svg>
  ),
  lightbulb: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="9" y1="18" x2="15" y2="18" />
      <line x1="10" y1="22" x2="14" y2="22" />
      <path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14" />
    </svg>
  ),
  graph: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="20" x2="18" y2="10" />
      <line x1="12" y1="20" x2="12" y2="4" />
      <line x1="6" y1="20" x2="6" y2="14" />
      <line x1="2" y1="20" x2="22" y2="20" />
    </svg>
  ),
};

export default function PurposeValues() {
  const { sectionLabel, heading, cards } = siteData.purposeValues;

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        {/* Header */}
        <div className="text-center mb-10 md:mb-16">
          <div className="flex items-center justify-center gap-4 mb-5">
            <span className="block h-px w-10 md:w-16 bg-[#1a3a6b]" />
            <span className="font-inter text-[#1a3a6b] text-[10px] sm:text-xs uppercase tracking-widest" style={{ letterSpacing: "0.2em" }}>
              {sectionLabel}
            </span>
            <span className="block h-px w-10 md:w-16 bg-[#1a3a6b]" />
          </div>
          <h2 className="font-playfair text-[#0f2548] font-bold" style={{ fontSize: "clamp(1.6rem, 5vw, 3rem)" }}>
            {heading}
          </h2>
        </div>

        {/* 4-card grid: 1 col mobile, 2 col tablet, 4 col desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {cards.map((card) => (
            <div
              key={card.id}
              className="group relative bg-white border border-gray-100 p-6 sm:p-8 hover:shadow-xl transition-all duration-300 overflow-hidden"
            >
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#D4AF37] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              <div className="text-[#1a3a6b] mb-5 transition-transform duration-300 group-hover:scale-105">
                {icons[card.icon as keyof typeof icons]}
              </div>
              <h3 className="font-playfair text-[#1a3a6b] text-lg md:text-xl font-bold mb-3">
                {card.title}
              </h3>
              <p className="font-inter text-gray-500 text-sm leading-relaxed">
                {card.body}
              </p>
              <div className="mt-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#1a3a6b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
