
import { useState } from "react";

const initialTasks = [
  { id: 1, text: "Hang that shelf." },
  { id: 2, text: "Repaint that wall." },
  { id: 3, text: "Fix those little things." },
];

export default function NookAndNail({ project }) {
  const [completed, setCompleted] = useState([]);

  const toggleTask = (id) => {
    setCompleted((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const allDone = completed.length === initialTasks.length;

  const getCopy = (format) =>
    project.samples?.find((sample) => sample.format === format)
      ?.copy || "";

  return (
    <div className="case-study nook-case">

      {/* CAMPAIGN INTRODUCTION */}

      <section className="nook-hero">

        <div className="nook-hero-copy">

          <div className="cs-eyebrow">
            <span className="cs-red-dot" />
            SPECULATIVE CAMPAIGN / 001
          </div>

          <h1 className="nook-title">
            MAKE
            <br />
            <span className="nook-crossed">
              "SOMEDAY"
            </span>
            <br />
            YOUR
            <br />
            <span className="nook-red">
              SATURDAY.
            </span>
          </h1>

          <p className="nook-hero-note">
            Small fixes. Big satisfaction.
          </p>

          <span className="cs-handwritten">
            Because someday isn't a day of the week.
          </span>

        </div>

        {/* INTERACTIVE CHECKLIST */}

        <div className="nook-checklist-area">

          <div className="nook-checklist">

            <div className="nook-tape" />

            <div className="nook-checklist-top">
              NOOK & NAIL / WEEKEND 01
            </div>

            <h2>THE WEEKEND LIST.</h2>

            <p className="nook-list-subtitle">
              Things I've been putting off.
            </p>

            <div className="nook-tasks">

              {initialTasks.map((task) => (
                <button
                  key={task.id}
                  type="button"
                  aria-pressed={completed.includes(task.id)}
                  className={`nook-task ${
                    completed.includes(task.id)
                      ? "is-complete"
                      : ""
                  }`}
                  onClick={() => toggleTask(task.id)}
                >
                  <span className="nook-task-box">
                    {completed.includes(task.id) && (
                      <svg viewBox="0 0 24 24">
                        <path
                          d="M3 12 L9 18 L22 3"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </span>

                  <span className="nook-task-text">
                    {task.text}
                  </span>
                </button>
              ))}

            </div>

            <div className="nook-progress">
              <div
                className="nook-progress-fill"
                style={{
                  width: `${
                    (completed.length / initialTasks.length) * 100
                  }%`,
                }}
              />
            </div>

            <div className="nook-checklist-bottom">
              <span>
                {completed.length} / {initialTasks.length} DONE
              </span>

              <button
                type="button"
                onClick={() => setCompleted([])}
              >
                RESET
              </button>
            </div>

            <div
              className={`nook-stamp ${
                allDone ? "stamp-visible" : ""
              }`}
              aria-hidden="true"
            >
              WEEKEND
              <br />
              SORTED.
            </div>

          </div>

          <p className="cs-handwritten nook-interaction-hint">
            {allDone
              ? "Look at you. Getting things done!"
              : "Go on. Tick something off."}
          </p>

        </div>

      </section>

      {/* CAMPAIGN CONTEXT */}

      <section className="cs-context-grid">

        <article className="cs-context-block">
          <span className="cs-section-number">
            01 / THE BRIEF
          </span>

          <h2>The little things.</h2>

          <p>{project.description}</p>
        </article>

        <article className="cs-context-block">
          <span className="cs-section-number">
            02 / THE APPROACH
          </span>

          <h2>Less talk. More doing.</h2>

          <p>{project.approach}</p>
        </article>

      </section>

      {/* CAMPAIGN EXECUTION */}

      <section className="cs-execution">

        <div className="cs-section-heading">

          <span className="cs-section-number">
            03 / THE EXECUTION
          </span>

          <h2>
            WORDS OUT
            <br />
            IN THE <span>WORLD.</span>
          </h2>

          <p className="cs-handwritten">
            Different formats. Same big idea.
          </p>

        </div>

        {/* BILLBOARD MOCKUP */}

        <div className="nook-billboard-scene">

          <div className="cs-figure-label">
            FIG. 01 / OUTDOOR ADVERTISING
          </div>

          <div className="nook-billboard">

            <div className="nook-billboard-brand">
              NOOK<span>&</span>NAIL.
            </div>

            <h3>
              {getCopy("Billboard copy")
                .split("Good thing")[0]
                .trim()}
            </h3>

            <p>
              {getCopy("Billboard copy").includes("Good thing")
                ? "Good thing" +
                  getCopy("Billboard copy").split("Good thing")[1]
                : ""}
            </p>

            <div className="nook-billboard-mark">
              N<span>&</span>N
            </div>

          </div>

          <div className="nook-billboard-poles">
            <span />
            <span />
          </div>

        </div>

        {/* ADVERTISING AND EMAIL */}

        <div className="nook-execution-grid">

          {/* PRODUCT COPY */}

          <article className="nook-product-mockup">

            <div className="cs-figure-label">
              FIG. 02 / PRODUCT COPY
            </div>

            <div className="nook-product-inner">

              <div className="nook-product-brand">
                NOOK & NAIL.
              </div>

              <svg
                className="nook-drill"
                viewBox="0 0 300 220"
                aria-hidden="true"
              >
                <g
                  stroke="#151515"
                  strokeWidth="4"
                  strokeLinejoin="round"
                >
                  <path
                    d="M58 45 H202 L226 68 V104 L201 123 H58 Z"
                    fill="#d0ceca"
                  />

                  <path
                    d="M58 45 H27 V123 H58 Z"
                    fill="#151515"
                  />

                  <path
                    d="M226 77 H249 V96 H226 Z"
                    fill="#999"
                  />

                  <path
                    d="M249 83 H290 V90 H249 Z"
                    fill="#151515"
                  />

                  <path
                    d="M112 123 H164 L147 188 H96 Z"
                    fill="#151515"
                  />

                  <path
                    d="M89 180 H160 V207 H78 V193 Z"
                    fill="#b91c24"
                  />

                  <path
                    d="M165 123 H181 V143 H159 Z"
                    fill="#b91c24"
                  />

                  <path
                    d="M76 65 H188 M76 76 H188 M76 87 H155"
                    fill="none"
                    stroke="#777"
                    strokeWidth="3"
                  />

                  <rect
                    x="77"
                    y="99"
                    width="40"
                    height="12"
                    fill="#b91c24"
                    stroke="none"
                  />
                </g>
              </svg>

              <h3>{getCopy("Product page copy")}</h3>

            </div>

          </article>

          {/* EMAIL COPY */}

          <article className="nook-email-mockup">

            <div className="cs-figure-label">
              FIG. 03 / EMAIL COPY
            </div>

            <div className="nook-email-window">

              <div className="nook-email-topbar">
                <div className="nook-window-dots">
                  <span />
                  <span />
                  <span />
                </div>

                <span>CAMPAIGN EMAIL</span>
              </div>

              <div className="nook-email-meta">

                <p>
                  <strong>FROM:</strong> Nook & Nail
                </p>

                <p>
                  <strong>TO:</strong> The weekend DIYer
                </p>

              </div>

              <div className="nook-email-body">

                <span className="cs-section-number">
                  SUBJECT LINE
                </span>

                <h3>{getCopy("Email subject")}</h3>

                <p>{getCopy("Supporting copy")}</p>

                <span className="nook-email-cta">
                  {getCopy("CTA")}
                  <span aria-hidden="true"> &rarr;</span>
                </span>

              </div>

            </div>

          </article>

        </div>

      </section>

      {/* COMPLETE WRITING ARCHIVE */}

      <section className="cs-copy-archive">

        <div className="cs-section-heading">

          <span className="cs-section-number">
            04 / THE WORDS
          </span>

          <h2>
            STRAIGHT FROM
            <br />
            THE <span>DRAFT.</span>
          </h2>

        </div>

        <div className="cs-copy-list">

          {project.samples?.map((sample, index) => (
            <article
              key={`${sample.format}-${index}`}
              className="cs-copy-item"
            >
              <span className="cs-copy-index">
                {String(index + 1).padStart(2, "0")}
              </span>

              <span className="cs-copy-format">
                {sample.format}
              </span>

              <p>{sample.copy}</p>
            </article>
          ))}

        </div>

      </section>

      {/* DELIVERABLES */}

      <section className="cs-deliverables">

        <span className="cs-section-number">
          05 / WHAT WENT INTO IT
        </span>

        <div className="cs-deliverable-tags">

          {project.deliverables?.map((item) => (
            <span key={item}>{item}</span>
          ))}

        </div>

      </section>

      {/* DOCUMENT LINK */}

      {project.document && (
        <section className="cs-document-section">

          <div>
            <span className="cs-section-number">
              THE ORIGINAL DOCUMENT
            </span>

            <h3>There's more on paper.</h3>
          </div>

          <a
            href={project.document}
            target="_blank"
            rel="noopener noreferrer"
            className="cs-document-button"
          >
            VIEW WRITING PORTFOLIO
            <span aria-hidden="true">↗</span>
          </a>

        </section>
      )}

    </div>
  );
}
