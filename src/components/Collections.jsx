import CollectionCard from "./CollectionCard";

const collections = [
  {
    title: "The Essentials",
    subtitle: "Everyday / 01",
    image:
      "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=1400&q=85",
    large: true,
  },
  {
    title: "After Dark",
    subtitle: "Evening / 02",
    image:
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1000&q=85",
  },
  {
    title: "New Season",
    subtitle: "Autumn / 03",
    image:
      "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&w=1000&q=85",
  },
];

export default function Collections() {
  return (
    <section id="collections" className="bg-white px-4 py-16 sm:px-8 md:py-24 lg:px-14 lg:py-28">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-10 md:mb-14">
          <p className="mb-3 text-[10px] uppercase tracking-[0.35em] text-black/40 md:text-xs">
            Curated For You
          </p>

          <h2 className="max-w-xl text-[clamp(2.5rem,5vw,5rem)] font-light tracking-[-0.04em] text-neutral-900">
            Collections that
            <span className="font-serif italic text-neutral-800"> speak for you.</span>
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2 md:gap-6">
          {collections.map((collection) => (
            <CollectionCard key={collection.title} {...collection} />
          ))}
        </div>
      </div>
    </section>
  );
}