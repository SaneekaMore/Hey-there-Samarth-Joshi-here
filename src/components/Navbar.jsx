import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: "About", href: "#about" },
    { name: "Brands", href: "#brands" },
    { name: "Selected Work", href: "#work" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header className="relative z-50 bg-paper border-b border-ink">
      <nav className="max-w-[1600px] mx-auto px-6 lg:px-12 min-h-[76px] flex items-center justify-between gap-6">

        <a
          href="#home"
          className="flex items-center gap-4 shrink-0"
        >
          <span className="bg-ink text-white font-display text-3xl px-3 py-2 -rotate-3">
            SJ<span className="text-red-500">.</span>
          </span>

          <span className="font-handwritten text-2xl font-bold hidden sm:block">
            Samarth, In Words.
          </span>
        </a>

        <div className="hidden lg:flex items-center gap-7">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="font-mono text-xs uppercase hover:text-accent transition-colors"
            >
              {link.name}
            </a>
          ))}

          <a
            href="https://sj-creative.emergent.host/"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-ink !text-white px-5 py-3 flex items-center gap-2 font-mono text-xs hover:bg-accent transition-colors"
          >
            VISUAL PORTFOLIO
            <ArrowUpRight size={16} />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden ml-auto border border-ink p-2"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </nav>

      {menuOpen && (
        <div className="lg:hidden bg-paper border-t border-ink px-6 py-8 flex flex-col gap-6">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="font-display text-3xl uppercase hover:text-accent"
            >
              {link.name}
            </a>
          ))}

          <a
            href="https://sj-creative.emergent.host/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-sm !text-accent flex items-center gap-2"
          >
            VISUAL PORTFOLIO
            <ArrowUpRight size={16} />
          </a>
        </div>
      )}
    </header>
  );
}