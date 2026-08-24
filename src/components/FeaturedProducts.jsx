import { ArrowUpRight, Plus } from "lucide-react";
import { products } from "../data/products";

export default function FeaturedProducts() {
  const productList = products && products.length > 0 ? products : [];

  return (
    <section id="new-in" className="bg-[#f5f3ef] px-4 py-16 sm:px-8 md:py-24 lg:px-14 lg:py-28">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-10 flex flex-col justify-between gap-6 md:mb-14 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-[10px] uppercase tracking-[0.35em] text-black/50 md:text-xs">
              Just Arrived
            </p>
            <h2 className="text-[clamp(2.5rem,5vw,4.75rem)] font-light tracking-[-0.04em] text-neutral-900">
              New Arrivals
            </h2>
          </div>

          <a
            href="#collections"
            className="group inline-flex w-fit items-center gap-2 border-b border-black pb-1 text-[10px] uppercase tracking-[0.2em] text-neutral-900 transition-opacity duration-300 hover:opacity-75 sm:text-xs"
          >
            <span>View all pieces</span>
            <ArrowUpRight
              size={15}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </a>
        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-5 sm:gap-y-10 md:grid-cols-4 md:gap-6">
          {productList.map((product) => (
            <article key={product.id} className="group cursor-pointer">
              <div className="relative aspect-[3/4] overflow-hidden bg-[#e8e5df]">
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {product.tag && (
                  <span className="absolute left-3 top-3 bg-black/80 px-2.5 py-1 text-[9px] uppercase tracking-[0.2em] text-white backdrop-blur-md">
                    {product.tag}
                  </span>
                )}

                <button
                  type="button"
                  className="absolute bottom-4 right-4 flex h-10 w-10 translate-y-3 items-center justify-center rounded-full bg-white text-black shadow-lg opacity-0 transition-all duration-300 hover:bg-black hover:text-white group-hover:translate-y-0 group-hover:opacity-100"
                  aria-label={`Add ${product.name} to cart`}
                >
                  <Plus size={18} />
                </button>
              </div>

              <div className="pt-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-[11px] font-medium tracking-[0.12em] text-neutral-900 group-hover:underline sm:text-xs md:text-sm">
                      {product.name}
                    </h3>
                    <p className="mt-1 text-[10px] font-light text-black/50 sm:text-[11px]">
                      {product.category}
                    </p>
                  </div>

                  <span className="text-[11px] font-light text-neutral-800 sm:text-xs md:text-sm">
                    {product.price}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}