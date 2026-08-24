const items = [
  "Designed in silence",
  "Made for movement",
  "Modern essentials",
];

export default function Marquee() {
  const marqueeItems = [...items, ...items, ...items, ...items];

  return (
    <section
      aria-label="Velora highlights"
      className="relative z-10 overflow-hidden border-y border-white/10 bg-[#171717] py-5 text-white"
    >
      <div className="flex w-max animate-marquee items-center whitespace-nowrap">
        {marqueeItems.map((item, index) => (
          <div key={`${item}-${index}`} className="flex items-center">
            <span className="px-6 text-[10px] font-light uppercase tracking-[0.35em] text-white/70 md:px-10 md:text-xs">
              {item}
            </span>
            <span className="text-[10px] text-white/30">✦</span>
          </div>
        ))}
      </div>
    </section>
  );
}