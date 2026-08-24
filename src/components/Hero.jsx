import { ArrowDown, ArrowUpRight } from "lucide-react";

export default function Hero() {
  const scrollToExplore = () => {
    const section = document.getElementById("new-in");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative isolate min-h-screen overflow-hidden bg-[#171717]">
      <img
        src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=2200&q=90"
        alt="Velora Autumn Winter Collection"
        className="absolute inset-0 z-0 h-full w-full object-cover object-center"
      />

      <div className="absolute inset-0 z-0 bg-black/45" />
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-black/90 via-black/35 to-[#171717]" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-[1500px] flex-col justify-between px-4 pb-12 pt-32 sm:px-8 md:px-10 md:pb-16 md:pt-44 lg:px-14 lg:pt-52">
        <div className="my-auto">
          <p className="mb-6 text-[10px] font-light uppercase tracking-[0.35em] text-white/80 sm:text-xs md:text-sm">
            Autumn / Winter 2026 Collection
          </p>

          <h1 className="max-w-5xl text-[clamp(2.75rem,8vw,7rem)] font-light uppercase leading-[0.9] tracking-[-0.05em] text-white">
            Define
            <br />
            <span className="ml-[3vw] font-normal">Your</span>
            <br />
            <span className="font-serif italic font-normal normal-case tracking-[-0.03em] text-white">
              own style.
            </span>
          </h1>

          <div className="mt-8 flex flex-col gap-8 md:mt-10 md:flex-row md:items-end md:justify-between">
            <p className="max-w-sm text-[11px] font-light leading-relaxed tracking-[0.14em] text-white/75 sm:text-xs md:text-sm">
              Contemporary essentials designed for those who move differently.
              Thoughtful silhouettes. Refined materials. No unnecessary noise.
            </p>

            <a
              href="#new-in"
              className="group inline-flex w-fit items-center gap-3 border border-white bg-white px-5 py-3.5 text-[10px] font-medium uppercase tracking-[0.2em] text-black transition-all duration-300 hover:bg-transparent hover:text-white sm:px-6 sm:py-4"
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
          className="mt-10 flex w-fit items-center gap-3 text-white/70 transition-colors duration-300 hover:text-white focus:outline-none"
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