import SectionHeader from "../components/SectionHeader";
import Card from "../components/ui/Card";
import Badge from "../components/ui/Badge";
import { projects } from "../data/projects";

export default function Projects() {
  return (
    <div>
      <SectionHeader
        eyebrow="Projects"
        title="Things I’ve built"
        intro="Some of the projects I have created, mostly from participating in hackathons."
      />

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {projects.map((p) => (
          <Card key={p.title} className="hover:shadow transition">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-slate-100">
              {p.title}
            </h3>

            <p className="mt-2 text-gray-700 dark:text-slate-300">
              {p.description}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {p.tech.map((t) => (
                <Badge key={t}>{t}</Badge>
              ))}
            </div>

            <div className="mt-5">
              {p.link && p.link !== "#" ? (
                <a
                  href={p.link}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-blue-700 hover:underline dark:text-blue-400"
                >
                  View project
                </a>
              ) : (
                <span className="text-sm text-gray-400 dark:text-slate-500">
                  Write-up coming soon
                </span>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
