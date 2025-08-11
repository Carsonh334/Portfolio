// pages/About.jsx
import SectionHeader from "../components/SectionHeader";
import Card from "../components/ui/Card";

export default function About() {
  return (
    <div>
      <SectionHeader
        eyebrow="About"
        title="Who I am"
        intro="I’m Carson, a fourth year CS student at York University. I have a interest in software engineering, data science, and learning/understanding how things work."
      />

      {/* lean tech snapshot (no box) */}
      <div className="mt-4 flex flex-wrap gap-2">
        {[
          "React",
          "Tailwind",
          "Flask/Express",
          "MongoDB (GeoJSON)",
          "LLM tooling",
        ].map((t) => (
          <span
            key={t}
            className="rounded bg-gray-100 px-2 py-1 text-xs text-gray-700
                       dark:bg-slate-700/60 dark:text-slate-200"
          >
            {t}
          </span>
        ))}
      </div>

      {/* Experience */}
      <Card className="mt-10">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-slate-100">
          Experience
        </h3>
        <ol className="mt-4 space-y-6">
          <li className="relative pl-6">
            <span className="absolute left-0 top-2 h-3 w-3 rounded-full bg-blue-600" />
            <div className="text-sm text-gray-500 dark:text-slate-400">
              2025–Present
            </div>
            <div className="font-medium text-gray-900 dark:text-slate-100">
              Operations Assistant — Call2Recycle Canada
            </div>
            <p className="text-gray-700 dark:text-slate-300">
              Built a Python + PuLP optimization model for routing/costs;
              deployed a proof of concept with Azure Functions and Power
              Automate; structured 14k+ customer logistics data for planning.
            </p>
          </li>
          <li className="relative pl-6">
            <span className="absolute left-0 top-2 h-3 w-3 rounded-full bg-blue-600" />
            <div className="text-sm text-gray-500 dark:text-slate-400">
              Fall 2025
            </div>
            <div className="font-medium text-gray-900 dark:text-slate-100">
              Incoming Technical Writer Intern — Tecsys
            </div>
            <p className="text-gray-700 dark:text-slate-300">
              Will develop automated documentation tests with Schematron in
              Oxygen XML and improve docs reliability.
            </p>
          </li>
        </ol>
      </Card>

      {/* Education */}
      <Card className="mt-6">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-slate-100">
          Education
        </h3>
        <p className="mt-2 text-gray-700 dark:text-slate-300">
          <strong>York University</strong> — BSc Computer Science (2022–2026)
        </p>
        <p className="text-sm text-gray-500 dark:text-slate-400 mt-1">
          Relevant: Algorithms, Embedded Systems, Software Design
        </p>
      </Card>

      {/* Actions */}
      <div className="mt-8 flex flex-wrap items-center gap-4">
        <a
          href="/Carson_Hom_Resume.pdf"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-5 py-3 text-white font-semibold
                     hover:bg-blue-700 transition"
        >
          Download resume
        </a>
        <div className="flex items-center gap-4 text-gray-600 dark:text-gray-300">
          <a
            href="https://github.com/Carsonh334"
            className="hover:text-blue-600 dark:hover:text-blue-400"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <span className="text-gray-300 dark:text-slate-600">•</span>
          <a
            href="https://linkedin.com/in/carson-hom"
            className="hover:text-blue-600 dark:hover:text-blue-400"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </div>
  );
}
