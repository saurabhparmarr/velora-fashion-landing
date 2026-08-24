import { useState, useEffect } from "react";
import { Menu, X, ShoppingBag, Search } from "lucide-react";

const navLinks = [
  { label: "New In", href: "#new-in" },
  { label: "Collections", href: "#collections" },
  { label: "Our Story", href: "#story" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 w-full transition-all duration-500 ${
        scrolled
          ? "border-b border-white/10 bg-black/80 py-4 shadow-[0_10px_30px_rgba(0,0,0,0.18)] backdrop-blur-md"
          : "bg-gradient-to-b from-black/90 via-black/50 to-transparent py-6"
      }`}
    >
      <nav className="mx-auto flex max-w-[1500px] items-center justify-between px-4 sm:px-8 lg:px-14">
        <a
          href="#"
          className="text-lg font-light tracking-[0.35em] text-white transition-opacity duration-300 hover:opacity-80 sm:text-xl"
        >
          VELORA
        </a>

        <div className="hidden items-center gap-8 md:flex lg:gap-12">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="group relative text-[10px] uppercase tracking-[0.2em] text-white/80 transition-colors duration-300 hover:text-white"
            >
              <span>{link.label}</span>
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-white transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-6 md:flex">
          <button
            type="button"
            aria-label="Search"
            className="text-white/80 transition-colors duration-300 hover:text-white"
          >
            <Search size={18} />
          </button>

          <button
            type="button"
            aria-label="Cart"
            className="relative text-white/80 transition-colors duration-300 hover:text-white"
          >
            <ShoppingBag size={18} />
            <span className="absolute -right-2 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-white text-[9px] font-bold text-black">
              0
            </span>
          </button>

          <a
            href="#new-in"
            className="border border-white/40 px-5 py-2.5 text-[10px] uppercase tracking-[0.2em] text-white transition-all duration-300 hover:bg-white hover:text-black"
          >
            Shop Collection
          </a>
        </div>

        <div className="flex items-center gap-4 md:hidden">
          <button type="button" aria-label="Cart" className="text-white/90 transition-colors duration-300 hover:text-white">
            <ShoppingBag size={20} />
          </button>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label="Toggle navigation"
            aria-expanded={isOpen}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition-all duration-300 hover:bg-white/10 focus:outline-none"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <div
        className={`md:hidden ${
          isOpen
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-2 opacity-0"
        } transition-all duration-300`}
      >
        <div className="mx-4 mt-3 rounded-none border border-white/10 bg-black/90 p-5 backdrop-blur-2xl">
          <div className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-[10px] uppercase tracking-[0.2em] text-white/85 transition-colors duration-300 hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#new-in"
              onClick={() => setIsOpen(false)}
              className="mt-2 inline-block border border-white/40 px-5 py-3 text-center text-[10px] uppercase tracking-[0.2em] text-white transition-all duration-300 hover:bg-white hover:text-black"
            >
              Shop Collection
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}