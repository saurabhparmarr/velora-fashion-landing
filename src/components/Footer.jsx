const footerLinks = [
  { label: "New In", href: "#new-in" },
  { label: "Collections", href: "#collections" },
  { label: "Our Story", href: "#story" },
];

export default function Footer() {
  return (
    <footer className="bg-[#171717] px-4 pb-12 pt-0 text-white sm:px-8 lg:px-14">
      <div className="mx-auto max-w-[1400px] border-t border-white/10 pt-16">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <a href="#" className="text-xl font-light tracking-[0.35em] text-white transition-opacity duration-300 hover:opacity-80 sm:text-2xl">
              VELORA
            </a>
            <p className="mt-5 max-w-xs text-[11px] font-light leading-relaxed tracking-[0.12em] text-white/50 sm:text-xs">
              Modern clothing for a life well lived. Tailored simplicity designed with sustainable craftsmanship.
            </p>
          </div>

          <div>
            <p className="mb-5 text-[10px] uppercase tracking-[0.3em] text-white/40 sm:text-xs">
              Explore
            </p>

            <div className="flex flex-col gap-3">
              {footerLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="w-fit text-[10px] font-light uppercase tracking-[0.15em] text-white/70 transition-colors duration-300 hover:text-white sm:text-xs"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-5 text-[10px] uppercase tracking-[0.3em] text-white/40 sm:text-xs">
              Follow Us
            </p>

            <div className="flex gap-3">
              {[
                { label: "Instagram", short: "IG" },
                { label: "Pinterest", short: "PI" },
                { label: "TikTok", short: "TK" },
              ].map((social) => (
                <a
                  key={social.label}
                  href="#"
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[10px] font-medium tracking-[0.12em] text-white/80 transition-all duration-300 hover:border-white hover:bg-white hover:text-black"
                >
                  {social.short}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-20 flex flex-col justify-between gap-4 border-t border-white/10 pt-8 text-[9px] uppercase tracking-[0.2em] text-white/40 sm:flex-row sm:text-[10px]">
          <p>© 2026 VELORA STUDIO. ALL RIGHTS RESERVED.</p>

          <div className="flex gap-6 sm:gap-8">
            <a href="#" className="transition-colors duration-300 hover:text-white">
              Privacy Policy
            </a>
            <a href="#" className="transition-colors duration-300 hover:text-white">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}