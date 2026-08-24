import { ArrowRight } from "lucide-react";

export default function BrandStory() {
  return (
    <section id="story" className="bg-[#f5f3ef] px-4 py-16 sm:px-8 md:py-24 lg:px-14 lg:py-28">
      <div className="mx-auto grid max-w-[1400px] items-center gap-10 md:grid-cols-2 md:gap-16 lg:gap-20">
        <div className="group overflow-hidden bg-[#e8e5df]">
          <img
            src="https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&w=1200&q=85"
            alt="Velora Editorial Philosophy"
            loading="lazy"
            className="aspect-[4/5] w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </div>

        <div className="max-w-xl">
          <p className="mb-4 text-[10px] uppercase tracking-[0.35em] text-black/40 md:text-xs">
            Our Philosophy
          </p>

          <h2 className="text-[clamp(2.5rem,5vw,5rem)] font-light leading-[0.96] tracking-[-0.04em] text-neutral-900">
            Less, but
            <span className="font-serif italic text-neutral-800"> better.</span>
          </h2>

          <p className="mt-8 text-[11px] font-light leading-relaxed tracking-[0.14em] text-black/65 sm:text-xs md:text-sm">
            Velora was created around a simple idea: clothing should feel effortless,
            considered, and entirely your own. We create modern essentials with thoughtful
            silhouettes, refined materials, and a timeless point of view.
          </p>

          <p className="mt-4 text-[11px] font-light leading-relaxed tracking-[0.14em] text-black/65 sm:text-xs md:text-sm">
            Every piece is designed to move with you—not define you.
          </p>

          <a
            href="#new-in"
            className="group mt-10 inline-flex items-center gap-3 border-b border-black pb-1 text-[10px] font-medium uppercase tracking-[0.2em] text-neutral-900 transition-opacity duration-300 hover:opacity-75 sm:text-xs"
          >
            <span>Discover Our Story</span>
            <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
}