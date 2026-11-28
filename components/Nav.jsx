"use client";
import { useEffect, useState } from "react";

const links = [
  ["About", "#about"],
  ["Seller Tools", "#product"],
  ["Experience", "#experience"],
  ["Projects", "#projects"],
  ["Skills", "#skills"],
  ["Contact", "#contact"],
];

export default function Nav({ initials, resume }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors ${
        scrolled || open ? "border-b border-line bg-bg/85 backdrop-blur" : ""
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#top" className="font-mono text-sm text-accent">
          ~/{initials.toLowerCase()}
          <span className="text-muted">.dev</span>
        </a>

        <ul className="hidden items-center gap-7 md:flex">
          {links.map(([label, href]) => (
            <li key={href}>
              <a href={href} className="text-sm text-muted transition-colors hover:text-ink">
                {label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={resume}
              download
              className="rounded-md border border-accent/50 px-3 py-1.5 font-mono text-xs text-accent transition-colors hover:bg-accent/10"
            >
              resume.pdf
            </a>
          </li>
        </ul>

        <button
          className="md:hidden rounded p-2 text-muted hover:text-ink"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </nav>

      {open && (
        <ul className="border-t border-line px-5 py-3 md:hidden">
          {links.map(([label, href]) => (
            <li key={href}>
              <a href={href} onClick={() => setOpen(false)} className="block py-2.5 text-muted hover:text-ink">
                {label}
              </a>
            </li>
          ))}
          <li>
            <a href={resume} download className="block py-2.5 font-mono text-sm text-accent">
              Download resume
            </a>
          </li>
        </ul>
      )}
    </header>
  );
}
