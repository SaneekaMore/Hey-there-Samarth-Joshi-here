
import { ArrowUpRight } from "lucide-react";
import HoverPreview from "./HoverPreview";

export default function ProjectRow({ project, onOpen }) {
  return (
    <button
      type="button"
      className={`project-row project-theme-${project.theme}`}
      onClick={() => onOpen(project)}
      aria-label={`View project: ${project.brand}`}
    >
      <span className="project-card-header">
        <span className="project-number">
          FILE / {project.number}
        </span>

        <span className="project-category">
          {project.category}
        </span>
      </span>

      <span
        className="project-artwork"
        aria-hidden="true"
      >
        <span className="artwork-grid" />

        <span className="artwork-index">
          FIG. {project.number}
        </span>

        <HoverPreview project={project} />

        <span className="artwork-caption">
          {project.hoverLabel}
        </span>
      </span>

      <span className="project-main">
        <span className="project-meta">
          <span className="project-dot" />
          {project.type}
        </span>

        <span className="project-brand">
          {project.brand}
          <span className="project-period">.</span>
        </span>

        <span className="project-title">
          {project.title}
        </span>
      </span>

      <span className="project-card-footer">
        <span className="project-view-label">
          EXPLORE PROJECT
        </span>

        <span className="project-arrow">
          <ArrowUpRight
            size={22}
            strokeWidth={1.5}
          />
        </span>
      </span>
    </button>
  );
}
