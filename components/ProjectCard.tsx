import type { Project } from "@/lib/projects";

function ArrowIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M7 17L17 7M17 7H8M17 7V16"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group flex flex-col rounded-xl border border-border bg-surface p-6 transition-colors hover:border-accent/50">
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-lg font-semibold text-white">{project.title}</h3>
        {project.demo && (
          <span className="shrink-0 rounded-full bg-accent/10 px-2.5 py-1 text-xs font-medium text-accent">
            Live
          </span>
        )}
      </div>

      <p className="mt-1 text-sm font-medium text-accent-2">{project.tagline}</p>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-400">
        {project.description}
      </p>

      <ul className="mt-4 space-y-1.5">
        {project.highlights.slice(0, 3).map((h) => (
          <li key={h} className="flex gap-2 text-sm text-gray-300">
            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
            {h}
          </li>
        ))}
      </ul>

      <div className="mt-5 flex flex-wrap gap-2">
        {project.stack.map((s) => (
          <span
            key={s}
            className="rounded-md border border-border bg-surface-2 px-2 py-1 text-xs text-gray-400"
          >
            {s}
          </span>
        ))}
      </div>

      <div className="mt-5 flex items-center gap-4 border-t border-border pt-4 text-sm">
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-gray-300 hover:text-white transition-colors"
          >
            Code <ArrowIcon />
          </a>
        )}
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-accent hover:text-white transition-colors"
          >
            Live demo <ArrowIcon />
          </a>
        )}
      </div>
    </article>
  );
}
