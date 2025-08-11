// pages/Home.jsx
import About from "./About";
import Goals from "./Goals";
import Projects from "./Projects";
import Contact from "./Contact";

function Section({ id, children }) {
  return (
    <section id={id} className="min-h-screen px-6 py-12 scroll-mt-24">
      <div className="max-w-6xl mx-auto">{children}</div>
    </section>
  );
}

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex items-center px-6 pt-24 pb-12 scroll-mt-24 overflow-hidden"
    >
      {/* background layers behind content */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10
                   bg-[radial-gradient(ellipse_at_top,rgba(30,64,175,0.08),transparent_60%)]
                   dark:bg-[radial-gradient(ellipse_at_top,rgba(96,165,250,0.10),transparent_60%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10
                   bg-[linear-gradient(to_bottom,rgba(255,255,255,0.6),transparent_40%)]
                   dark:bg-[linear-gradient(to_bottom,rgba(2,6,23,0.4),transparent_40%)]"
      />

      <div className="relative z-10 max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        {/* Left: intro + CTAs */}
        <div>
          <div
            className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs
                          text-blue-700 border-blue-200 bg-blue-50
                          dark:text-blue-300 dark:border-slate-700 dark:bg-slate-800/60"
          >
            <span className="inline-block h-2 w-2 rounded-full bg-green-500" />
            Open to Winter and Summer 2026 internships
          </div>

          <h1
            className="mt-4 text-4xl md:text-6xl font-bold tracking-tight
                         text-gray-900 dark:text-slate-100"
          >
            Hi, I’m{" "}
            <span className="text-blue-700 dark:text-blue-400">Carson</span>.
          </h1>

          <p className="mt-4 text-lg md:text-xl text-gray-700 dark:text-slate-300 max-w-prose">
            CS @ York.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-5 py-3 text-white font-semibold
                         hover:bg-blue-700 transition"
            >
              See my projects
            </a>
            <a
              href="/Carson_Hom_Resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-lg border px-5 py-3 font-semibold
                         text-blue-700 border-blue-200 hover:bg-blue-50
                         dark:text-slate-200 dark:border-slate-700 dark:hover:bg-slate-800 transition"
            >
              Download Resume
            </a>
          </div>
        </div>

        {/* Right: featured project teaser */}
        <div className="relative">
          <div
            className="absolute -inset-6 bg-gradient-to-tr from-blue-100 via-transparent to-transparent rounded-3xl blur-2xl
                          dark:from-blue-900/30"
          />
          <article
            className="relative rounded-2xl border bg-white/80 dark:bg-slate-800/70 backdrop-blur p-6 shadow-sm
                              border-slate-200/60 dark:border-slate-700"
          >
            <div className="text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400">
              Most recent project
            </div>
            <h3 className="mt-1 text-2xl font-semibold text-gray-900 dark:text-slate-100">
              IOGarden
            </h3>
            <p className="mt-2 text-gray-700 dark:text-slate-300">
              Geospatial, AI-assisted gardening app: identify plants from photos
              and get a local, weather-aware care plan.
            </p>
            <ul className="mt-4 flex flex-wrap gap-2 text-xs">
              <li className="rounded bg-gray-100 dark:bg-slate-700/60 px-2 py-1 text-gray-700 dark:text-slate-200">
                React
              </li>
              <li className="rounded bg-gray-100 dark:bg-slate-700/60 px-2 py-1 text-gray-700 dark:text-slate-200">
                Flask
              </li>
              <li className="rounded bg-gray-100 dark:bg-slate-700/60 px-2 py-1 text-gray-700 dark:text-slate-200">
                MongoDB (GeoJSON)
              </li>
              <li className="rounded bg-gray-100 dark:bg-slate-700/60 px-2 py-1 text-gray-700 dark:text-slate-200">
                Gemini
              </li>
            </ul>
            <div className="mt-5 flex gap-3">
              <a
                href="#projects"
                className="text-blue-700 dark:text-blue-400 font-medium hover:underline"
              >
                View project
              </a>
              <span aria-hidden className="text-gray-300 dark:text-slate-600">
                •
              </span>
              <a
                href="https://github.com/your/repo"
                className="text-blue-700 dark:text-blue-400 font-medium hover:underline"
              >
                GitHub
              </a>
            </div>
          </article>
        </div>
      </div>

      {/* scroll cue */}
      <a
        href="#about"
        className="absolute left-1/2 -translate-x-1/2 bottom-6 text-gray-400 hover:text-gray-600 dark:text-slate-500 dark:hover:text-slate-300"
        aria-label="Scroll to About"
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M12 5v14m0 0l-6-6m6 6l6-6"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </a>
    </section>
  );
}

export default function Home() {
  return (
    <main className="scroll-smooth">
      <Hero />
      <Section id="about">
        <About />
      </Section>
      <Section id="goals">
        <Goals />
      </Section>
      <Section id="projects">
        <Projects />
      </Section>
      <Section id="contact">
        <Contact />
      </Section>
    </main>
  );
}
