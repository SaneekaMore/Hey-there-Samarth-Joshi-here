
import { useState, useCallback } from "react";
import { createPortal } from "react-dom";

import { projects, categories } from "../data/projects";

import ProjectRow from "./ProjectRow";
import ProjectDetail from "./ProjectDetail";

import "./SelectedWork.css";
import "./ProjectDetail.css";

export default function SelectedWork() {
  const [activeCategory, setActiveCategory] = useState("All");

  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter(
          (project) => project.category === activeCategory
        );

  const openProject = useCallback((project) => {
    setSelectedProject(project);
  }, []);

  const closeProject = useCallback(() => {
    setSelectedProject(null);
  }, []);

  return (
    <>
      <section id="work" className="selected-work">

        <div className="archive-container">

          {/* Archive header */}

          <div className="archive-header">
            <span>03 / SELECTED WORK</span>

            <span>
              THE CREATIVE ARCHIVE — 2026
            </span>
          </div>

          {/* Main heading */}

          <div className="archive-heading">

            <h2>
              PROOF THAT I
              <br />
              <span>ACTUALLY WRITE.</span>
            </h2>

            <p className="archive-description">
              Some good ideas. Some questionable first drafts.
            </p>

            <div className="archive-doodle" aria-hidden="true">
              * yes, there's more
              <br />
              than meets the eye.
            </div>

          </div>

          {/* Category filters */}

          <div className="archive-toolbar">

            <div
              className="archive-filters"
              aria-label="Filter writing projects"
            >
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={`archive-filter ${
                    activeCategory === category
                      ? "active"
                      : ""
                  }`}
                  aria-pressed={activeCategory === category}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            <span className="archive-hint">
              Hover around. Things get weird. ↘
            </span>

          </div>

          {/* Interactive project archive */}

          <div className="project-list">

            {filteredProjects.map((project) => (
              <ProjectRow
                key={project.id}
                project={project}
                onOpen={openProject}
              />
            ))}

            {filteredProjects.length === 0 && (
              <p
                style={{
                  padding: "40px 0",
                  fontFamily: "monospace",
                }}
              >
                Nothing in this folder yet.
                Probably still rewriting it.
              </p>
            )}

          </div>

          {/* Archive footer */}

          <div className="archive-footer">

            <span aria-live="polite">
              SHOWING{" "}
              {String(filteredProjects.length).padStart(2, "0")}
              {" / "}
              {String(projects.length).padStart(2, "0")}
              {" PROJECTS"}
            </span>

            <span>
              End of file. For now.
            </span>

          </div>

        </div>
      </section>

      {/* Full-screen project experience */}

      {selectedProject &&
        createPortal(
          <ProjectDetail
            key={selectedProject.id}
            project={selectedProject}
            onClose={closeProject}
          />,
          document.body
        )}

    </>
  );
}