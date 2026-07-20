import SectionHeader from "../components/SectionHeader";
import Card from "../components/ui/Card";

const skillGroups = [
  "React",
  "JavaScript",
  "TypeScript",
  "Python",
  "Flask",
  "Express",
  "MongoDB",
  "Azure Functions",
  "Power Automate",
  "Technical writing",
];

export default function About() {
  return (
    <div>
      <SectionHeader
        eyebrow="About"
        title="Introduction and co-op learning"
        intro="I am Carson Hom, a Computer Science student at York University focused on building useful software, understanding systems, and communicating technical ideas clearly."
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_0.95fr]">
        <div className="space-y-6">
          <Card>
            <h3 className="text-xl font-semibold text-gray-950 dark:text-white">
              What I value in Computer Science
            </h3>
            <p className="mt-3 text-gray-700 dark:text-slate-300">
              I enjoy that computer science combines logic, creativity, and
              practical problem solving. My program has helped me build a
              stronger foundation in algorithms, software design, embedded
              systems, and the habits needed to break complex problems into
              working solutions.
            </p>
          </Card>

          <Card>
            <h3 className="text-xl font-semibold text-gray-950 dark:text-white">
              Most rewarding co-op learning experience
            </h3>
            <p className="mt-3 text-gray-700 dark:text-slate-300">
              My most rewarding learning experience has been applying software
              and data skills to real operational problems. At Call2Recycle
              Canada, I worked with logistics data, optimization modeling, and
              automation concepts to support better planning. That experience
              showed me how technical work creates value when it is connected to
              a real user need.
            </p>
          </Card>
        </div>

        <Card>
          <h3 className="text-xl font-semibold text-gray-950 dark:text-white">
            About Me Video
          </h3>
          <p className="mt-2 text-gray-700 dark:text-slate-300">
            This updated video summarizes my current skills, experience, and
            career direction for the ePortfolio assignment.
          </p>
          <div className="mt-4 aspect-video overflow-hidden rounded-lg border border-slate-200 bg-slate-100 dark:border-slate-700 dark:bg-slate-950">
            <iframe
              className="h-full w-full"
              src="https://www.youtube.com/embed/VkFXHYGHZ4E"
              title="About Me video for Carson Hom"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </Card>
      </div>

      <Card className="mt-6">
        <h3 className="text-xl font-semibold text-gray-950 dark:text-white">
          Skills and competencies
        </h3>
        <div className="mt-4 flex flex-wrap gap-2">
          {skillGroups.map((skill) => (
            <span
              key={skill}
              className="rounded-md bg-slate-100 px-3 py-1 text-sm text-slate-700 dark:bg-slate-700/60 dark:text-slate-100"
            >
              {skill}
            </span>
          ))}
        </div>
      </Card>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <Card>
          <h3 className="text-xl font-semibold text-gray-950 dark:text-white">
            Experience
          </h3>
          <ol className="mt-4 space-y-6">
            <li className="relative pl-6">
              <span className="absolute left-0 top-2 h-3 w-3 rounded-full bg-blue-700" />
              <div className="text-sm text-gray-500 dark:text-slate-400">
                2025-Present
              </div>
              <div className="font-medium text-gray-950 dark:text-white">
                Operations Assistant, Call2Recycle Canada
              </div>
              <p className="mt-1 text-gray-700 dark:text-slate-300">
                Built a Python and PuLP optimization model for routing and cost
                planning, explored Azure Functions and Power Automate for proof
                of concept automation, and structured large logistics datasets
                for analysis.
              </p>
            </li>
            <li className="relative pl-6">
              <span className="absolute left-0 top-2 h-3 w-3 rounded-full bg-blue-700" />
              <div className="text-sm text-gray-500 dark:text-slate-400">
                Fall 2025
              </div>
              <div className="font-medium text-gray-950 dark:text-white">
                Technical Writer Intern, Tecsys
              </div>
              <p className="mt-1 text-gray-700 dark:text-slate-300">
                Focused on documentation quality, structured technical content,
                and automated documentation testing concepts using Schematron
                and Oxygen XML.
              </p>
            </li>
          </ol>
        </Card>

        <Card>
          <h3 className="text-xl font-semibold text-gray-950 dark:text-white">
            Education and career goal
          </h3>
          <p className="mt-3 text-gray-700 dark:text-slate-300">
            <strong>York University</strong>, BSc Computer Science
            (2022-2026).
          </p>
          <p className="mt-3 text-gray-700 dark:text-slate-300">
            My career goal is to become a full-stack software engineer who can
            build reliable products, work across frontend and backend systems,
            and communicate technical decisions clearly with teammates and
            users.
          </p>
        </Card>
      </div>
    </div>
  );
}
