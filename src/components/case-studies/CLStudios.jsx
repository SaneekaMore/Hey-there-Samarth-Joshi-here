
import "./CLStudios.css";
import { useState } from "react";
import {
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  Clapperboard,
  FileText,
  Globe,
  Camera,
} from "lucide-react";

import { scripts } from "../../data/scripts";

// Add the official CL Studios website URL here.
const STUDIO_WEBSITE = "";

const STUDIO_INSTAGRAM =
  "https://www.instagram.com/clstudios_6900/";

export default function CLStudios() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [showPDF, setShowPDF] = useState(false);

  const activeScript = scripts[activeIndex];

  const selectScript = (index) => {
    setActiveIndex(index);
    setShowPDF(false);
  };

  const nextScript = () => {
    selectScript((activeIndex + 1) % scripts.length);
  };

  const previousScript = () => {
    selectScript(
      (activeIndex - 1 + scripts.length) % scripts.length
    );
  };

  return (
    <div className="cls-case">

      {/* HERO */}

      <section className="cls-hero">

        <div className="cls-hero-top">
          <span>SELECTED WORK / 03</span>
          <span>CONTENT WITH LENS</span>
        </div>

        <div className="cls-hero-grid">

          <div className="cls-hero-content">

            <div className="cls-recording">
              <span className="cls-recording-dot" />
              THE CREATIVE ARCHIVE
            </div>

            <h1>
              IDEAS BEFORE
              <br />
              THE CAMERA
              <br />
              <span>ROLLS.</span>
            </h1>

            <p>
              Before a frame is shot, before an actor
              delivers a line, and before a story reaches
              its audience, it begins with an idea.
            </p>

            <p>
              A collection of creative concepts,
              original screenplays and advertising
              narratives developed at CL Studios.
            </p>

            <div className="cls-hero-actions">

              {STUDIO_WEBSITE && (
                <a
                  href={STUDIO_WEBSITE}
                  target="_blank"
                  rel="noreferrer"
                  className="cls-primary-link"
                >
                  VISIT CL STUDIOS
                  <ArrowUpRight size={18} />
                </a>
              )}

              <a
                href={STUDIO_INSTAGRAM}
                target="_blank"
                rel="noreferrer"
                className="cls-secondary-link"
              >
                <Camera size={17} />
                EXPLORE THE STUDIO
                <ArrowUpRight size={17} />
              </a>

            </div>

          </div>

          <div className="cls-hero-visual">

            <div className="cls-production-card">

              <div className="cls-clapper-stripes" />

              <div className="cls-production-body">

                <div className="cls-production-logo">
                  <img
                    src="/images/brands/cl-studios.png"
                    alt="CL Studios"
                  />
                </div>

                <div className="cls-production-field">
                  <span>PRODUCTION</span>
                  <strong>CL STUDIOS</strong>
                </div>

                <div className="cls-production-field">
                  <span>CREATIVE / WRITER</span>
                  <strong>SAMARTH JOSHI</strong>
                </div>

                <div className="cls-production-row">

                  <div>
                    <span>SCENE</span>
                    <strong>03</strong>
                  </div>

                  <div>
                    <span>TAKE</span>
                    <strong>01</strong>
                  </div>

                  <div>
                    <span>ROLL</span>
                    <strong>04</strong>
                  </div>

                </div>

                <div className="cls-production-footer">
                  <Clapperboard size={19} />
                  FROM WORDS TO FRAMES
                </div>

              </div>
            </div>

            <span className="cls-handwritten">
              Every frame begins with a thought.
            </span>

          </div>

        </div>

        <div className="cls-hero-bottom">
          <span>CREATIVE CONCEPTS</span>
          <span>SCREENWRITING</span>
          <span>BRAND STORYTELLING</span>
          <span>ADVERTISING</span>
        </div>

      </section>

      {/* INTRODUCTION */}

      <section className="cls-section cls-intro">

        <div>
          <span className="cls-eyebrow">
            BEHIND THE WORDS
          </span>

          <h2>
            THE STORY
            <br />
            COMES FIRST.
          </h2>
        </div>

        <div className="cls-intro-copy">

          <p>
            At CL Studios, my work brings together
            creative conceptualisation, scriptwriting
            and brand communication.
          </p>

          <p>
            From emotional brand films to humorous
            product advertisements, each script
            explores a different way of connecting
            with an audience.
          </p>

          <p>
            The following archive presents four
            original screenplays, including their
            creative concepts, dialogue excerpts
            and complete script documents.
          </p>

        </div>

      </section>

      {/* SCRIPT ARCHIVE */}

      <section className="cls-section cls-archive">

        <div className="cls-section-heading">

          <span className="cls-eyebrow">
            01 / THE SCRIPT ARCHIVE
          </span>

          <h2>FOUR STORIES. FOUR DIFFERENT WORLDS.</h2>

          <p>
            Select a project to explore its creative
            direction and original screenplay.
          </p>

        </div>

        <div className="cls-script-grid">

          {scripts.map((script, index) => (

            <button
              type="button"
              key={script.id}
              className={`cls-script-card cls-theme-${script.theme} ${
                activeIndex === index ? "active" : ""
              }`}
              onClick={() => selectScript(index)}
              aria-pressed={activeIndex === index}
            >

              <div className="cls-script-card-top">
                <span>FILE / {script.number}</span>
                <FileText size={20} />
              </div>

              <div className="cls-script-card-body">
                <span>{script.brand}</span>
                <h3>{script.title}</h3>
                <p>{script.format}</p>
              </div>

              <div className="cls-script-card-bottom">
                <span>{script.pages} PAGES</span>
                <span>
                  {activeIndex === index
                    ? "SELECTED"
                    : "EXPLORE"}
                  <ArrowUpRight size={16} />
                </span>
              </div>

            </button>

          ))}

        </div>

        {/* ACTIVE PROJECT */}

        <div className="cls-active-project">

          <div className="cls-active-toolbar">

            <span>
              NOW READING / {activeScript.number}
            </span>

            <div className="cls-script-navigation">

              <button
                type="button"
                onClick={previousScript}
                aria-label="Previous screenplay"
              >
                <ArrowLeft size={18} />
              </button>

              <span>
                {activeIndex + 1} / {scripts.length}
              </span>

              <button
                type="button"
                onClick={nextScript}
                aria-label="Next screenplay"
              >
                <ArrowRight size={18} />
              </button>

            </div>

          </div>

          <div className="cls-active-content">

            <div className="cls-project-information">

              <span className="cls-eyebrow">
                {activeScript.brand} / {activeScript.format}
              </span>

              <h2>{activeScript.title}</h2>

              <blockquote>
                “{activeScript.tagline}”
              </blockquote>

              <div className="cls-project-meta">

                <div>
                  <span>GENRE</span>
                  <strong>{activeScript.genre}</strong>
                </div>

                <div>
                  <span>TONE</span>
                  <strong>{activeScript.tone}</strong>
                </div>

                {activeScript.duration && (
                  <div>
                    <span>DURATION</span>
                    <strong>{activeScript.duration}</strong>
                  </div>
                )}

                <div>
                  <span>SCRIPT LENGTH</span>
                  <strong>{activeScript.pages} pages</strong>
                </div>

              </div>

              <div className="cls-project-description">

                <h4>THE CONCEPT</h4>
                <p>{activeScript.concept}</p>

                <h4>THE CREATIVE APPROACH</h4>
                <p>{activeScript.approach}</p>

              </div>

              <div className="cls-skill-tags">

                {activeScript.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}

              </div>

            </div>

            {/* SCREENPLAY EXCERPT */}

            <div className="cls-screenplay">

              <div className="cls-screenplay-header">
                <span>ORIGINAL SCRIPT / EXCERPT</span>
                <FileText size={18} />
              </div>

              <div className="cls-screenplay-paper">

                <div className="cls-screenplay-title">

                  <h3>{activeScript.title}</h3>

                  <p>Written by Samarth Joshi</p>

                  <span>CL STUDIOS</span>

                </div>

                <div className="cls-screenplay-dialogue">

                  {activeScript.excerpt.map((line, index) => (

                    line.action ? (

                      <p
                        className="cls-script-action"
                        key={index}
                      >
                        {line.action}
                      </p>

                    ) : (

                      <div
                        className="cls-dialogue-block"
                        key={index}
                      >

                        <strong>{line.character}</strong>

                        <p>{line.dialogue}</p>

                      </div>

                    )

                  ))}

                </div>

                <div className="cls-screenplay-footer">
                  <span>SCREENPLAY EXCERPT</span>
                  <span>{activeScript.number}</span>
                </div>

              </div>

            </div>

          </div>

          {/* PDF ACTIONS */}

          <div className="cls-pdf-actions">
            <button
              type="button"
              className="cls-primary-link"
              onClick={() => setShowPDF(!showPDF)}
              aria-expanded={showPDF}
            >
              <FileText size={18} />
              {showPDF
                ? "CLOSE SCREENPLAY"
                : "READ COMPLETE SCREENPLAY"}
            </button>
          </div>

          {showPDF && (

            <div className="cls-pdf-viewer">

              <div className="cls-pdf-viewer-header">
                <span>
                  ORIGINAL SCREENPLAY / {activeScript.title}
                </span>

                <span>{activeScript.pages} PAGES</span>
              </div>

              <iframe
                key={activeScript.id}
                src={activeScript.pdf}
                title={`${activeScript.title} original screenplay`}
                loading="lazy"
              />

            </div>

          )}

        </div>

      </section>

      {/* SCOPE OF WORK */}

      <section className="cls-section cls-scope">

        <span className="cls-eyebrow">
          02 / THE CREATIVE TOOLKIT
        </span>

        <h2>MORE THAN JUST WORDS.</h2>

        <div className="cls-scope-grid">

          {[
            {
              title: "Creative Conceptualisation",
              description:
                "Developing the central idea that shapes a film or campaign.",
            },
            {
              title: "Screenwriting",
              description:
                "Structuring scenes, characters and narratives for visual storytelling.",
            },
            {
              title: "Dialogue Writing",
              description:
                "Creating conversations that feel natural, purposeful and human.",
            },
            {
              title: "Brand Storytelling",
              description:
                "Connecting brand messages with meaningful stories.",
            },
            {
              title: "Advertising Copy",
              description:
                "Crafting memorable lines, product messaging and campaign communication.",
            },
            {
              title: "Creative Strategy",
              description:
                "Connecting the audience, the message and the creative format.",
            },
          ].map((item, index) => (

            <div className="cls-scope-card" key={item.title}>

              <span>
                {String(index + 1).padStart(2, "0")}
              </span>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

            </div>

          ))}

        </div>

      </section>

      {/* VISIT CL STUDIOS */}

      <section className="cls-visit">

        <div className="cls-visit-logo">
          <img
            src="/images/brands/cl-studios.png"
            alt="CL Studios"
          />
        </div>

        <div className="cls-visit-content">

          <span className="cls-eyebrow">
            BEYOND THE SCRIPT
          </span>

          <h2>FROM WORDS TO FRAMES.</h2>

          <p>
            Explore the wider creative work of CL Studios,
            including visual storytelling, brand films
            and creative productions.
          </p>

          <div className="cls-visit-links">

            {STUDIO_WEBSITE && (
              <a
                href={STUDIO_WEBSITE}
                target="_blank"
                rel="noreferrer"
                className="cls-primary-link"
              >
                <Globe size={18} />
                VISIT CL STUDIOS WEBSITE
                <ArrowUpRight size={18} />
              </a>
            )}

            <a
              href={STUDIO_INSTAGRAM}
              target="_blank"
              rel="noreferrer"
              className="cls-secondary-link"
            >
              <Camera size={18} />
              CL STUDIOS ON INSTAGRAM
              <ArrowUpRight size={18} />
            </a>

          </div>

        </div>

      </section>

      {/* END FRAME */}

      <section className="cls-end-frame">

        <Clapperboard size={34} />

        <h2>AND... CUT.</h2>

        <span className="cls-handwritten">
          Until the next story.
        </span>

        <span className="cls-end-credit">
          WRITTEN BY SAMARTH JOSHI / CL STUDIOS
        </span>

      </section>

    </div>
  );
}
