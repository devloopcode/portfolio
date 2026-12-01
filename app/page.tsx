import { EDUCATION, JOBS, LINKS, PROJECTS, STACK, STATS } from "@/components/portfolio/data";

function SectionLabel({ index, label }: { index: string; label: string }) {
  return (
    <div className="font-mono text-[13px] text-accent">
      {index} / {label}
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-bg text-fg">
      <header className="border-b border-line">
        <nav className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-4 py-5 sm:px-8">
          <a href="#top" className="font-mono text-[15px] font-medium">
            mohamed<span className="text-accent">.ml</span>
          </a>
          <div className="flex flex-wrap gap-5 text-sm sm:gap-7">
            <a href="#work" className="text-muted">Work</a>
            <a href="#experience" className="text-muted">Experience</a>
            <a href="#stack" className="text-muted">Stack</a>
            <a href="#contact" className="text-muted">Contact</a>
          </div>
          <a href="#contact" className="btn-primary text-sm">
            Hire me
          </a>
        </nav>
      </header>

      <main id="main-content">
        <section
          id="top"
          className="mx-auto flex max-w-[1200px] flex-col gap-7 px-4 pt-20 pb-20 sm:px-8 sm:pt-[120px] sm:pb-[100px]"
        >
          <div className="flex items-center gap-2.5 font-mono text-[13px] text-accent">
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            Open to ML engineering roles &amp; internships · Casablanca
          </div>
          <h1 className="m-0 max-w-[1000px] font-display text-[clamp(44px,7vw,88px)] leading-[1.02] font-semibold tracking-[-0.03em]">
            Machine learning engineer who ships models{" "}
            <span className="text-faint">all the way to production.</span>
          </h1>
          <p className="m-0 max-w-[680px] text-lg leading-relaxed text-muted sm:text-xl">
            I&apos;m Mohamed Idbenouakrim. After 4 years as a full stack engineer — React frontends,
            FastAPI and NestJS backends, gRPC microservices — I&apos;m completing a Master&apos;s in
            Information Systems &amp; Data Science at ENSAM Casablanca, building end-to-end ML
            solutions from modelling to containerised deployment and production monitoring.
          </p>
          <div className="flex flex-wrap gap-3.5 pt-2">
            <a href="#work" className="btn-primary text-[15px]">
              View selected work
            </a>
            <a href={LINKS.resume} download className="btn-outline text-[15px]">
              Download résumé
            </a>
          </div>
        </section>

        <section className="border-y border-line bg-bg-2">
          <div className="mx-auto grid max-w-[1200px] grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-8 px-4 py-10 sm:px-8">
            {STATS.map((s) => (
              <div key={s.label} className="flex flex-col gap-1.5">
                <div className="font-display text-4xl font-semibold">{s.value}</div>
                <div className="text-sm text-muted">{s.label}</div>
              </div>
            ))}
          </div>
        </section>

        <section id="work" className="section">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-col gap-3">
              <SectionLabel index="01" label="Selected work" />
              <h2 className="section-title">What I&apos;ve built</h2>
            </div>
            <a href={LINKS.github} target="_blank" rel="noreferrer" className="text-[15px] text-muted">
              All projects on GitHub →
            </a>
          </div>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(340px,100%),1fr))] gap-6">
            {PROJECTS.map((p) => (
              <article
                key={p.title}
                className="flex flex-col gap-[18px] rounded-2xl border border-line bg-card p-6 sm:p-8"
              >
                <div className="flex items-center justify-between gap-3 font-mono text-xs">
                  <span className="rounded-md border border-line-2 px-2.5 py-1.5 text-accent">{p.tag}</span>
                  <span className="text-dim">{p.where}</span>
                </div>
                <h3 className="m-0 font-display text-[26px] font-semibold tracking-[-0.01em]">{p.title}</h3>
                <p className="m-0 leading-relaxed text-muted">{p.desc}</p>
                <div className="rounded-[10px] bg-bg px-4 py-3.5 font-mono text-sm">{p.result}</div>
                <div className="font-mono text-[13px] text-dim">{p.stack}</div>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="section">
          <div className="flex flex-col gap-3">
            <SectionLabel index="02" label="Experience" />
            <h2 className="section-title">From full stack to ML</h2>
          </div>
          <div className="flex flex-col border-t border-line">
            {JOBS.map((j) => (
              <div key={j.dates} className="flex flex-wrap gap-6 border-b border-line py-8">
                <div className="flex-[0_0_200px] pt-1 font-mono text-sm text-dim">{j.dates}</div>
                <div className="flex min-w-0 flex-[999_1_480px] flex-col gap-2.5">
                  <div className="font-display text-2xl font-semibold">
                    {j.role} <span className="font-medium text-dim">· {j.company}</span>
                  </div>
                  <p className="m-0 max-w-[720px] leading-relaxed text-muted">{j.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <h3 className="m-0 pt-6 font-display text-[28px] font-semibold">Education</h3>
          <div className="flex flex-col border-t border-line">
            {EDUCATION.map((e) => (
              <div key={e.title} className="flex flex-wrap gap-6 border-b border-line py-6">
                <div className="flex-[0_0_200px] pt-[3px] font-mono text-sm text-dim">{e.dates}</div>
                <div className="flex min-w-0 flex-[999_1_480px] flex-col gap-1.5">
                  <div className="font-display text-xl font-semibold">
                    {e.title} <span className="font-medium text-dim">· {e.school}</span>
                  </div>
                  <p className="m-0 max-w-[720px] text-[15px] leading-relaxed text-muted">{e.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="stack" className="section">
          <div className="flex flex-col gap-3">
            <SectionLabel index="03" label="Stack" />
            <h2 className="section-title">Tools I work with</h2>
          </div>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-6">
            {STACK.map((s) => (
              <div key={s.group} className="flex flex-col gap-[18px] rounded-2xl border border-line p-7">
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

        <section id="contact" className="mx-auto max-w-[1200px] px-4 py-20 sm:px-8 sm:py-[120px]">
          <div className="flex flex-col items-start gap-6 rounded-3xl border border-line bg-card px-6 py-12 sm:px-12 sm:py-16">
            <SectionLabel index="04" label="Contact" />
            <h2 className="m-0 max-w-[820px] font-display text-[clamp(36px,5vw,64px)] leading-[1.05] font-semibold tracking-[-0.02em]">
              Have a model that needs to reach real users? Let&apos;s talk.
            </h2>
            <a
              href={`mailto:${LINKS.email}`}
              className="font-mono text-base break-all text-accent sm:text-xl"
            >
              {LINKS.email}
            </a>
            <div className="flex flex-wrap gap-3 pt-2">
              <a href={LINKS.github} target="_blank" rel="noreferrer" className="btn-outline text-[15px] font-medium">
                GitHub
              </a>
              <a href={LINKS.linkedin} target="_blank" rel="noreferrer" className="btn-outline text-[15px] font-medium">
                LinkedIn
              </a>
              <a href={LINKS.phoneHref} className="btn-outline text-[15px] font-medium">
                {LINKS.phone}
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-[1200px] flex-wrap justify-between gap-3 px-4 py-7 font-mono text-[13px] text-dim sm:px-8">
          <span>© 2026 Mohamed Idbenouakrim</span>
          <span>Built with care, deployed with CI.</span>
        </div>
      </footer>
    </div>
  );
}
