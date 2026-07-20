import About from "./About";
import Projects from "./Projects";
import Contact from "./Contact";
import Card from "../components/ui/Card";

function Section({ id, children, className = "" }) {
  return (
    <section id={id} className={`px-6 py-16 scroll-mt-24 ${className}`}>
      <div className="max-w-6xl mx-auto">{children}</div>
    </section>
  );
}

function Hero() {
  return (
    <section
      id="home"
      className="relative px-6 pt-24 pb-16 scroll-mt-24 overflow-hidden"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(135deg,rgba(219,234,254,0.9),rgba(248,250,252,0.95)_42%,rgba(220,252,231,0.55))] dark:bg-[linear-gradient(135deg,rgba(15,23,42,1),rgba(30,41,59,0.96)_48%,rgba(20,83,45,0.45))]"
      />

      <div className="relative z-10 max-w-6xl mx-auto grid gap-10 lg:grid-cols-[1.15fr_0.85fr] items-center">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-1 text-xs font-medium text-blue-800 dark:border-slate-700 dark:bg-slate-900/70 dark:text-blue-300">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Open to 2026 co-op and internship roles
          </div>

          <h1 className="mt-5 text-4xl font-bold tracking-tight text-gray-950 dark:text-slate-100 md:text-6xl">
            Carson Hom
          </h1>

          <p className="mt-4 max-w-2xl text-xl text-gray-700 dark:text-slate-300">
            Computer Science student at York University building practical
            software across full-stack apps, data tools, and AI-assisted
            workflows.
          </p>

          <div className="mt-6 grid gap-4 text-sm text-gray-700 dark:text-slate-300 sm:grid-cols-3">
            <div className="rounded-lg border border-slate-200 bg-white/75 p-4 dark:border-slate-700 dark:bg-slate-900/60">
              <div className="font-semibold text-gray-950 dark:text-white">
                Program
              </div>
              <p className="mt-1">BSc Computer Science, York University</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white/75 p-4 dark:border-slate-700 dark:bg-slate-900/60">
              <div className="font-semibold text-gray-950 dark:text-white">
                Co-op growth
              </div>
              <p className="mt-1">
                Turning operational problems into data-backed tools.
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white/75 p-4 dark:border-slate-700 dark:bg-slate-900/60">
              <div className="font-semibold text-gray-950 dark:text-white">
                Career goal
              </div>
              <p className="mt-1">
                Grow into a full-stack software engineer.
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white transition hover:bg-blue-800"
            >
              View projects
            </a>
            <a
              href="/Carson_Hom_Resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-lg border border-blue-200 bg-white/70 px-5 py-3 font-semibold text-blue-800 transition hover:bg-blue-50 dark:border-slate-700 dark:bg-slate-900/50 dark:text-slate-100 dark:hover:bg-slate-800"
            >
              Download resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white/70 px-5 py-3 font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900/50 dark:text-slate-100 dark:hover:bg-slate-800"
            >
              Contact me
            </a>
          </div>
        </div>

        <div className="justify-self-center lg:justify-self-end">
          <div className="rounded-lg border border-slate-200 bg-white p-3 shadow-sm dark:border-slate-700 dark:bg-slate-900">
            <img
              src="/Profile_picture.jpg"
              alt="Professional portrait of Carson Hom"
              className="aspect-[4/5] w-72 rounded-md object-cover sm:w-80"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function ResumeSection() {
  return (
    <div>
      <div className="mb-8">
        <div className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-medium text-blue-800 dark:border-slate-700 dark:bg-slate-800/70 dark:text-blue-300">
          Resume
        </div>
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-gray-950 dark:text-slate-100 md:text-5xl">
          Updated resume
        </h2>
        <p className="mt-4 max-w-3xl text-lg text-gray-700 dark:text-slate-300">
          My downloadable resume summarizes my education, technical skills,
          co-op experience, and project work. It excludes home address and other
          sensitive personal information.
        </p>
      </div>

      <Card className="grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <h3 className="text-xl font-semibold text-gray-950 dark:text-white">
            Carson Hom Resume
          </h3>
          <p className="mt-2 text-gray-700 dark:text-slate-300">
            Best for recruiters and co-op reviewers who want a concise PDF copy
            of my background.
          </p>
        </div>
        <a
          href="/Carson_Hom_Resume.pdf"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white transition hover:bg-blue-800"
        >
          Open resume PDF
        </a>
      </Card>
    </div>
  );
}

export default function Home() {
  return (
    <main className="scroll-smooth">
      <Hero />
      <Section id="about">
        <About />
      </Section>
      <Section id="resume" className="bg-white/55 dark:bg-slate-900/45">
        <ResumeSection />
      </Section>
      <Section id="projects">
        <Projects />
      </Section>
      <Section id="contact" className="bg-white/55 dark:bg-slate-900/45">
        <Contact />
      </Section>
    </main>
  );
}
