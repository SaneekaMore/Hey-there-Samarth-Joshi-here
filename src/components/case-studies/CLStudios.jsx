
import { useState, useEffect } from "react";

const creativeStages = [
  {
    number: "01",
    label: "THE BRIEF",
    title: "Understand before creating.",
    description:
      "Understand the brand, its audience, the objective and what the communication needs to achieve.",
    note: "Ask better questions.",
  },
  {
    number: "02",
    label: "THE IDEA",
    title: "Find the story worth telling.",
    description:
      "Explore different creative directions and identify a central idea that connects the brand with its audience.",
    note: "What if we did it differently?",
  },
  {
    number: "03",
    label: "THE SCRIPT",
    title: "Give the idea a voice.",
    description:
      "Translate the concept into words, structure, narrative flow and a clear creative direction.",
    note: "Every word earns its place.",
  },
  {
    number: "04",
    label: "THE EXECUTION",
    title: "Make the words come alive.",
    description:
      "Adapt the creative concept to its intended format, whether that is a film, a campaign, a website or a piece of branded content.",
    note: "From paper to picture.",
  },
];

export default function CLStudios({ project }) {
  const [take, setTake] = useState(1);
  const [recording, setRecording] = useState(false);
  const [clapping, setClapping] = useState(false);
  const [activeStage, setActiveStage] = useState(0);

  useEffect(() => {
    if (!clapping) return;

    const timer = setTimeout(() => {
      setClapping(false);
    }, 700);

    return () => clearTimeout(timer);
  }, [clapping]);

  const rollCamera = () => {
    if (clapping) return;

    if (recording) {
      setRecording(false);
      setTake((previous) => previous + 1);
    } else {
      setClapping(true);
      setRecording(true);
    }
  };

  const resetCamera = () => {
    setTake(1);
    setRecording(false);
    setClapping(false);
  };

  const currentStage = creativeStages[activeStage];

  return (
    <div className="case-study cl-case">

      {/* CINEMATIC HERO */}

      <section className="cl-case-hero">

        <div className="cl-hero-copy">

          <div className="cs-eyebrow">
            <span className="cs-red-dot" />
            CREATIVE CONCEPT / SCRIPTWRITING / 003
          </div>

          <h1 className="cl-case-title">
            IDEAS
            <br />
            BEFORE THE
            <br />
            <span>CAMERA</span>
            <br />
            ROLLS.
          </h1>

          <p className="cl-hero-description">
            Before the lights, the lens and the action,
            there is always an idea.
          </p>

          <p className="cs-handwritten">
            Every frame starts with a thought.
          </p>

        </div>

        {/* INTERACTIVE PRODUCTION MONITOR */}

        <div className="cl-production-desk">

          <div className="cl-monitor-header">

            <span>CL STUDIOS / CREATIVE DESK</span>

            <span
              className={`cl-recording-status ${
                recording ? "is-recording" : ""
              }`}
            >
              <span className="cl-recording-dot" />
              {recording ? "REC" : "STANDBY"}
            </span>

          </div>

          <div className="cl-monitor-screen">

            <span className="cl-viewfinder-corner top-left" />
            <span className="cl-viewfinder-corner top-right" />
            <span className="cl-viewfinder-corner bottom-left" />
            <span className="cl-viewfinder-corner bottom-right" />

            <div className="cl-monitor-topline">
              <span>CAM 01</span>
              <span>24 FPS</span>
            </div>

            <svg
              viewBox="0 0 440 320"
              className={`cl-case-clapperboard ${
                clapping ? "is-clapping" : ""
              }`}
              role="img"
              aria-label={`Film clapperboard, take ${take}`}
            >

              {/* Shadow */}

              <ellipse
                cx="220"
                cy="290"
                rx="160"
                ry="13"
                fill="#000"
                opacity="0.3"
              />

              {/* Main clapperboard */}

              <g className="cl-board-body">

                <rect
                  x="61"
                  y="112"
                  width="320"
                  height="168"
                  rx="3"
                  fill="#101010"
                  stroke="#e7e5df"
                  strokeWidth="2"
                />

                <text
                  x="221"
                  y="139"
                  textAnchor="middle"
                  fill="#e7e5df"
                  fontSize="21"
                  fontWeight="bold"
                  fontFamily="Arial, sans-serif"
                >
                  CL STUDIOS.
                </text>

                <path
                  d="M74 151 H368
                     M74 203 H368
                     M74 236 H368
                     M172 151 V203
                     M270 151 V203"
                  stroke="#777"
                  strokeWidth="1.5"
                  fill="none"
                />

                {/* Scene */}

                <text
                  x="123"
                  y="166"
                  fill="#aaa"
                  fontSize="10"
                  textAnchor="middle"
                  fontFamily="monospace"
                >
                  SCENE
                </text>

                <text
                  x="123"
                  y="192"
                  fill="#fff"
                  fontSize="24"
                  textAnchor="middle"
                  fontWeight="bold"
                >
                  01
                </text>

                {/* Take */}

                <text
                  x="221"
                  y="166"
                  fill="#aaa"
                  fontSize="10"
                  textAnchor="middle"
                  fontFamily="monospace"
                >
                  TAKE
                </text>

                <text
                  x="221"
                  y="192"
                  fill="#e33a40"
                  fontSize="24"
                  textAnchor="middle"
                  fontWeight="bold"
                >
                  {String(take).padStart(2, "0")}
                </text>

                {/* Roll */}

                <text
                  x="319"
                  y="166"
                  fill="#aaa"
                  fontSize="10"
                  textAnchor="middle"
                  fontFamily="monospace"
                >
                  ROLL
                </text>

                <text
                  x="319"
                  y="192"
                  fill="#fff"
                  fontSize="24"
                  textAnchor="middle"
                  fontWeight="bold"
                >
                  SJ
                </text>

                <text
                  x="85"
                  y="223"
                  fill="#aaa"
                  fontSize="10"
                  fontFamily="monospace"
                >
                  CREATIVE
                </text>

                <text
                  x="160"
                  y="223"
                  fill="#fff"
                  fontSize="15"
                  fontWeight="bold"
                >
                  SAMARTH JOSHI
                </text>

                <text
                  x="221"
                  y="264"
                  textAnchor="middle"
                  fill={recording ? "#e33a40" : "#e7e5df"}
                  fontSize="23"
                  fontWeight="900"
                >
                  {recording ? "ACTION!" : "READY WHEN YOU ARE."}
                </text>

              </g>

              {/* Moving clapper arm */}

              <g className="cl-case-hinge">

                <rect
                  x="61"
                  y="77"
                  width="320"
                  height="35"
                  fill="#101010"
                  stroke="#e7e5df"
                  strokeWidth="2"
                />

                {Array.from({ length: 7 }).map((_, index) => (
                  <path
                    key={index}
                    d={`
                      M${68 + index * 44} 112
                      l20 -35
                      h20
                      l-20 35
                      Z
                    `}
                    fill="#e7e5df"
                  />
                ))}

              </g>

              {/* Impact lines */}

              <g
                className="cl-case-impact"
                stroke="#e33a40"
                strokeWidth="4"
                strokeLinecap="round"
                fill="none"
              >
                <path d="M389 65 L411 45" />
                <path d="M397 85 H425" />
                <path d="M375 43 L380 19" />
              </g>

            </svg>

            <div className="cl-monitor-bottomline">

              <span>
                TAKE {String(take).padStart(2, "0")}
              </span>

              <span>
                {recording ? "CAMERA ROLLING" : "AWAITING ACTION"}
              </span>

            </div>

          </div>

          {/* PRODUCTION CONTROLS */}

          <div className="cl-monitor-controls">

            <button
              type="button"
              onClick={rollCamera}
              disabled={clapping}
              className={`cl-roll-button ${
                recording ? "recording" : ""
              }`}
            >
              <span className="cl-control-icon" />

              {recording ? "CUT!" : "ROLL CAMERA"}
            </button>

            <button
              type="button"
              onClick={resetCamera}
              className="cl-reset-button"
            >
              RESET
            </button>

          </div>

          <p
            className="cs-handwritten cl-monitor-note"
            aria-live="polite"
          >
            {recording
              ? "And... action!"
              : take > 1
              ? "One more take. Make it better."
              : "Go on. You're the director."}
          </p>

        </div>

      </section>

      {/* PROJECT CONTEXT */}

      <section className="cs-context-grid">

        <article className="cs-context-block">

          <span className="cs-section-number">
            01 / THE ROLE
          </span>

          <h2>More than the final frame.</h2>

          <p>{project.description}</p>

        </article>

        <article className="cs-context-block">

          <span className="cs-section-number">
            02 / THE APPROACH
          </span>

          <h2>Think first. Create second.</h2>

          <p>{project.approach}</p>

        </article>

      </section>

      {/* INTERACTIVE CREATIVE PROCESS */}

      <section className="cl-process-section">

        <div className="cs-section-heading">

          <span className="cs-section-number">
            03 / THE CREATIVE PROCESS
          </span>

          <h2>
            FROM NOTHING
            <br />
            TO <span>SOMETHING.</span>
          </h2>

          <p className="cs-handwritten">
            The part nobody sees on screen.
          </p>

        </div>

        <div className="cl-process-board">

          <div className="cl-process-tabs">

            {creativeStages.map((stage, index) => (
              <button
                key={stage.number}
                type="button"
                aria-pressed={activeStage === index}
                onClick={() => setActiveStage(index)}
                className={`cl-process-tab ${
                  activeStage === index ? "active" : ""
                }`}
              >

                <span className="cl-stage-number">
                  SC. {stage.number}
                </span>

                <strong>{stage.label}</strong>

                <span
                  className="cl-stage-arrow"
                  aria-hidden="true"
                >
                  ↗
                </span>

              </button>
            ))}

          </div>

          <article
            className="cl-process-content"
            key={activeStage}
            aria-live="polite"
          >

            <div className="cl-script-paper">

              <div className="cl-script-header">
                <span>CREATIVE PROCESS</span>
                <span>SCENE {currentStage.number}</span>
              </div>

              <div className="cl-script-slug">
                INT. CREATIVE DESK - DAY
              </div>

              <h3>{currentStage.title}</h3>

              <p>{currentStage.description}</p>

              <div className="cl-script-divider" />

              <div className="cl-script-direction">
                {currentStage.note}
              </div>

              <span className="cl-script-page">
                {currentStage.number} / 04
              </span>

            </div>

          </article>

        </div>

        <p className="cl-process-disclaimer">
          An illustrative breakdown of the creative workflow.
        </p>

      </section>

      {/* CREATIVE CAPABILITIES */}

      <section className="cl-capabilities-section">

        <div className="cs-section-heading">

          <span className="cs-section-number">
            04 / BEHIND THE WORK
          </span>

          <h2>
            NOT JUST
            <br />
            <span>THE WORDS.</span>
          </h2>

        </div>

        <div className="cl-capabilities-grid">

          {project.deliverables?.map((item, index) => (
            <article
              className="cl-capability-card"
              key={item}
            >

              <span className="cl-capability-index">
                FRAME / {String(index + 1).padStart(2, "0")}
              </span>

              <div className="cl-capability-frame">

                <span className="cl-frame-corner tl" />
                <span className="cl-frame-corner tr" />
                <span className="cl-frame-corner bl" />
                <span className="cl-frame-corner br" />

                <h3>{item}</h3>

              </div>

              <span className="cl-capability-footer">
                CL STUDIOS / CREATIVE
              </span>

            </article>
          ))}

        </div>

      </section>

      {/* ORIGINAL WRITING, WHEN AVAILABLE */}

      {project.samples?.length > 0 && (
        <section className="cs-copy-archive">

          <div className="cs-section-heading">

            <span className="cs-section-number">
              05 / FROM THE SCRIPT
            </span>

            <h2>
              BEFORE
              <br />
              <span>ACTION.</span>
            </h2>

          </div>

          <div className="cs-copy-list">

            {project.samples.map((sample, index) => (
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
      )}

      {/* VISUAL WORK CTA */}

      <section className="cl-final-frame">

        <div className="cl-final-frame-top">
          <span>FINAL FRAME</span>
          <span>CL STUDIOS / SJ</span>
        </div>

        <h2>
          FIRST THE WORDS.
          <br />
          THEN THE <span>WORLD.</span>
        </h2>

        <p className="cs-handwritten">
          Some ideas are better seen than explained.
        </p>

        <div className="cl-final-links">

          {project.externalLink && (
            <a
              href={project.externalLink}
              target="_blank"
              rel="noopener noreferrer"
              className="cl-external-button"
            >
              EXPLORE CL STUDIOS
              <span aria-hidden="true">↗</span>
            </a>
          )}

          <a
            href="https://sj-creative.emergent.host/"
            target="_blank"
            rel="noopener noreferrer"
            className="cl-visual-button"
          >
            MY VISUAL PORTFOLIO
            <span aria-hidden="true">↗</span>
          </a>

        </div>

        <div className="cl-final-frame-bottom">
          <span>END OF SCENE.</span>
          <span>NOT END OF STORY.</span>
        </div>

      </section>

      {/* DOCUMENT LINK */}

      {project.document && (
        <section className="cs-document-section">

          <div>

            <span className="cs-section-number">
              THE WRITING PORTFOLIO
            </span>

            <h3>It all starts on paper.</h3>

          </div>

          <a
            href={project.document}
            target="_blank"
            rel="noopener noreferrer"
            className="cs-document-button"
          >
            VIEW PORTFOLIO
            <span aria-hidden="true">↗</span>
          </a>

        </section>
      )}

    </div>
  );
}
