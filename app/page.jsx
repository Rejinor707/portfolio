import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import { profile, stats, featured, experience, projects, skills, education } from "@/data/site";

function SectionTitle({ index, children }) {
  return (
    <h2 className="mb-10 flex items-center gap-3 text-2xl font-semibold sm:text-3xl">
      <span className="font-mono text-base text-accent">{index}.</span>
      {children}
      <span className="ml-3 hidden h-px flex-1 bg-line sm:block" />
    </h2>
  );
}

function Tag({ children }) {
  return (
    <span className="rounded border border-line bg-bg px-2 py-0.5 font-mono text-[11px] text-accent2">
      {children}
    </span>
  );
}

const Icon = {
  mail: <path d="M4 6h16v12H4zM4 7l8 6 8-6" />,
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2" />,
  linkedin: <path d="M7 10v7M7 7v.01M11 17v-4a2 2 0 014 0v4M11 10v7M4 4h16v16H4z" />,
  github: <path d="M9 19c-4 1.5-4-2-6-2.5m12 5v-3.5a3 3 0 00-1-2.5c3 0 6-1.5 6-6a4.5 4.5 0 00-1.3-3.2 4 4 0 00-.1-3.3s-1-.3-3.4 1.3a11.5 11.5 0 00-6 0C6.8 2.7 5.8 3 5.8 3a4 4 0 00-.1 3.3A4.5 4.5 0 004.4 9.5c0 4.5 3 6 6 6a3 3 0 00-1 2.5V22" />,
  pin: <path d="M12 21s-6-5.5-6-11a6 6 0 0112 0c0 5.5-6 11-6 11zM12 12a2 2 0 100-4 2 2 0 000 4z" />,
  arrow: <path d="M7 17L17 7M8 7h9v9" />,
};

function Svg({ name, className = "h-4 w-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {Icon[name]}
    </svg>
  );
}

