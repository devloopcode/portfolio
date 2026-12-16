import type { CSSProperties } from "react";
import { EDUCATION, JOBS, LINKS, PROJECTS, STACK, STATS } from "@/components/portfolio/data";
import NeuralNet from "@/components/portfolio/NeuralNet";
import RevealOnScroll from "@/components/portfolio/RevealOnScroll";

/** Stagger index for hero entrance / scroll reveals. */
const delay = (i: number) => ({ "--i": i }) as CSSProperties;

function SectionLabel({ index, label }: { index: string; label: string }) {
  return (
    <div className="font-mono text-[13px] text-accent">
      {index} / {label}
    </div>
  );
}

const NAV = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#stack", label: "Stack" },
  { href: "#contact", label: "Contact" },
];

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-clip bg-bg text-fg">
      <RevealOnScroll />

      <header className="sticky top-0 z-50 border-b border-line bg-bg/80 backdrop-blur-md">
        <nav className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-3 sm:px-8 sm:py-5">
          <a href="#top" className="font-mono text-[15px] font-medium">
            mohamed<span className="text-accent">.ml</span>
          </a>
          <div className="order-last -mx-2 flex w-full gap-1 overflow-x-auto text-sm sm:order-none sm:mx-0 sm:w-auto sm:gap-7">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} className="nav-link shrink-0 px-2 py-2.5 text-muted sm:px-0">
                {n.label}
              </a>
            ))}
          </div>
          <a href="#contact" className="btn-primary text-sm">
            Hire me
          </a>
        </nav>
      </header>

      <main id="main-content">
        <div className="relative">
          <div
            aria-hidden="true"
            className="hero-net pointer-events-none absolute inset-y-0 right-0 w-full md:w-[58%]"
          >
            <NeuralNet className="h-full w-full" />
          </div>

          <section
            id="top"
            className="hero-in relative mx-auto flex max-w-[1200px] flex-col gap-6 px-4 pt-16 pb-16 sm:gap-7 sm:px-8 sm:pt-[120px] sm:pb-[100px]"
          >
            <div style={delay(0)} className="flex items-center gap-2.5 font-mono text-xs text-accent sm:text-[13px]">
              <span className="status-dot relative h-2 w-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
              Open to ML engineering roles &amp; internships · Casablanca
            </div>
            <h1
              style={delay(1)}
              className="m-0 max-w-[1000px] font-display text-[clamp(38px,7vw,88px)] leading-[1.04] font-semibold tracking-[-0.03em] text-balance"
            >
              Machine learning engineer who ships models{" "}
              <span className="text-faint">all the way to production.</span>
            </h1>
            <p style={delay(2)} className="m-0 max-w-[680px] text-base leading-relaxed text-muted sm:text-xl">
              I&apos;m Mohamed Idbenouakrim. After 4 years as a full stack engineer — React frontends,
              FastAPI and NestJS backends, gRPC microservices — I&apos;m completing a Master&apos;s in
              Information Systems &amp; Data Science at ENSAM Casablanca, building end-to-end ML
              solutions from modelling to containerised deployment and production monitoring.
            </p>
            <div style={delay(3)} className="flex flex-col gap-3 pt-2 min-[420px]:flex-row min-[420px]:flex-wrap">
              <a href="#work" className="btn-primary justify-center text-[15px]">
                View selected work
              </a>
              <a href={LINKS.resume} download className="btn-outline justify-center bg-bg/60 text-[15px]">
                Download résumé
              </a>
            </div>
          </section>
        </div>

        <section className="relative border-y border-line bg-bg-2">
          <div className="mx-auto grid max-w-[1200px] grid-cols-2 gap-6 px-4 py-8 sm:gap-8 sm:px-8 sm:py-10 lg:grid-cols-4">
            {STATS.map((s, i) => (
              <div key={s.label} data-reveal style={delay(i)} className="flex min-w-0 flex-col gap-1.5">
                <div className="font-display text-[clamp(24px,5vw,36px)] font-semibold">{s.value}</div>
                <div className="text-[13px] text-muted sm:text-sm">{s.label}</div>
              </div>
            ))}
          </div>
        </section>

        <section id="work" className="section">
          <div data-reveal className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-col gap-3">
              <SectionLabel index="01" label="Selected work" />
              <h2 className="section-title">What I&apos;ve built</h2>
            </div>
            <a href={LINKS.github} target="_blank" rel="noreferrer" className="text-[15px] text-muted">
              All projects on GitHub →
            </a>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2">
            {PROJECTS.map((p, i) => (
              <article
                key={p.title}
                data-reveal
                style={delay(i % 2)}
                className={`card flex flex-col gap-4 rounded-2xl border border-line bg-card p-5 sm:gap-[18px] sm:p-8 ${
                  p.metrics ? "md:col-span-2 md:grid md:grid-cols-[1.4fr_1fr] md:gap-x-10" : ""
                }`}
              >
                <div className="flex flex-col gap-4 sm:gap-[18px]">
                  <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
                    <span className="rounded-md border border-line-2 px-2.5 py-1.5 text-accent">{p.tag}</span>
                    <span className="text-dim">{p.where}</span>
                  </div>
                  <h3 className="m-0 font-display text-[22px] font-semibold tracking-[-0.01em] sm:text-[26px]">
                    {p.link ? (
                      <a href={p.link} target="_blank" rel="noreferrer">
                        {p.title}
                      </a>
                    ) : (
                      p.title
                    )}
                  </h3>
                  <p className="m-0 text-[15px] leading-relaxed text-muted sm:text-base">{p.desc}</p>
                  {!p.metrics && (
                    <div className="rounded-[10px] bg-bg px-4 py-3.5 font-mono text-[13px] sm:text-sm">{p.result}</div>
                  )}
                </div>
                <div className={`mt-auto flex flex-col gap-4 sm:gap-[18px] ${p.metrics ? "md:mt-0 md:justify-end" : ""}`}>
                  {p.metrics && (
                    <>
                      <dl className="m-0 grid grid-cols-3 gap-2 sm:gap-3">
                        {p.metrics.map((m) => (
                          <div key={m.label} className="flex min-w-0 flex-col-reverse justify-end gap-1 rounded-[10px] bg-bg px-3 py-3 sm:px-4 sm:py-4">
                            <dt className="text-xs leading-snug text-muted">{m.label}</dt>
                            <dd className="m-0 font-display text-xl font-semibold text-accent sm:text-[28px]">{m.value}</dd>
                          </div>
                        ))}
                      </dl>
                      <div className="rounded-[10px] bg-bg px-4 py-3.5 font-mono text-[13px] sm:text-sm">{p.result}</div>
                    </>
                  )}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="font-mono text-xs text-dim sm:text-[13px]">{p.stack}</div>
                    {p.link && (
                      <a href={p.link} target="_blank" rel="noreferrer" className="text-sm text-muted">
                        View on GitHub →
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="section">
          <div data-reveal className="flex flex-col gap-3">
            <SectionLabel index="02" label="Experience" />
            <h2 className="section-title">From full stack to ML</h2>
          </div>
          <div className="flex flex-col border-t border-line">
            {JOBS.map((j) => (
              <div key={j.dates} data-reveal className="flex flex-col gap-2 border-b border-line py-6 sm:flex-row sm:gap-6 sm:py-8">
                <div className="shrink-0 font-mono text-[13px] text-dim sm:w-[200px] sm:pt-1 sm:text-sm">{j.dates}</div>
                <div className="flex min-w-0 flex-1 flex-col gap-2.5">
                  <div className="font-display text-xl font-semibold sm:text-2xl">
                    {j.role} <span className="font-medium text-dim">· {j.company}</span>
                  </div>
                  <p className="m-0 max-w-[720px] text-[15px] leading-relaxed text-muted sm:text-base">{j.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <h3 data-reveal className="m-0 pt-4 font-display text-2xl font-semibold sm:pt-6 sm:text-[28px]">
            Education
          </h3>
          <div className="flex flex-col border-t border-line">
            {EDUCATION.map((e) => (
              <div key={e.title} data-reveal className="flex flex-col gap-2 border-b border-line py-5 sm:flex-row sm:gap-6 sm:py-6">
                <div className="shrink-0 font-mono text-[13px] text-dim sm:w-[200px] sm:pt-[3px] sm:text-sm">{e.dates}</div>
                <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                  <div className="font-display text-lg font-semibold sm:text-xl">
                    {e.title} <span className="font-medium text-dim">· {e.school}</span>
                  </div>
                  <p className="m-0 max-w-[720px] text-[15px] leading-relaxed text-muted">{e.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="stack" className="section">
          <div data-reveal className="flex flex-col gap-3">
            <SectionLabel index="03" label="Stack" />
            <h2 className="section-title">Tools I work with</h2>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
            {STACK.map((s, i) => (
              <div
                key={s.group}
                data-reveal
                style={delay(i)}
                className="card flex flex-col gap-4 rounded-2xl border border-line p-5 sm:gap-[18px] sm:p-7 sm:first:col-span-2"
              >
                <div className="font-display text-xl font-semibold">{s.group}</div>
                <div className="flex flex-wrap gap-2">
                  {s.items.map((t) => (
                    <span key={t} className="rounded-md bg-chip px-[11px] py-[7px] text-[13px] text-chip-fg">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-[1200px] px-4 py-16 sm:px-8 sm:py-[120px]">
          <div
            data-reveal
            className="contact-card relative flex flex-col items-start gap-5 overflow-hidden rounded-3xl border border-line bg-card px-5 py-10 sm:gap-6 sm:px-12 sm:py-16"
          >
            <SectionLabel index="04" label="Contact" />
            <h2 className="m-0 max-w-[820px] font-display text-[clamp(30px,5vw,64px)] leading-[1.05] font-semibold tracking-[-0.02em] text-balance">
              Have a model that needs to reach real users? Let&apos;s talk.
            </h2>
            <a href={`mailto:${LINKS.email}`} className="font-mono text-[15px] break-all text-accent sm:text-xl">
              {LINKS.email}
            </a>
            <div className="flex w-full flex-col gap-3 pt-2 min-[420px]:w-auto min-[420px]:flex-row min-[420px]:flex-wrap">
              <a href={LINKS.github} target="_blank" rel="noreferrer" className="btn-outline justify-center text-[15px] font-medium">
                GitHub
              </a>
              <a href={LINKS.linkedin} target="_blank" rel="noreferrer" className="btn-outline justify-center text-[15px] font-medium">
                LinkedIn
              </a>
              <a href={LINKS.phoneHref} className="btn-outline justify-center text-[15px] font-medium">
                {LINKS.phone}
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-2 px-4 py-7 font-mono text-xs text-dim sm:flex-row sm:justify-between sm:px-8 sm:text-[13px]">
          <span>© 2026 Mohamed Idbenouakrim</span>
          <span>Built with care, deployed with CI.</span>
        </div>
      </footer>
    </div>
  );
}
