import SectionHeader from "../components/SectionHeader";
import Card from "../components/ui/Card";
import Badge from "../components/ui/Badge";
import { projects } from "../data/projects";

function ProjectVisual({ image, imageAlt, label, title }) {
  if (image) {
    return (
      <img
        src={image}
        alt={imageAlt || `Screenshot or visual representation of ${title}`}
        className="aspect-video w-full rounded-lg border border-slate-200 object-cover dark:border-slate-700"
      />
    );
  }

  return (
    <div className="flex aspect-video items-center justify-center rounded-lg border border-slate-200 bg-slate-100 p-5 text-center dark:border-slate-700 dark:bg-slate-950">
      <div>
        <div className="text-xs font-semibold uppercase tracking-wide text-blue-700 dark:text-blue-300">
          Digital representation
        </div>
        <div className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">
          {label}
        </div>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Visual summary for {title}
        </p>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <div>
      <SectionHeader
        eyebrow="Projects"
        title="Technical projects and reflections"
        intro="These projects show how I apply software development, data, AI tooling, and accessibility thinking to practical problems. Each project includes context, tools, my role, outcomes, and a reflection on what I learned."
      />

      <div className="mt-10 grid gap-6">
        {projects.map((project) => (
          <Card key={project.title}>
            <div className="grid min-w-0 gap-6 lg:grid-cols-[0.85fr_1.15fr]">
              <ProjectVisual
                image={project.image}
                imageAlt={project.imageAlt}
                label={project.visualLabel}
                title={project.title}
              />

              <div className="min-w-0">
                <h3 className="text-2xl font-semibold text-gray-950 dark:text-white">
                  {project.title}
                </h3>
                <p className="mt-3 leading-relaxed text-gray-700 dark:text-slate-300">
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tools.map((tool) => (
                    <Badge key={tool}>{tool}</Badge>
                  ))}
                </div>

                <dl className="mt-5 grid min-w-0 gap-x-6 gap-y-4 text-sm text-gray-700 dark:text-slate-300 md:grid-cols-2">
                  <div className="min-w-0">
                    <dt className="font-semibold text-gray-950 dark:text-white">
                      Skills
                    </dt>
                    <dd className="mt-1 break-words leading-snug">
                      {project.skills.join(", ")}
                    </dd>
                  </div>
                  <div className="min-w-0">
                    <dt className="font-semibold text-gray-950 dark:text-white">
                      My role
                    </dt>
                    <dd className="mt-1 break-words leading-snug">
                      {project.role}
                    </dd>
                  </div>
                  <div className="min-w-0">
                    <dt className="font-semibold text-gray-950 dark:text-white">
                      Outcome
                    </dt>
                    <dd className="mt-1 break-words leading-snug">
                      {project.outcome}
                    </dd>
                  </div>
                  <div className="min-w-0">
                    <dt className="font-semibold text-gray-950 dark:text-white">
                      Reflection
                    </dt>
                    <dd className="mt-1 break-words leading-snug">
                      {project.reflection}
                    </dd>
                  </div>
                </dl>

                <div className="mt-5 flex flex-wrap gap-3">
                  {project.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center rounded-lg border border-blue-200 px-4 py-2 text-sm font-semibold text-blue-800 transition hover:bg-blue-50 dark:border-slate-700 dark:text-blue-300 dark:hover:bg-slate-800"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
