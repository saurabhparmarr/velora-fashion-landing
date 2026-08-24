import { useState } from "react";
import { ArrowUpRight, Check, Loader2 } from "lucide-react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;

    setStatus("loading");
    setTimeout(() => {
      setStatus("submitted");
    }, 1200);
  };

  return (
    <section className="bg-[#171717] px-4 py-16 text-white sm:px-8 md:py-24 lg:px-14 lg:py-28">
      <div className="mx-auto max-w-[1000px] text-center">
        <p className="mb-5 text-[10px] font-light uppercase tracking-[0.35em] text-white/40 sm:text-xs">
          Stay in the loop
        </p>

        <h2 className="text-[clamp(2.5rem,6vw,5.5rem)] font-extralight leading-[0.95] tracking-[-0.05em]">
          Something new is
          <br className="hidden sm:inline" />
          <span className="font-serif italic text-white/90"> coming.</span>
        </h2>

        <p className="mx-auto mt-6 max-w-md text-[11px] font-light leading-relaxed tracking-[0.12em] text-white/50 sm:text-xs md:text-sm">
          Sign up for early access to new collections, private releases, and curated stories from Velora.
        </p>

        {status === "submitted" ? (
          <div className="mx-auto mt-12 flex max-w-md items-center justify-center gap-3 border border-white/20 bg-white/5 px-6 py-4 text-[10px] uppercase tracking-[0.2em] text-white backdrop-blur-sm sm:text-xs">
            <Check size={16} className="text-emerald-400" />
            <span>You are on the list. Welcome to Velora.</span>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="group relative mx-auto mt-12 flex max-w-xl flex-col border-b border-white/30 transition-colors duration-300 focus-within:border-white sm:flex-row"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              aria-label="Email Address for Newsletter"
              className="w-full flex-1 bg-transparent px-2 py-4 text-sm font-light tracking-[0.12em] text-white outline-none placeholder:text-white/30"
              disabled={status === "loading"}
            />

            <button
              type="submit"
              disabled={status === "loading"}
              className="flex items-center justify-center gap-2 py-4 text-[10px] font-light uppercase tracking-[0.2em] text-white/80 transition-colors duration-300 hover:text-white sm:py-0 sm:text-xs"
            >
              {status === "loading" ? (
                <Loader2 size={16} className="animate-spin text-white/70" />
              ) : (
                <>
                  <span>Subscribe</span>
                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}