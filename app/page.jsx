import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import Typewriter from "@/components/Typewriter";
import CountUp from "@/components/CountUp";
import ScrollFx from "@/components/ScrollFx";
import { profile, stats, featured, experience, projects, skills, education } from "@/data/site";

const container = "mx-auto max-w-6xl px-5 sm:px-8";
const section = `${container} py-16 sm:py-20 lg:py-24`;
const card = "spotlight rounded-xl border border-line bg-panel transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-xl hover:shadow-black/30";

function SectionTitle({ index, children }) {
  return (
    <h2 className="mb-8 flex items-center gap-3 text-2xl font-semibold sm:mb-10 sm:text-3xl">
      <span className="font-mono text-base text-accent">{index}.</span>
      {children}
      <span className="ml-3 hidden h-px flex-1 bg-gradient-to-r from-line to-transparent sm:block" />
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
  down: <path d="M12 5v14M5 12l7 7 7-7" />,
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
    { icon: "linkedin", label: profile.linkedin.replace(/^https?:\/\//, ""), href: profile.linkedin },
    profile.github && { icon: "github", label: profile.github.replace(/^https?:\/\//, ""), href: profile.github },
  ].filter(Boolean);

  const marqueeItems = [...new Set(skills.flatMap((s) => s.items))].slice(0, 22);

  return (
    <>
      <ScrollFx />
      <Nav initials={profile.initials} resume={profile.resume} />

      <main id="top" className="overflow-x-clip">
        {/* HERO */}
        <section className="relative overflow-hidden">
          <div className="grid-bg pointer-events-none absolute inset-0" />
          <div className="glow-pulse pointer-events-none absolute -top-40 left-1/2 h-80 w-[36rem] max-w-[150vw] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl sm:h-96 sm:w-[48rem]" />

          <div className={`${container} relative grid items-center gap-12 pb-16 pt-28 sm:pt-36 lg:grid-cols-[1.35fr_1fr] lg:gap-16 lg:pb-24 lg:pt-44`}>
            <div className="text-center lg:text-left">
              <p className="fade-up mb-4 font-mono text-sm text-accent sm:mb-5" style={{ "--d": "100ms" }}>
                <span className="text-muted">$</span> whoami
              </p>
              <h1 className="fade-up text-[2.6rem] font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl" style={{ "--d": "200ms" }}>
                {profile.name}
              </h1>
              <p className="fade-up mt-4 min-h-[1.75rem] font-mono text-base text-accent2 sm:text-xl" style={{ "--d": "320ms" }}>
                <Typewriter phrases={profile.typedRoles} />
              </p>
              <p className="fade-up mx-auto mt-6 max-w-xl text-[15px] leading-relaxed text-muted sm:text-lg lg:mx-0" style={{ "--d": "440ms" }}>
                I build BigCommerce storefronts, integrations and multi-app SaaS products with{" "}
                <span className="text-ink">React</span>, <span className="text-ink">FastAPI</span> and{" "}
                <span className="text-ink">Django</span>, from high-traffic brand stores to an AI-powered suite of
                12+ merchant apps.
              </p>
              <div className="fade-up mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-mono text-xs text-muted lg:justify-start" style={{ "--d": "540ms" }}>
                <span className="flex items-center gap-1.5">
                  <Svg name="pin" className="h-3.5 w-3.5" /> {profile.location}
                </span>
                <span className="flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:animate-none" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                  </span>
                  {profile.remote}
                </span>
              </div>
              <div className="fade-up mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:justify-center lg:justify-start" style={{ "--d": "640ms" }}>
                <a href="#contact" className="group inline-flex items-center justify-center gap-2 rounded-md bg-accent px-6 py-3 text-sm font-semibold text-bg shadow-lg shadow-accent/20 transition-all hover:-translate-y-0.5 hover:shadow-accent/40">
                  Get in touch
                  <Svg name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <a href={profile.resume} download className="group inline-flex items-center justify-center gap-2 rounded-md border border-line px-6 py-3 text-sm font-medium transition-all hover:-translate-y-0.5 hover:border-accent hover:text-accent">
                  Download CV
                  <Svg name="down" className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
                </a>
              </div>
            </div>

            <div className="fade-up mx-auto w-full max-w-[17rem] sm:max-w-xs lg:max-w-sm" style={{ "--d": "450ms" }}>
              <div className="float rounded-xl border border-line bg-panel shadow-2xl shadow-black/50">
                <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                  <span className="ml-3 font-mono text-[11px] text-muted">profile.jsx</span>
                </div>
                <div className="p-4 sm:p-5">
                  {profile.photo ? (
                    <img src={profile.photo} alt={profile.name} className="aspect-square w-full rounded-lg object-cover" />
                  ) : (
                    <div className="flex aspect-square w-full items-center justify-center rounded-lg bg-gradient-to-br from-accent/20 via-panel to-accent2/20 font-mono text-5xl font-bold text-accent sm:text-6xl">
                      {profile.initials}
                    </div>
                  )}
                  <pre className="mt-4 overflow-x-auto font-mono text-[11px] leading-relaxed text-muted sm:text-[12px]">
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

          {/* tech marquee */}
          <div className="marquee relative border-y border-line/70 bg-panel/40 py-4" aria-hidden="true">
            <div className="marquee-track flex w-max gap-8 font-mono text-xs text-muted sm:text-sm">
              {[...marqueeItems, ...marqueeItems].map((t, i) => (
                <span key={i} className="flex items-center gap-8 whitespace-nowrap">
                  {t}
                  <span className="text-accent/60">◆</span>
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className={section}>
          <Reveal>
            <SectionTitle index="01">About me</SectionTitle>
          </Reveal>
          <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:gap-10">
            <Reveal className="space-y-4 text-[15px] leading-relaxed text-muted sm:text-base">
              <p>{profile.summary}</p>
              <p>
                I designed the decoupled <span className="text-ink">React + FastAPI</span> boilerplate every Seller Tools
                app is built from, and the <span className="text-ink">Django</span> platform core that ties them together.
                I enjoy the whole stack, from pixel-level storefront work to OAuth, encryption and data-sync middleware.
              </p>
            </Reveal>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {stats.map((s, i) => (
                <Reveal key={s.label} delay={i * 90} className={`${card} p-4 sm:p-5`}>
                  <div className="font-mono text-2xl font-bold text-accent sm:text-3xl">
                    <CountUp value={s.value} />
                  </div>
                  <div className="mt-1 text-xs text-muted sm:text-sm">{s.label}</div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* FEATURED PRODUCT */}
        <section id="product" className={section}>
          <Reveal>
            <SectionTitle index="02">Featured product</SectionTitle>
          </Reveal>
          <Reveal className="spotlight relative overflow-hidden rounded-2xl border border-line bg-panel p-5 sm:p-8 lg:p-10">
            <div className="glow-pulse pointer-events-none absolute -top-24 left-full h-72 w-72 -translate-x-1/2 rounded-full bg-accent2/10 blur-3xl" />
            <p className="font-mono text-[11px] uppercase tracking-widest text-accent sm:text-xs">{featured.kicker}</p>
            <h3 className="mt-2 text-2xl font-bold sm:text-3xl">{featured.name}</h3>
            <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-muted sm:text-base">{featured.description}</p>
            <ul className="mt-6 grid gap-3 sm:mt-7 sm:gap-4 md:grid-cols-2">
              {featured.points.map((p, i) => (
                <Reveal
                  as="li"
                  key={p}
                  delay={150 + i * 90}
                  className="flex gap-3 rounded-lg border border-line bg-bg/60 p-4 text-sm leading-relaxed text-muted transition-colors hover:border-accent/40 hover:text-ink"
                >
                  <span className="font-mono text-accent">▹</span>
                  {p}
                </Reveal>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-2 sm:mt-7">
              {featured.stack.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </div>
          </Reveal>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className={section}>
          <Reveal>
            <SectionTitle index="03">Experience</SectionTitle>
          </Reveal>
          <ol className="relative ml-1.5 space-y-10 border-l border-line pl-6 sm:pl-8">
            {experience.map((job, j) => (
              <Reveal as="li" key={job.company} className="relative">
                <span
                  className={`absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-accent bg-bg sm:-left-[39px] ${j === 0 ? "ping" : ""}`}
                />
                <h3 className="text-lg font-semibold sm:text-xl">
                  {job.company}
                  <span className="block text-sm font-normal text-muted sm:inline sm:text-base"> <span className="hidden sm:inline">·</span> {job.place}</span>
                </h3>
                <div className="mt-2 space-y-1">
                  {job.roles.map((r) => (
                    <p key={r.title} className="font-mono text-xs sm:text-sm">
                      <span className="text-accent2">{r.title}</span>{" "}
                      <span className="block text-muted sm:inline">
                        <span className="hidden sm:inline">· </span>
                        {r.period}
                      </span>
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
        <section id="projects" className={section}>
          <Reveal>
            <SectionTitle index="04">Client projects</SectionTitle>
            <p className="-mt-4 mb-8 text-sm text-muted sm:-mt-6 sm:mb-10">All live in production on BigCommerce.</p>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {projects.map((p, i) => (
              <Reveal key={p.name} delay={(i % 3) * 100} className={`${card} group flex flex-col p-5 sm:p-6`}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-widest text-muted">{p.sector}</p>
                    <h3 className="mt-1 text-lg font-semibold transition-colors group-hover:text-accent">{p.name}</h3>
                  </div>
                  {p.url && (
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${p.name} store`}
                      className="-m-1 rounded p-1 text-muted transition-all hover:-translate-y-0.5 hover:translate-x-0.5 hover:text-accent"
                    >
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
        <section id="skills" className={section}>
          <Reveal>
            <SectionTitle index="05">Skills & education</SectionTitle>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {skills.map((s, i) => (
              <Reveal key={s.group} delay={(i % 3) * 100} className={`${card} p-5`}>
                <h3 className="mb-3 font-mono text-sm text-accent">{`// ${s.group}`}</h3>
                <div className="flex flex-wrap gap-1.5">
                  {s.items.map((item) => (
                    <span key={item} className="rounded bg-bg px-2 py-1 text-xs text-ink/90 transition-colors hover:bg-accent/15 hover:text-accent">
                      {item}
                    </span>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-6 grid gap-4 sm:mt-8 sm:gap-5 md:grid-cols-2">
            {education.map((e, i) => (
              <Reveal key={e.degree} delay={i * 100} className={`${card} flex flex-col-reverse gap-2 p-5 sm:flex-row sm:items-start sm:justify-between sm:gap-4`}>
                <div>
                  <h3 className="font-semibold">{e.degree}</h3>
                  <p className="mt-1 text-sm text-muted">{e.school}</p>
                </div>
                <span className="font-mono text-sm text-accent2">{e.year}</span>
              </Reveal>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className={section}>
          <Reveal>
            <SectionTitle index="06">Contact</SectionTitle>
          </Reveal>
          <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
            <Reveal>
              <p className="text-[15px] leading-relaxed text-muted sm:text-base">
                I’m open to remote full stack roles, BigCommerce projects and SaaS work. Send a message and I’ll reply as
                soon as I can.
              </p>
              <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                {contacts.map((c) => (
                  <li key={c.icon} className="min-w-0">
                    <a
                      href={c.href}
                      target={c.href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="group flex min-w-0 items-center gap-3 text-sm text-muted transition-colors hover:text-accent"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-line bg-panel text-accent transition-all group-hover:-translate-y-0.5 group-hover:border-accent">
                        <Svg name={c.icon} />
                      </span>
                      <span className="truncate">{c.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
              <a
                href={profile.resume}
                download
                className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-md border border-accent/50 px-5 py-2.5 font-mono text-sm text-accent transition-all hover:-translate-y-0.5 hover:bg-accent/10 sm:w-auto"
              >
                <Svg name="down" /> Download resume (PDF)
              </a>
            </Reveal>
            <Reveal delay={120}>
              <ContactForm email={profile.email} />
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="border-t border-line py-8 text-center font-mono text-xs text-muted">
        <div className={container}>
          © {new Date().getFullYear()} {profile.name} · Built with Next.js & Tailwind CSS
        </div>
      </footer>
    </>
  );
}
