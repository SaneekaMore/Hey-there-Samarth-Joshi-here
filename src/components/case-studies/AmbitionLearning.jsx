
import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Camera as Instagram,
  Heart,
  MessageCircle,
  Send,
  Bookmark,
  MoreHorizontal,
} from "lucide-react";

import "./FutureLeadersClub.css";

const BASE = "/images/projects/future-leaders-club";

const slides = [
  {
    image: "lemonade-01.webp",
    label: "The opening hook",
  },
  {
    image: "lemonade-02.webp",
    label: "Understanding costs",
  },
  {
    image: "lemonade-03.webp",
    label: "Understanding sales",
  },
  {
    image: "lemonade-04.webp",
    label: "Calculating profit",
  },
  {
    image: "lemonade-05.webp",
    label: "Understanding risk",
  },
  {
    image: "lemonade-06.webp",
    label: "The takeaway",
  },
];

export default function AmbitionLearning() {
  const [activeSlide, setActiveSlide] = useState(0);

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % slides.length);
  };

  const previousSlide = () => {
    setActiveSlide(
      (prev) => (prev - 1 + slides.length) % slides.length
    );
  };

  return (
    <div className="flc-case">

      {/* HERO */}

      <section className="flc-hero">
        <div className="flc-hero-content">
          <span className="flc-eyebrow">
            SELECTED WORK / 02
          </span>

          <div className="flc-brand-logo">
            <img
              src="/images/brands/future-leaders-club.png"
              alt="Future Leaders Club"
            />
          </div>

          <span className="flc-eyebrow">
            SOCIAL MEDIA & CONTENT COPYWRITING
          </span>

          <h1>
            SMALL IDEAS.
            <br />
            <span>BIG LESSONS.</span>
          </h1>

          <p>
            Making financial literacy, entrepreneurship and
            everyday decision-making approachable through
            relatable stories and engaging social media content.
          </p>

          <div className="flc-tags">
            <span>Educational Content</span>
            <span>Social Copywriting</span>
            <span>Campaign Communication</span>
          </div>
        </div>

        <div className="flc-hero-art">
          <img
            src={`${BASE}/lemonade-01.webp`}
            alt="Future Leaders Club lemonade stand campaign"
          />
          <span className="flc-art-note">
            Learning starts with curiosity.
          </span>
        </div>
      </section>

      {/* PROJECT OVERVIEW */}

      <section className="flc-overview">
        <div>
          <span>BRAND</span>
          <strong>Future Leaders Club</strong>
        </div>

        <div>
          <span>INDUSTRY</span>
          <strong>Education & Learning</strong>
        </div>

        <div>
          <span>AUDIENCE</span>
          <strong>Young Learners & Families</strong>
        </div>

        <div>
          <span>FORMAT</span>
          <strong>Social Media Content</strong>
        </div>
      </section>

      {/* CREATIVE APPROACH */}

      <section className="flc-section flc-strategy">
        <div>
          <span className="flc-eyebrow">
            THE CREATIVE APPROACH
          </span>

          <h2>
            Make learning feel
            <br />
            less like learning.
          </h2>
        </div>

        <div className="flc-strategy-copy">
          <p>
            Business and finance can sound complicated,
            especially to younger audiences. But the
            fundamentals are already present in everyday life.
          </p>

          <p>
            A lemonade stand becomes a lesson in
            entrepreneurship. Finding ₹500 becomes a
            conversation about money. A masterclass becomes
            an invitation for families to learn together.
          </p>

          <p>
            The common thread is simple communication,
            familiar situations and questions that encourage
            people to think.
          </p>
        </div>
      </section>

      {/* LEMONADE CAROUSEL */}

      <section className="flc-section flc-carousel-section">

        <div className="flc-section-heading">
          <span className="flc-eyebrow">
            01 / EDUCATIONAL CAROUSEL
          </span>

          <h2>
            Can a lemonade stand make you a business owner?
          </h2>

          <p>
            A six-slide educational carousel introducing
            investment, sales, profit and business risk
            through a familiar everyday example.
          </p>
        </div>

        <div className="flc-carousel-layout">

          {/* INSTAGRAM POST */}

          <div className="flc-instagram-post">

            <div className="flc-instagram-header">
              <img
                src="/images/brands/future-leaders-club.png"
                alt=""
              />

              <div>
                <strong>Future Leaders Club</strong>
                <small>Educational carousel</small>
              </div>

              <MoreHorizontal size={23} />
            </div>

            <div className="flc-slide-viewer">

              <img
                src={`${BASE}/${slides[activeSlide].image}`}
                alt={slides[activeSlide].label}
              />

              <span className="flc-slide-counter">
                {activeSlide + 1}/{slides.length}
              </span>

              <button
                type="button"
                className="flc-slide-arrow flc-slide-prev"
                onClick={previousSlide}
                aria-label="Previous slide"
              >
                <ArrowLeft size={20} />
              </button>

              <button
                type="button"
                className="flc-slide-arrow flc-slide-next"
                onClick={nextSlide}
                aria-label="Next slide"
              >
                <ArrowRight size={20} />
              </button>

            </div>

            <div className="flc-instagram-actions">

              <div className="flc-social-icons" aria-hidden="true">
                <Heart size={23} />
                <MessageCircle size={23} />
                <Send size={23} />
              </div>

              <div className="flc-dots">
                {slides.map((slide, index) => (
                  <button
                    type="button"
                    key={slide.image}
                    className={
                      index === activeSlide ? "active" : ""
                    }
                    onClick={() => setActiveSlide(index)}
                    aria-label={`View slide ${index + 1}`}
                    aria-pressed={index === activeSlide}
                  />
                ))}
              </div>

              <Bookmark size={23} aria-hidden="true" />

            </div>

            <div className="flc-instagram-caption">
              <strong>Future Leaders Club</strong>
              <p>
                Can a lemonade stand make you a business owner? 🍋
              </p>

              <small>Portfolio preview · Original creative</small>
            </div>

          </div>

          {/* CAROUSEL DETAILS */}

          <div className="flc-carousel-details">

            <span className="flc-eyebrow">
              THE STORY, SLIDE BY SLIDE
            </span>

            <h3 aria-live="polite">
              {String(activeSlide + 1).padStart(2, "0")} /
              {" "}{slides[activeSlide].label}
            </h3>

            <div className="flc-thumbnails">
              {slides.map((slide, index) => (
                <button
                  type="button"
                  key={slide.image}
                  className={`flc-thumbnail ${
                    index === activeSlide ? "active" : ""
                  }`}
                  onClick={() => setActiveSlide(index)}
                  aria-label={slide.label}
                  aria-pressed={index === activeSlide}
                >
                  <img
                    src={`${BASE}/${slide.image}`}
                    alt={slide.label}
                    loading="lazy"
                  />
                  <span>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </button>
              ))}
            </div>

            <a
              className="flc-view-original"
              href={`${BASE}/${slides[activeSlide].image}`}
              target="_blank"
              rel="noreferrer"
            >
              VIEW ORIGINAL CREATIVE
              <ArrowUpRight size={17} />
            </a>

            <p className="flc-handwritten">
              One simple story. Six little lessons.
            </p>

          </div>
        </div>
      </section>

      {/* FINANCIAL LITERACY STORY */}

      <section className="flc-section flc-story-section">

        <div className="flc-story-content">
          <span className="flc-eyebrow">
            02 / INSTAGRAM STORY
          </span>

          <h2>
            YOU FIND ₹500
            <br />
            IN YOUR POCKET.
          </h2>

          <h3>What do you do with it?</h3>

          <p>
            A question-led financial literacy creative
            that turns an everyday situation into an
            opportunity to think about money and
            personal financial decisions.
          </p>

          <div className="flc-copy-note">
            <span>THE COPY APPROACH</span>
            <p>
              Start with a relatable situation rather than
              a financial definition. Let the question
              encourage the audience to think.
            </p>
          </div>

          <a
            className="flc-view-original"
            href={`${BASE}/financial-literacy-story.webp`}
            target="_blank"
            rel="noreferrer"
          >
            VIEW ORIGINAL STORY
            <ArrowUpRight size={17} />
          </a>
        </div>

        <div className="flc-phone">

          <div className="flc-phone-screen">

            <img
              src={`${BASE}/financial-literacy-story.webp`}
              alt="You find ₹500 in your pocket. What do you do with it?"
              loading="lazy"
            />

            <div className="flc-story-progress" />

            <div className="flc-story-header">
              <Instagram size={16} />
              <span>Future Leaders Club</span>
            </div>

          </div>
        </div>

      </section>

      {/* EVOLOVE */}

      <section className="flc-section flc-evolove">

        <div className="flc-section-heading">

          <span className="flc-eyebrow">
            03 / PROMOTIONAL COMMUNICATION
          </span>

          <h2>EVOLOVE.</h2>

          <p className="flc-evolove-tagline">
            evolving with love, together.
          </p>

          <p>
            Promotional communication for a monthly
            masterclass covering finance, relationships
            and mental health, alongside a community
            invitation for families who attended
            Future Leaders Launchpad.
          </p>

        </div>

        <div className="flc-evolove-grid">

          <figure>
            <a
              href={`${BASE}/evolove-masterclass.webp`}
              target="_blank"
              rel="noreferrer"
            >
              <img
                src={`${BASE}/evolove-masterclass.webp`}
                alt="EVOLOVE monthly masterclass promotional creative"
                loading="lazy"
              />
            </a>

            <figcaption>
              <span>01 / MASTERCLASS PROMOTION</span>
              <ArrowUpRight size={18} />
            </figcaption>
          </figure>

          <figure>
            <a
              href={`${BASE}/evolove-community.webp`}
              target="_blank"
              rel="noreferrer"
            >
              <img
                src={`${BASE}/evolove-community.webp`}
                alt="EVOLOVE WhatsApp community invitation"
                loading="lazy"
              />
            </a>

            <figcaption>
              <span>02 / COMMUNITY INVITATION</span>
              <ArrowUpRight size={18} />
            </figcaption>
          </figure>

        </div>

        <div className="flc-evolove-notes">

          <div>
            <span>THE MESSAGE</span>
            <p>
              Learning and personal growth as a shared
              experience for the entire family.
            </p>
          </div>

          <div>
            <span>THE OFFER</span>
            <p>
              A monthly masterclass on relationships,
              finance and mental health.
            </p>
          </div>

          <div>
            <span>THE CALL TO ACTION</span>
            <p>JOIN WhatsApp Community to access.</p>
          </div>

        </div>

      </section>

      {/* DELIVERABLES */}

      <section className="flc-section flc-deliverables">

        <span className="flc-eyebrow">
          SCOPE OF WORK
        </span>

        <h2>Different formats. One clear message.</h2>

        <div className="flc-deliverable-list">
          {[
            "Social Media Copywriting",
            "Educational Carousel Copy",
            "Financial Literacy Content",
            "Instagram Story Copy",
            "Promotional Communication",
            "Campaign Messaging",
            "CTA Writing",
          ].map((item, index) => (
            <div key={item}>
              <span>
                {String(index + 1).padStart(2, "0")}
              </span>
              <strong>{item}</strong>
              <ArrowUpRight size={18} />
            </div>
          ))}
        </div>

        <p className="flc-handwritten">
          Good communication makes complicated things simple.
        </p>

      </section>

    </div>
  );
}
