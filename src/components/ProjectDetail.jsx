
import { useEffect, useRef } from "react";

import NookAndNail from "./case-studies/NookAndNail";
import AmbitionLearning from "./case-studies/AmbitionLearning";
import CLStudios from "./case-studies/CLStudios";
import TelecomEditorial from "./case-studies/TelecomEditorial";
import LinkedInCampaigns from "./case-studies/LinkedInCampaigns";

import "./case-studies/CaseStudies.css";
import "./ProjectDetail.css";

const caseStudies = {
  "nook-and-nail": NookAndNail,
  "ambition-learning": AmbitionLearning,
  "cl-studios": CLStudios,
  "telecom-editorial": TelecomEditorial,
  "linkedin-campaigns": LinkedInCampaigns,
};

export default function ProjectDetail({ project, onClose }) {
  const scrollRef = useRef(null);
  const closeRef = useRef(null);
  const dialogRef = useRef(null);

  const CaseStudy = caseStudies[project?.id];

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement;

    document.body.style.overflow = "hidden";

    closeRef.current?.focus();

    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }

      if (event.key === "Tab") {
        const focusable = Array.from(
          dialogRef.current?.querySelectorAll(
            'button:not([disabled]), a[href], input:not([disabled]), [tabindex="0"]'
          ) || []
        ).filter((element) => element.getClientRects().length);

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (!first || !last) return;

        if (
          event.shiftKey &&
          document.activeElement === first
        ) {
          event.preventDefault();
          last.focus();
        } else if (
          !event.shiftKey &&
          document.activeElement === last
        ) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;

      window.removeEventListener(
        "keydown",
        handleKeyDown
      );

      previousFocus?.focus?.({
        preventScroll: true,
      });
    };
  }, [onClose]);

  if (!project) return null;

  const scrollToTop = () => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    scrollRef.current?.scrollTo({
      top: 0,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <div
      className="project-detail-overlay"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        className="project-detail-panel"
        role="dialog"
        aria-modal="true"
        aria-label={`${project.brand} case study`}
        onClick={(event) => event.stopPropagation()}
      >

        {/* STICKY ARCHIVE HEADER */}

        <header className="project-detail-header">

          <div className="project-detail-header-left">

            <span className="project-detail-file">
              ARCHIVE / {project.number}
            </span>

            <span className="project-detail-brand">
              {project.brand}
            </span>

          </div>

          <div className="project-detail-header-center">
            SAMARTH, IN WORDS.
          </div>

          <button
            ref={closeRef}
            type="button"
            className="project-detail-close"
            onClick={onClose}
            aria-label="Close case study"
          >
            <span>CLOSE</span>

            <svg
              viewBox="0 0 24 24"
              width="22"
              height="22"
              aria-hidden="true"
            >
              <path
                d="M5 5 L19 19 M19 5 L5 19"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>

          </button>

        </header>

        {/* INDIVIDUAL CASE STUDY */}

        <div
          ref={scrollRef}
          className="project-detail-scroll"
        >

          {CaseStudy ? (
            <CaseStudy project={project} />
          ) : (
            <div className="project-detail-fallback">

              <span>{project.type}</span>

              <h1>{project.title}</h1>

              <p>{project.description}</p>

              <p>{project.approach}</p>

              {project.samples?.map((sample, index) => (
                <article key={index}>

                  <h3>{sample.format}</h3>

                  <p>{sample.copy}</p>

                </article>
              ))}

            </div>
          )}

          {/* END OF CASE STUDY */}

          <footer className="project-detail-end">

            <div className="project-detail-end-top">

              <span>
                END OF FILE / {project.number}
              </span>

              <span>
                THANKS FOR READING.
              </span>

            </div>

            <div className="project-detail-end-main">

              <div>

                <p className="project-detail-end-note">
                  That's a wrap. For now.
                </p>

                <h2>
                  MORE WORDS.
                  <br />
                  <span>MORE WORK.</span>
                </h2>

              </div>

              <button
                type="button"
                className="project-detail-back"
                onClick={onClose}
              >
                <span aria-hidden="true">←</span>
                BACK TO SELECTED WORK
              </button>

            </div>

            <div className="project-detail-end-bottom">

              <span>
                SAMARTH JOSHI © {new Date().getFullYear()}
              </span>

              <button
                type="button"
                onClick={scrollToTop}
              >
                BACK TO TOP ↑
              </button>

            </div>

          </footer>

        </div>

      </div>
    </div>
  );
}