export default function Home() {
  const contacts = [
    { icon: "mail", label: profile.email, href: `mailto:${profile.email}` },
    { icon: "phone", label: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
    { icon: "linkedin", label: "linkedin.com/in/rejin-o-r", href: profile.linkedin },
    profile.github && { icon: "github", label: profile.github.replace(/^https?:\/\//, ""), href: profile.github },
  ].filter(Boolean);

  return (
    <>
      <Nav initials={profile.initials} resume={profile.resume} />

      <main id="top">
        {/* HERO */}
        <section className="relative overflow-hidden">
          <div className="grid-bg pointer-events-none absolute inset-0" />
          <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[48rem] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pb-24 pt-36 md:grid-cols-[1.4fr_1fr] md:pt-44">
            <div>
              <p className="mb-5 font-mono text-sm text-accent">
                <span className="text-muted">$</span> whoami
              </p>
              <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">{profile.name}</h1>
              <p className="caret mt-3 font-mono text-lg text-accent2 sm:text-xl">{profile.role}</p>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                I build BigCommerce storefronts, integrations and multi-app SaaS products with{" "}
                <span className="text-ink">React</span>, <span className="text-ink">FastAPI</span> and{" "}
                <span className="text-ink">Django</span>, from high-traffic brand stores to an AI-powered suite of
                12+ merchant apps.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-muted">
                <span className="flex items-center gap-1.5">
                  <Svg name="pin" className="h-3.5 w-3.5" /> {profile.location}
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_8px] shadow-accent" /> {profile.remote}
                </span>
              </div>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href="#contact" className="rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-bg transition-opacity hover:opacity-90">
                  Get in touch
                </a>
                <a href={profile.resume} download className="rounded-md border border-line px-5 py-2.5 text-sm font-medium transition-colors hover:border-accent hover:text-accent">
                  Download CV
                </a>
              </div>
            </div>

            <div className="mx-auto w-full max-w-xs md:max-w-sm">
              <div className="rounded-xl border border-line bg-panel shadow-2xl shadow-black/40">
                <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                  <span className="ml-3 font-mono text-[11px] text-muted">profile.jsx</span>
                </div>
                <div className="p-5">
                  {profile.photo ? (
                    <img src={profile.photo} alt={profile.name} className="aspect-square w-full rounded-lg object-cover" />
                  ) : (
                    <div className="flex aspect-square w-full items-center justify-center rounded-lg bg-gradient-to-br from-accent/20 via-panel to-accent2/20 font-mono text-6xl font-bold text-accent">
                      {profile.initials}
                    </div>
                  )}
                  <pre className="mt-4 overflow-x-auto font-mono text-[12px] leading-relaxed text-muted">
{`const `}<span className="text-accent2">focus</span>{` = [
  `}<span className="text-accent">"BigCommerce"</span>{`,
  `}<span className="text-accent">"SaaS platforms"</span>{`,
  `}<span className="text-accent">"AI in commerce"</span>{`,
];`}
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="mx-auto max-w-6xl px-5 py-20">
          <Reveal>
            <SectionTitle index="01">About me</SectionTitle>
            <div className="grid gap-10 md:grid-cols-[1.3fr_1fr]">
              <div className="space-y-4 leading-relaxed text-muted">
                <p>{profile.summary}</p>
                <p>
                  I designed the decoupled <span className="text-ink">React + FastAPI</span> boilerplate every Seller Tools
                  app is built from, and the <span className="text-ink">Django</span> platform core that ties them together.
                  I enjoy the whole stack, from pixel-level storefront work to OAuth, encryption and data-sync middleware.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {stats.map((s) => (
                  <div key={s.label} className="rounded-xl border border-line bg-panel p-5">
                    <div className="font-mono text-3xl font-bold text-accent">{s.value}</div>
                    <div className="mt-1 text-sm text-muted">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </section>

        {/* FEATURED PRODUCT */}
        <section id="product" className="mx-auto max-w-6xl px-5 py-20">
          <Reveal>
            <SectionTitle index="02">Featured product</SectionTitle>
            <div className="relative overflow-hidden rounded-2xl border border-line bg-panel p-7 sm:p-10">
              <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent2/10 blur-3xl" />
              <p className="font-mono text-xs uppercase tracking-widest text-accent">{featured.kicker}</p>
              <h3 className="mt-2 text-3xl font-bold">{featured.name}</h3>
              <p className="mt-4 max-w-3xl leading-relaxed text-muted">{featured.description}</p>
              <ul className="mt-7 grid gap-4 sm:grid-cols-2">
                {featured.points.map((p) => (
                  <li key={p} className="flex gap-3 rounded-lg border border-line bg-bg/60 p-4 text-sm leading-relaxed text-muted">
                    <span className="font-mono text-accent">▹</span>
                    {p}
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap gap-2">
                {featured.stack.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>
            </div>
          </Reveal>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="mx-auto max-w-6xl px-5 py-20">
          <Reveal>
            <SectionTitle index="03">Experience</SectionTitle>
          </Reveal>
          <ol className="relative space-y-10 border-l border-line pl-7">
            {experience.map((job) => (
              <Reveal as="li" key={job.company} className="relative">
                <span className="absolute -left-[33px] top-1.5 h-3 w-3 rounded-full border-2 border-accent bg-bg" />
                <h3 className="text-xl font-semibold">
                  {job.company} <span className="text-base font-normal text-muted">· {job.place}</span>
                </h3>
                <div className="mt-2 space-y-0.5">
                  {job.roles.map((r) => (
                    <p key={r.title} className="font-mono text-sm">
                      <span className="text-accent2">{r.title}</span> <span className="text-muted">· {r.period}</span>
                    </p>
                  ))}
                </div>
                <ul className="mt-4 space-y-2.5">
                  {job.points.map((p) => (
                    <li key={p} className="flex gap-3 text-sm leading-relaxed text-muted">
                      <span className="font-mono text-accent">▹</span>
                      {p}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </ol>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="mx-auto max-w-6xl px-5 py-20">
          <Reveal>
            <SectionTitle index="04">Client projects</SectionTitle>
            <p className="-mt-6 mb-10 text-sm text-muted">All live in production on BigCommerce.</p>
          </Reveal>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => (
              <Reveal key={p.name} className="group flex flex-col rounded-xl border border-line bg-panel p-6 transition-colors hover:border-accent/60">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-widest text-muted">{p.sector}</p>
                    <h3 className="mt-1 text-lg font-semibold group-hover:text-accent">{p.name}</h3>
                  </div>
                  {p.url && (
                    <a href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${p.name} store`} className="rounded p-1 text-muted hover:text-accent">
                      <Svg name="arrow" className="h-5 w-5" />
                    </a>
                  )}
                </div>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{p.description}</p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {p.stack.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* SKILLS + EDUCATION */}
        <section id="skills" className="mx-auto max-w-6xl px-5 py-20">
          <Reveal>
            <SectionTitle index="05">Skills & education</SectionTitle>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((s) => (
              <Reveal key={s.group} className="rounded-xl border border-line bg-panel p-5">
                <h3 className="mb-3 font-mono text-sm text-accent">{`// ${s.group}`}</h3>
                <div className="flex flex-wrap gap-1.5">
                  {s.items.map((i) => (
                    <span key={i} className="rounded bg-bg px-2 py-1 text-xs text-ink/90">
                      {i}
                    </span>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-8 grid gap-5 sm:grid-cols-2">
            {education.map((e) => (
              <div key={e.degree} className="flex items-start justify-between gap-4 rounded-xl border border-line bg-panel p-5">
                <div>
                  <h3 className="font-semibold">{e.degree}</h3>
                  <p className="mt-1 text-sm text-muted">{e.school}</p>
                </div>
                <span className="font-mono text-sm text-accent2">{e.year}</span>
              </div>
            ))}
          </Reveal>
        </section>

        {/* CONTACT */}
        <section id="contact" className="mx-auto max-w-6xl px-5 py-20">
          <Reveal>
            <SectionTitle index="06">Contact</SectionTitle>
            <div className="grid gap-10 md:grid-cols-[1fr_1.4fr]">
              <div>
                <p className="leading-relaxed text-muted">
                  I’m open to remote full stack roles, BigCommerce projects and SaaS work. Send a message and I’ll reply
                  as soon as I can.
                </p>
                <ul className="mt-8 space-y-4">
                  {contacts.map((c) => (
                    <li key={c.icon}>
                      <a
                        href={c.href}
                        target={c.href.startsWith("http") ? "_blank" : undefined}
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 text-sm text-muted transition-colors hover:text-accent"
                      >
                        <span className="flex h-9 w-9 items-center justify-center rounded-md border border-line bg-panel text-accent">
                          <Svg name={c.icon} />
                        </span>
                        {c.label}
                      </a>
                    </li>
                  ))}
                </ul>
                <a href={profile.resume} download className="mt-8 inline-block rounded-md border border-accent/50 px-5 py-2.5 font-mono text-sm text-accent transition-colors hover:bg-accent/10">
                  ↓ Download resume (PDF)
                </a>
              </div>
              <ContactForm email={profile.email} />
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="border-t border-line py-8 text-center font-mono text-xs text-muted">
        © {new Date().getFullYear()} {profile.name} · Built with Next.js & Tailwind CSS
      </footer>
    </>
  );
}
