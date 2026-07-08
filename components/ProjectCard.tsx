import type { Project } from "@/lib/projects";
import { CAT_SLUG } from "@/lib/projects";
import Arrow from "./Arrow";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="card" data-cat={project.category} data-slug={CAT_SLUG[project.category]}>
      <div className="card-top">
        <span className="cat-pill">{project.category}</span>
        {project.demo && (
          <span className="live">
            <span className="live-dot" />
            Live
          </span>
        )}
      </div>

      <h3>{project.title}</h3>
      <p className="tagline">{project.tagline}</p>
      <p className="desc">{project.description}</p>

      <ul className="hi">
        {project.highlights.slice(0, 3).map((h) => (
          <li key={h}>
            <span className="dot" />
            {h}
          </li>
        ))}
      </ul>

      <div className="tags">
        {project.stack.map((s) => (
          <span key={s} className="tag">
            {s}
          </span>
        ))}
      </div>

      <div className="links">
        {project.github && (
          <a href={project.github} target="_blank" rel="noreferrer" className="lnk">
            Code <Arrow />
          </a>
        )}
        {project.demo && (
          <a href={project.demo} target="_blank" rel="noreferrer" className="lnk demo">
            Live demo <Arrow />
          </a>
        )}
      </div>
    </article>
  );
}
