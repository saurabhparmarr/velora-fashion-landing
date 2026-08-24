import { ArrowUpRight } from "lucide-react";

export default function CollectionCard({ title, subtitle, image, large = false }) {
  return (
    <a
      href="#new-in"
      className={`group relative isolate block overflow-hidden transition-transform duration-300 hover:-translate-y-1 ${
        large ? "md:col-span-2" : ""
      }`}
    >
      <div className={`${large ? "aspect-[16/10]" : "aspect-[4/5]"} w-full bg-[#e8e5df]`}>
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>

      <div className="absolute inset-0 z-0 bg-gradient-to-t from-black/65 via-black/20 to-transparent transition-opacity duration-500 group-hover:opacity-90" />

      <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-4 p-5 text-white sm:p-6 md:p-8 lg:p-10">
        <div>
          <p className="mb-2 text-[10px] font-light uppercase tracking-[0.3em] text-white/75 md:text-xs">
            {subtitle}
          </p>
          <h3 className="text-2xl font-light tracking-[0.02em] text-white md:text-4xl">
            {title}
          </h3>
        </div>

        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-black transition-all duration-300 group-hover:rotate-45 group-hover:bg-black group-hover:text-white">
          <ArrowUpRight size={18} />
        </span>
      </div>
    </a>
  );
}