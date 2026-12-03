
import { useState } from "react";

export default function AmbitionLearning({ project }) {
  const [sold, setSold] = useState(0);

  const price = 10;
  const cost = 4;
  const revenue = sold * price;
  const profit = sold * (price - cost);

  const sellLemonade = () => {
    setSold((previous) => previous + 1);
  };

  const resetStand = () => {
    setSold(0);
  };

  return (
    <div className="case-study ambition-case">

      {/* PROJECT INTRODUCTION */}

      <section className="ambition-hero">

        <div className="ambition-hero-copy">

          <div className="cs-eyebrow">
            <span className="cs-red-dot" />
            SOCIAL COPY / CREATIVE CONCEPT / 002
          </div>

          <h1 className="ambition-title">
            SMALL
            <br />
            LEMONS.
            <br />
            <span>BIG IDEAS.</span>
          </h1>

          <p className="ambition-hero-question">
            {project.samples?.[0]?.copy || project.title}
          </p>

          <p className="cs-handwritten">
            Every business starts somewhere.
          </p>

        </div>

        {/* INTERACTIVE LEMONADE STAND */}

        <div className="ambition-experiment">

          <div className="ambition-experiment-header">
            <span>THE LITTLE BUSINESS EXPERIMENT</span>
            <span>FIG. 01</span>
          </div>

          <div className="ambition-stand-scene">

            <svg
              className="ambition-stand-svg"
              viewBox="0 0 440 340"
              role="img"
              aria-label="Illustrated lemonade stand"
            >

              {/* Background grid */}

              <defs>
                <pattern
                  id="lemonade-grid"
                  width="22"
                  height="22"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M22 0 H0 V22"
                    fill="none"
                    stroke="#151515"
                    strokeWidth="0.5"
                    opacity="0.12"
                  />
                </pattern>
              </defs>

              <rect
                width="440"
                height="340"
                fill="#e4e2dc"
              />

              <rect
                width="440"
                height="340"
                fill="url(#lemonade-grid)"
              />

              {/* Ground shadow */}

              <ellipse
                cx="220"
                cy="303"
                rx="175"
                ry="14"
                fill="#151515"
                opacity="0.1"
              />

              {/* Stand supports */}

              <g stroke="#151515" strokeWidth="3">

                <rect
                  x="82"
                  y="91"
                  width="14"
                  height="165"
                  fill="#a5a5a5"
                />

                <rect
                  x="344"
                  y="91"
                  width="14"
                  height="165"
                  fill="#a5a5a5"
                />

                {/* Sign */}

                <rect
                  x="65"
                  y="26"
                  width="310"
                  height="52"
                  fill="#151515"
                />

                <text
                  x="220"
                  y="60"
                  textAnchor="middle"
                  fontSize="25"
                  fontWeight="900"
                  fontFamily="Arial, sans-serif"
                  fill="#f5f3ee"
                  stroke="none"
                >
                  LEMONADE.
                </text>

                {/* Awning */}

                <path
                  d="M65 79 H375 L402 128 H38 Z"
                  fill="#f5f3ee"
                />

                {Array.from({ length: 5 }).map((_, index) => (
                  <path
                    key={index}
                    d={`
                      M${65 + index * 62} 79
                      H${96 + index * 62}
                      L${74 + index * 73} 128
                      H${38 + index * 73}
                      Z
                    `}
                    fill="#b91c24"
                    stroke="none"
                  />
                ))}

                <path
                  d="M38 128 H402"
                  fill="none"
                  strokeWidth="4"
                />

                {/* Counter */}

                <rect
                  x="60"
                  y="209"
                  width="320"
                  height="17"
                  fill="#151515"
                />

                <rect
                  x="75"
                  y="226"
                  width="290"
                  height="76"
                  fill="#c6c4bf"
                />

                <path
                  d="M91 241 H349 M91 286 H349"
                  fill="none"
                  stroke="#888"
                  strokeWidth="1"
                />

                {/* Price board */}

                <rect
                  x="143"
                  y="239"
                  width="154"
                  height="49"
                  fill="#f5f3ee"
                />

                <text
                  x="220"
                  y="260"
                  textAnchor="middle"
                  fontSize="10"
                  fontFamily="monospace"
                  fill="#151515"
                  stroke="none"
                >
                  FRESH LEMONADE
                </text>

                <text
                  x="220"
                  y="280"
                  textAnchor="middle"
                  fontSize="19"
                  fontWeight="bold"
                  fill="#b91c24"
                  stroke="none"
                >
                  Rs. 10 / GLASS
                </text>

              </g>

              {/* Lemonade pitcher */}

              <g
                className="ambition-pitcher"
                stroke="#151515"
                strokeWidth="2.5"
              >
                <path
                  d="M115 145 H171 L165 204 H121 Z"
                  fill="#f5f3ee"
                />

                <path
                  d="M120 169 H166 L163 200 H124 Z"
                  fill="#b8b8b8"
                  stroke="none"
                />

                <path
                  d="M171 156 C201 149 199 194 168 189"
                  fill="none"
                />

                <path
                  d="M115 145 L105 137 H171"
                  fill="none"
                />

                <path
                  d="M139 143 L151 129"
                  stroke="#b91c24"
                  strokeWidth="4"
                />

              </g>

              {/* Lemonade glasses */}

              {[0, 1, 2].map((glass) => (
                <g
                  key={glass}
                  className="ambition-glass"
                  transform={`translate(${218 + glass * 38} 169)`}
                >
                  <path
                    d="M0 0 H27 L23 38 H4 Z"
                    fill="#f5f3ee"
                    stroke="#151515"
                    strokeWidth="2"
                  />

                  <path
                    d="M4 15 H23 L21 34 H7 Z"
                    fill="#aaa"
                  />

                  <path
                    d="M14 15 L21 -9"
                    stroke="#b91c24"
                    strokeWidth="3"
                  />
                </g>
              ))}

              {/* Hand-drawn lemons */}

              <g
                className="ambition-lemons"
                stroke="#151515"
                strokeWidth="2"
              >
                <ellipse
                  cx="193"
                  cy="197"
                  rx="13"
                  ry="8"
                  transform="rotate(-15 193 197)"
                  fill="#dedbd3"
                />

                <ellipse
                  cx="207"
                  cy="201"
                  rx="12"
                  ry="8"
                  transform="rotate(20 207 201)"
                  fill="#dedbd3"
                />

                <path
                  d="M194 189 Q203 178 209 186"
                  fill="none"
                />
              </g>

              {/* Decorative red annotations */}

              <g
                fill="none"
                stroke="#b91c24"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M27 166 Q43 149 61 157" />
                <path d="M54 149 L61 157 L51 162" />
                <path d="M389 172 L399 163" />
                <path d="M395 181 L409 178" />
                <path d="M384 164 L388 152" />
              </g>

            </svg>

            {/* Animated sale notification */}

            {sold > 0 && (
              <div
                key={sold}
                className="ambition-sale-pop"
                aria-hidden="true"
              >
                + Rs. {price}
              </div>
            )}

          </div>

          {/* LIVE BUSINESS METRICS */}

          <div
            className="ambition-metrics"
            aria-live="polite"
          >

            <div className="ambition-metric">
              <span>GLASSES SOLD</span>
              <strong>
                {String(sold).padStart(2, "0")}
              </strong>
            </div>

            <div className="ambition-metric">
              <span>REVENUE</span>
              <strong>Rs. {revenue}</strong>
            </div>

            <div className="ambition-metric">
              <span>PROFIT</span>
              <strong>Rs. {profit}</strong>
            </div>

          </div>

          <div className="ambition-controls">

            <button
              type="button"
              className="ambition-sell-button"
              onClick={sellLemonade}
            >
              SELL A GLASS
              <span aria-hidden="true"> + </span>
            </button>

            <button
              type="button"
              className="ambition-reset-button"
              onClick={resetStand}
            >
              START OVER
            </button>

          </div>

          <p className="cs-handwritten ambition-feedback">
            {sold === 0
              ? "Go on. Make your first sale."
              : sold < 5
              ? "Look at you. Running a business."
              : sold < 10
              ? "Someone's getting the hang of this."
              : "From lemonade to little entrepreneur!"}
          </p>

          <p className="ambition-demo-note">
            Interactive illustration. Assumed selling price:
            Rs. 10 per glass. Assumed cost: Rs. 4 per glass.
          </p>

        </div>

      </section>

      {/* PROJECT CONTEXT */}

      <section className="cs-context-grid">

        <article className="cs-context-block">

          <span className="cs-section-number">
            01 / THE BRIEF
          </span>

          <h2>Learning beyond textbooks.</h2>

          <p>{project.description}</p>

        </article>

        <article className="cs-context-block">

          <span className="cs-section-number">
            02 / THE APPROACH
          </span>

          <h2>Start with something familiar.</h2>

          <p>{project.approach}</p>

        </article>

      </section>

      {/* SOCIAL MEDIA CONCEPT */}

      <section className="cs-execution ambition-execution">

        <div className="cs-section-heading">

          <span className="cs-section-number">
            03 / THE CONCEPT
          </span>

          <h2>
            LITTLE QUESTIONS.
            <br />
            <span>BIGGER THINKING.</span>
          </h2>

          <p className="cs-handwritten">
            An everyday idea, seen differently.
          </p>

        </div>

        <div className="ambition-social-grid">

          {/* SOCIAL POST MOCKUP */}

          <article className="ambition-social-mockup">

            <div className="ambition-social-header">

              <div className="ambition-social-avatar">
                AL.
              </div>

              <div>
                <strong>Ambition Learning</strong>
                <span>Educational content concept</span>
              </div>

              <span className="ambition-social-menu">
                ...
              </span>

            </div>

            <div className="ambition-social-art">

              <span className="ambition-social-label">
                BUSINESS / 101
              </span>

              <svg
                viewBox="0 0 240 150"
                className="ambition-social-lemon"
                aria-hidden="true"
              >

                <path
                  d="M42 82
                     Q30 70 49 60
                     C70 20 162 17 189 62
                     Q213 73 192 86
                     C165 130 74 132 42 82Z"
                  fill="#dedbd3"
                  stroke="#151515"
                  strokeWidth="4"
                />

                <path
                  d="M133 31 Q154 0 192 17 Q169 45 133 31Z"
                  fill="#151515"
                />

                <path
                  d="M61 76 Q80 47 115 45"
                  fill="none"
                  stroke="#aaa"
                  strokeWidth="3"
                  strokeLinecap="round"
                />

                <path
                  d="M22 45 L8 34 M25 25 L22 8
                     M211 42 L229 28 M215 61 L235 57"
                  stroke="#b91c24"
                  strokeWidth="3"
                  strokeLinecap="round"
                />

              </svg>

              <h3>
                {project.samples?.[0]?.copy || project.title}
              </h3>

              <div className="ambition-social-brand">
                AMBITION LEARNING.
              </div>

            </div>

            <div className="ambition-social-footer">

              <svg viewBox="0 0 24 24">
                <path
                  d="M12 21
                     C9 18 2 13 2 7
                     C2 1 10 0 12 6
                     C14 0 22 1 22 7
                     C22 13 15 18 12 21Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
              </svg>

              <svg viewBox="0 0 24 24">
                <path
                  d="M3 3 H21 V17 H10 L4 22 V17 H3 Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
              </svg>

              <svg viewBox="0 0 24 24">
                <path
                  d="M2 3 L22 11 L13 14 L9 22 Z
                     M13 14 L22 11"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
              </svg>

            </div>

          </article>

          {/* CREATIVE THINKING BOARD */}

          <div className="ambition-thinking-board">

            <span className="cs-section-number">
              CONCEPT BREAKDOWN
            </span>

            <h3>
              ONE STAND.
              <br />
              FOUR LESSONS.
            </h3>

            {[
              {
                number: "01",
                title: "Product",
                text: "What are you selling?",
              },
              {
                number: "02",
                title: "Pricing",
                text: "What should it cost?",
              },
              {
                number: "03",
                title: "Customers",
                text: "Who would buy it?",
              },
              {
                number: "04",
                title: "Profit",
                text: "What is left after expenses?",
              },
            ].map((lesson) => (
              <div
                className="ambition-lesson"
                key={lesson.number}
              >

                <span>{lesson.number}</span>

                <div>
                  <strong>{lesson.title}</strong>
                  <p>{lesson.text}</p>
                </div>

              </div>
            ))}

            <p className="cs-handwritten">
              Business doesn't have to sound like business.
            </p>

          </div>

        </div>

      </section>

      {/* ORIGINAL WRITING */}

      <section className="cs-copy-archive">

        <div className="cs-section-heading">

          <span className="cs-section-number">
            04 / THE WORDS
          </span>

          <h2>
            THE QUESTION
            <br />
            <span>THAT STARTED IT.</span>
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

      {/* ORIGINAL DOCUMENT */}

      {project.document && (
        <section className="cs-document-section">

          <div>

            <span className="cs-section-number">
              THE ORIGINAL DOCUMENT
            </span>

            <h3>Good ideas start on paper.</h3>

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
