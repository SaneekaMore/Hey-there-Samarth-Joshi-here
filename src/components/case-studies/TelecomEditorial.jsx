
import { useState } from "react";

export default function TelecomEditorial({ project }) {
  const [editorMode, setEditorMode] = useState(true);
  const [showSEO, setShowSEO] = useState(true);

  const getCopy = (format) =>
    project.samples?.find(
      (sample) => sample.format === format
    )?.copy || "";

  const articleTitle = getCopy("Article title");
  const metaDescription = getCopy("Meta description");
  const articleExcerpt = getCopy("Article excerpt");

  const keywords = [
    "Data activation",
    "Telecom",
    "Competitive advantage",
    "Actionable insights",
    "Intelligence-led enterprises",
  ];

  const highlightText = (text) => {
    if (!editorMode) return text;

    const pattern =
      /(data activation|competitive advantage|actionable insights|intelligence-led enterprises|telecom)/gi;

    return text.split(pattern).map((part, index) =>
      index % 2 === 1 ? (
        <mark
          key={index}
          className="editor-highlight"
        >
          {part}
        </mark>
      ) : (
        <span key={index}>{part}</span>
      )
    );
  };

  return (
    <div className="case-study editorial-case">

      {/* EDITORIAL HERO */}

      <section className="editorial-hero">

        <div className="editorial-hero-copy">

          <div className="cs-eyebrow">
            <span className="cs-red-dot" />
            LONG-FORM / SEO WRITING / 004
          </div>

          <h1 className="editorial-title">
            BIG
            <br />
            SUBJECTS.
            <br />
            <span>BETTER</span>
            <br />
            <span>WORDS.</span>
          </h1>

          <p className="editorial-hero-description">
            Making complex ideas easier to understand.
            Without making them less meaningful.
          </p>

          <p className="cs-handwritten">
            Clarity over complexity. Always.
          </p>

        </div>

        {/* INTERACTIVE EDITOR'S DESK */}

        <div className="editorial-desk">

          <div className="editorial-desk-header">
            <span>THE EDITOR'S DESK</span>
            <span>DOCUMENT / 004</span>
          </div>

          <div className="editorial-mode-controls">

            <button
              type="button"
              aria-pressed={editorMode}
              onClick={() => setEditorMode(true)}
              className={`editorial-mode-button ${
                editorMode ? "active" : ""
              }`}
            >
              <svg viewBox="0 0 24 24">
                <path
                  d="M4 20 L9 19 L21 7 L17 3 L5 15 Z
                     M14 6 L18 10"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinejoin="round"
                />
              </svg>

              EDITOR'S MODE
            </button>

            <button
              type="button"
              aria-pressed={!editorMode}
              onClick={() => setEditorMode(false)}
              className={`editorial-mode-button ${
                !editorMode ? "active" : ""
              }`}
            >
              <svg viewBox="0 0 24 24">
                <path
                  d="M3 4 H10 Q12 4 12 7
                     Q12 4 14 4 H21 V19 H14
                     Q12 19 12 21
                     Q12 19 10 19 H3 Z
                     M12 7 V21"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinejoin="round"
                />
              </svg>

              READING MODE
            </button>

          </div>

          {/* MANUSCRIPT */}

          <div
            className={`editorial-manuscript ${
              editorMode ? "editing" : "reading"
            }`}
          >

            <div className="editorial-paper-tape" />

            <div className="editorial-paper-header">
              <span>TECHNOLOGY / BUSINESS</span>
              <span>01</span>
            </div>

            <div className="editorial-paper-category">
              LONG-FORM ARTICLE
            </div>

            <h2 className="editorial-paper-title">
              {highlightText(articleTitle)}
            </h2>

            {editorMode && (
              <div className="editorial-title-note">
                <svg viewBox="0 0 160 45">
                  <path
                    d="M155 9 Q85 40 9 13
                       M23 6 L9 13 L21 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    className="editorial-drawn-line"
                    pathLength="1"
                  />
                </svg>

                <span>
                  Make the headline work harder.
                </span>
              </div>
            )}

            <div className="editorial-byline">
              WRITING SAMPLE / SAMARTH JOSHI
            </div>

            <div className="editorial-paper-rule" />

            <p className="editorial-paper-intro">
              {highlightText(metaDescription)}
            </p>

            <blockquote className="editorial-paper-quote">

              <span className="editorial-quote-mark">
                &ldquo;
              </span>

              <p>
                {highlightText(articleExcerpt)}
              </p>

            </blockquote>

            {editorMode && (
              <div className="editorial-margin-note">

                <svg viewBox="0 0 40 40">
                  <path
                    d="M7 19 L16 29 L35 6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    pathLength="1"
                    className="editorial-drawn-line"
                  />
                </svg>

                <span>
                  Keep the meaning.
                  <br />
                  Lose the unnecessary complexity.
                </span>

              </div>
            )}

            <div className="editorial-paper-footer">
              <span>SELECTED EXCERPTS</span>
              <span>PAGE 01 / 01</span>
            </div>

          </div>

          <p className="cs-handwritten editorial-mode-note">
            {editorMode
              ? "A little red ink never hurt a good draft."
              : "Just the words. Nothing in the way."}
          </p>

        </div>

      </section>

      {/* PROJECT CONTEXT */}

      <section className="cs-context-grid">

        <article className="cs-context-block">

          <span className="cs-section-number">
            01 / THE SUBJECT
          </span>

          <h2>Beyond the infrastructure.</h2>

          <p>{project.description}</p>

        </article>

        <article className="cs-context-block">

          <span className="cs-section-number">
            02 / THE APPROACH
          </span>

          <h2>Complex doesn't mean complicated.</h2>

          <p>{project.approach}</p>

        </article>

      </section>

      {/* SEO EXPERIENCE */}

      <section className="editorial-seo-section">

        <div className="cs-section-heading">

          <span className="cs-section-number">
            03 / WRITING FOR DISCOVERY
          </span>

          <h2>
            GOOD WORDS.
            <br />
            <span>FOUND EASILY.</span>
          </h2>

          <p className="cs-handwritten">
            Writing for people. Structuring for search.
          </p>

        </div>

        <div className="editorial-seo-grid">

          {/* SEARCH RESULT MOCKUP */}

          <article className="editorial-search-window">

            <div className="editorial-browser-bar">

              <div className="editorial-browser-dots">
                <span />
                <span />
                <span />
              </div>

              <span>SEARCH RESULT PREVIEW</span>

            </div>

            <div className="editorial-search-body">

              <div className="editorial-search-input">

                <svg viewBox="0 0 24 24">
                  <circle
                    cx="10"
                    cy="10"
                    r="6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  />

                  <path
                    d="M15 15 L21 21"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                </svg>

                <span>
                  Data activation in telecom
                </span>

              </div>

              <div className="editorial-search-tabs">
                <span className="active">All</span>
                <span>Articles</span>
                <span>Business</span>
                <span>Technology</span>
              </div>

              <div className="editorial-search-result">

                <div className="editorial-result-source">

                  <div className="editorial-result-icon">
                    SJ.
                  </div>

                  <div>
                    <strong>Editorial Writing</strong>
                    <span>Portfolio / Technology</span>
                  </div>

                </div>

                <h3>{articleTitle}</h3>

                <p>{metaDescription}</p>

              </div>

              <div className="editorial-preview-label">
                ILLUSTRATIVE SEARCH PREVIEW
              </div>

            </div>

          </article>

          {/* SEO INSPECTION PANEL */}

          <div className="editorial-seo-panel">

            <div className="editorial-panel-header">

              <span className="cs-section-number">
                SEO INSPECTION
              </span>

              <button
                type="button"
                aria-expanded={showSEO}
                onClick={() =>
                  setShowSEO((previous) => !previous)
                }
              >
                {showSEO ? "HIDE -" : "SHOW +"}
              </button>

            </div>

            {showSEO && (
              <div className="editorial-panel-content">

                <div className="editorial-seo-metric">

                  <span>TITLE LENGTH</span>

                  <strong>
                    {articleTitle.length}
                    <small> characters</small>
                  </strong>

                  <div className="editorial-length-track">
                    <span
                      style={{
                        width: `${Math.min(
                          (articleTitle.length / 120) * 100,
                          100
                        )}%`,
                      }}
                    />
                  </div>

                  <p>
                    Original article headline length.
                  </p>

                </div>

                <div className="editorial-seo-metric">

                  <span>META DESCRIPTION</span>

                  <strong>
                    {metaDescription.length}
                    <small> characters</small>
                  </strong>

                  <div className="editorial-length-track">
                    <span
                      style={{
                        width: `${Math.min(
                          (metaDescription.length / 200) * 100,
                          100
                        )}%`,
                      }}
                    />
                  </div>

                  <p>
                    Original description length.
                  </p>

                </div>

                <div className="editorial-keywords">

                  <span>KEY TOPICS IN THE COPY</span>

                  <div className="editorial-keyword-tags">

                    {keywords.map((keyword) => (
                      <span key={keyword}>
                        {keyword}
                      </span>
                    ))}

                  </div>

                </div>

                <p className="cs-handwritten">
                  Make it discoverable.
                  <br />
                  Then make it worth reading.
                </p>

              </div>
            )}

          </div>

        </div>

        <p className="editorial-seo-disclaimer">
          This is a reconstructed search preview, not a
          published search result or a measured SEO
          performance report. Search engines may shorten
          or rewrite displayed titles and descriptions.
        </p>

      </section>

      {/* FEATURED ARTICLE EXCERPT */}

      <section className="editorial-feature-section">

        <div className="cs-section-heading">

          <span className="cs-section-number">
            04 / THE WRITING
          </span>

          <h2>
            THE WORDS
            <br />
            <span>THEMSELVES.</span>
          </h2>

        </div>

        <article className="editorial-feature-article">

          <div className="editorial-feature-header">
            <span>THE EDITORIAL COLLECTION</span>
            <span>VOL. 01 / TECHNOLOGY</span>
          </div>

          <div className="editorial-feature-body">

            <div className="editorial-feature-kicker">
              TECHNOLOGY & TELECOM
            </div>

            <h2>{articleTitle}</h2>

            <p className="editorial-feature-deck">
              {metaDescription}
            </p>

            <div className="editorial-feature-byline">
              BY SAMARTH JOSHI
            </div>

            <div className="editorial-feature-rule" />

            <div className="editorial-feature-illustration">

              <svg
                viewBox="0 0 600 220"
                role="img"
                aria-label="Conceptual illustration of infrastructure transforming into connected intelligence"
              >

                <rect
                  width="600"
                  height="220"
                  fill="#e0ded8"
                />

                {/* Telecom tower */}

                <g
                  stroke="#151515"
                  strokeWidth="3"
                  fill="none"
                  strokeLinejoin="round"
                >

                  <path d="M70 185 L120 40 L170 185 Z" />

                  <path
                    d="M85 145 H155
                       M96 110 H144
                       M107 75 H133
                       M85 145 L144 110
                       M96 110 L155 145
                       M107 75 L144 110
                       M96 110 L133 75"
                  />

                  <path
                    d="M120 40 V20
                       M102 30 Q120 12 138 30
                       M87 22 Q120 -5 153 22"
                  />

                  <path d="M45 185 H195" />

                </g>

                {/* Flow of data */}

                {[0, 1, 2, 3, 4].map((index) => (
                  <g key={index}>
                    <path
                      d={`M175 ${65 + index * 23}
                         C240 ${65 + index * 23}
                         255 ${110 + (index - 2) * 9}
                         315 110`}
                      stroke="#999"
                      strokeWidth="1.5"
                      fill="none"
                    />

                    <circle
                      cx={195 + index * 13}
                      cy={65 + index * 23}
                      r="4"
                      fill="#b91c24"
                      className="editorial-data-particle"
                      style={{
                        animationDelay: `${index * 0.2}s`,
                      }}
                    />
                  </g>
                ))}

                {/* Central intelligence node */}

                <circle
                  cx="335"
                  cy="110"
                  r="33"
                  fill="#b91c24"
                />

                <circle
                  cx="335"
                  cy="110"
                  r="43"
                  fill="none"
                  stroke="#b91c24"
                  strokeWidth="1.5"
                  strokeDasharray="4 5"
                  className="editorial-node-ring"
                />

                <text
                  x="335"
                  y="106"
                  fill="#fff"
                  fontSize="11"
                  textAnchor="middle"
                  fontWeight="bold"
                >
                  DATA
                </text>

                <text
                  x="335"
                  y="121"
                  fill="#fff"
                  fontSize="9"
                  textAnchor="middle"
                >
                  ACTIVATION
                </text>

                {/* Connected intelligence */}

                {[
                  [435, 45],
                  [520, 65],
                  [450, 115],
                  [545, 140],
                  [460, 180],
                ].map(([x, y], index) => (
                  <g key={index}>

                    <path
                      d={`M368 110 L${x} ${y}`}
                      stroke="#777"
                      strokeWidth="1.5"
                      fill="none"
                    />

                    <circle
                      cx={x}
                      cy={y}
                      r={index % 2 === 0 ? 12 : 8}
                      fill={
                        index % 2 === 0
                          ? "#151515"
                          : "#b91c24"
                      }
                      className="editorial-network-node"
                      style={{
                        animationDelay: `${index * 0.25}s`,
                      }}
                    />

                  </g>
                ))}

                <text
                  x="120"
                  y="207"
                  textAnchor="middle"
                  fontSize="10"
                  fontFamily="monospace"
                  fill="#555"
                >
                  INFRASTRUCTURE
                </text>

                <text
                  x="485"
                  y="207"
                  textAnchor="middle"
                  fontSize="10"
                  fontFamily="monospace"
                  fill="#555"
                >
                  INTELLIGENCE
                </text>

              </svg>

            </div>

            <div className="editorial-feature-caption">
              FIG. 01 / FROM PASSIVE DATA TO ACTIVE
              INTELLIGENCE
            </div>

            <div className="editorial-feature-excerpt">

              <span>SELECTED ARTICLE EXCERPT</span>

              <p>{articleExcerpt}</p>

            </div>

            <div className="editorial-end-mark">
              SJ<span>.</span>
            </div>

          </div>

        </article>

      </section>

      {/* ORIGINAL COPY ARCHIVE */}

      <section className="cs-copy-archive">

        <div className="cs-section-heading">

          <span className="cs-section-number">
            05 / THE ORIGINAL COPY
          </span>

          <h2>
            FROM THE
            <br />
            <span>MANUSCRIPT.</span>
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
          06 / WHAT WENT INTO IT
        </span>

        <div className="cs-deliverable-tags">

          {project.deliverables?.map((item) => (
            <span key={item}>{item}</span>
          ))}

        </div>

      </section>

      {/* ORIGINAL DOCUMENT */}

      {project.document && (
        <section className="cs-document-section">

          <div>

            <span className="cs-section-number">
              THE ORIGINAL MANUSCRIPT
            </span>

            <h3>Read beyond the excerpt.</h3>

          </div>

          <a
            href={project.document}
            download
            className="cs-document-button"
          >
            DOWNLOAD WRITING SAMPLE
            <span aria-hidden="true">&darr;</span>
          </a>

        </section>
      )}

    </div>
  );
}
