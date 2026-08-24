import { ArrowDown, ArrowUpRight } from "lucide-react";

export default function Hero() {
  const scrollToExplore = () => {
    const section = document.getElementById("new-in");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative w-full h-[100dvh] flex-shrink-0 flex flex-col justify-between overflow-hidden bg-[#171717]">
      {/* Absolute Background Image */}
      <img
        src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=2200&q=90"
        alt="Velora Autumn Winter Collection"
        loading="eager"
        decoding="async"
        className="absolute inset-0 z-0 h-full w-full object-cover object-center pointer-events-none"
      />

      {/* Overlays */}
      <div className="absolute inset-0 z-0 bg-black/45" />
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-black/90 via-black/35 to-[#171717]" />

      {/* Main Content Area */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1500px] flex-1 flex-col justify-between px-4 pb-8 pt-28 sm:px-8 sm:pb-10 sm:pt-36 md:px-10 md:pt-40 lg:px-14">
        
        <div className="my-auto pt-2 sm:pt-0">
          <p className="mb-3 text-[10px] font-light uppercase tracking-[0.35em] text-white/80 sm:mb-5 sm:text-xs md:text-sm">
            Autumn / Winter 2026 Collection
          </p>

          <h1 className="max-w-5xl text-[clamp(2.2rem,7.5vw,7rem)] font-light uppercase leading-[0.95] tracking-[-0.04em] text-white">
            Define
            <br />
            <span className="ml-[3vw] font-normal">Your</span>
            <br />
            <span className="font-serif italic font-normal normal-case tracking-[-0.03em] text-white">
              own style.
            </span>
          </h1>

          <div className="mt-5 flex flex-col gap-6 sm:mt-8 sm:gap-8 md:mt-10 md:flex-row md:items-end md:justify-between">
            <p className="max-w-sm text-[11px] font-light leading-relaxed tracking-[0.12em] text-white/75 sm:text-xs md:text-sm">
              Contemporary essentials designed for those who move differently.
              Thoughtful silhouettes. Refined materials. No unnecessary noise.
            </p>

            <a
              href="#new-in"
              className="group inline-flex w-fit items-center gap-3 border border-white bg-white px-5 py-3 text-[10px] font-medium uppercase tracking-[0.2em] text-black transition-all duration-300 hover:bg-transparent hover:text-white sm:px-6 sm:py-4"
            >
              <span>Explore Collection</span>
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </a>
          </div>
        </div>

        <button
          type="button"
          onClick={scrollToExplore}
          className="mt-6 flex w-fit items-center gap-3 text-white/70 transition-colors duration-300 hover:text-white focus:outline-none sm:mt-8"
          aria-label="Scroll to discover collection"
        >
          <ArrowDown size={14} className="animate-bounce" />
          <span className="text-[9px] uppercase tracking-[0.35em] sm:text-[10px]">
            Scroll to discover
          </span>
        </button>

      </div>
    </section>
  );
}