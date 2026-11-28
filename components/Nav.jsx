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
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);

    // highlight the nav link for the section currently in view
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    links.forEach(([, href]) => {
      const el = document.querySelector(href);
      if (el) io.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      io.disconnect();
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? "border-b border-line bg-bg/85 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="font-mono text-sm text-accent transition-opacity hover:opacity-80">
          ~/{initials.toLowerCase()}
          <span className="text-muted">.dev</span>
        </a>

        <ul className="hidden items-center gap-7 lg:flex">
          {links.map(([label, href]) => (
            <li key={href}>
              <a
                href={href}
                className={`group relative py-1 text-sm transition-colors ${active === href ? "text-ink" : "text-muted hover:text-ink"}`}
              >
                {label}
                <span
                  className={`absolute -bottom-0.5 left-0 h-px bg-accent transition-all duration-300 ${
                    active === href ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </a>
            </li>
          ))}
          <li>
            <a
              href={resume}
              download
              className="rounded-md border border-accent/50 px-3 py-1.5 font-mono text-xs text-accent transition-all hover:-translate-y-0.5 hover:bg-accent/10"
            >
              resume.pdf
            </a>
          </li>
        </ul>

        <button
          className="relative -mr-2 h-10 w-10 rounded text-muted hover:text-ink lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {/* animated hamburger → X */}
          <span className={`absolute left-1/2 top-1/2 h-0.5 w-5 -translate-x-1/2 rounded bg-current transition-all duration-300 ${open ? "rotate-45" : "-translate-y-[6px]"}`} />
          <span className={`absolute left-1/2 top-1/2 h-0.5 w-5 -translate-x-1/2 rounded bg-current transition-all duration-300 ${open ? "opacity-0" : ""}`} />
          <span className={`absolute left-1/2 top-1/2 h-0.5 w-5 -translate-x-1/2 rounded bg-current transition-all duration-300 ${open ? "-rotate-45" : "translate-y-[6px]"}`} />
        </button>
      </nav>

      <div
        id="mobile-menu"
        className={`grid transition-all duration-300 ease-out lg:hidden ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
      >
        <ul className="overflow-hidden px-5 sm:px-8">
          {links.map(([label, href], i) => (
            <li
              key={href}
              className={`border-t border-line/60 transition-all duration-300 ${open ? "translate-x-0 opacity-100" : "-translate-x-3 opacity-0"}`}
              style={{ transitionDelay: open ? `${60 + i * 40}ms` : "0ms" }}
            >
              <a
                href={href}
                tabIndex={open ? 0 : -1}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-3 py-3.5 ${active === href ? "text-accent" : "text-muted hover:text-ink"}`}
              >
                <span className="font-mono text-xs text-accent">0{i + 1}.</span>
                {label}
              </a>
            </li>
          ))}
          <li className="border-t border-line/60 py-4">
            <a href={resume} download tabIndex={open ? 0 : -1} className="block rounded-md border border-accent/50 py-2.5 text-center font-mono text-sm text-accent">
              Download resume
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
