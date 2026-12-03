
import { useState } from "react";

import {
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  Search,
  MoreHorizontal,
  Globe,
  Heart,
  MessageCircle,
  Send,
  Bookmark,
  ShoppingCart,
  Menu,
  Mail,
  Check,
  Hammer,
  PaintRoller,
  Package,
  Maximize2,
} from "lucide-react";

import nook from "../../data/nookAndNail";
import "./NookAndNail.css";

// ==========================================
// REUSABLE COMPONENTS
// ==========================================

function Logo({ className = "" }) {
  return (
    <img
      src={nook.assets.logo}
      alt="Nook & Nail"
      className={`nn-logo ${className}`}
    />
  );
}

function Paragraphs({ items = [] }) {
  return (
    <div className="nn-paragraphs">
      {items.map((paragraph, index) => (
        <p key={index}>{paragraph}</p>
      ))}
    </div>
  );
}

function CTA({ children }) {
  return (
    <span className="nn-cta">
      {children}
      <ArrowUpRight size={15} />
    </span>
  );
}

function Section({ id, number, title, subtitle, children }) {
  return (
    <section id={`nn-${id}`} className="nn-section">
      <header className="nn-section-heading">
        <span className="nn-section-number">
          {number} / COPYWRITING
        </span>

        <h2>{title}</h2>

        {subtitle && <p>{subtitle}</p>}
      </header>

      {children}
    </section>
  );
}

function Asset({ src, alt, caption }) {
  return (
    <figure className="nn-asset">
      <a
        href={src}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`View full-size ${alt}`}
      >
        <img src={src} alt={alt} loading="lazy" />

        <span className="nn-expand">
          <Maximize2 size={17} />
          View full size
        </span>
      </a>

      <figcaption>{caption}</figcaption>
    </figure>
  );
}

function ExecutionLabel({ children }) {
  return (
    <div className="nn-execution-label">
      {children}
    </div>
  );
}

// ==========================================
// WEBSITE COPY
// ==========================================

function WebsitePreview() {
  const website = nook.website;

  const icons = [Hammer, PaintRoller, Package];

  return (
    <div className="nn-browser">
      <div className="nn-browser-bar">
        <div className="nn-browser-dots">
          <i />
          <i />
          <i />
        </div>

        <div className="nn-browser-address">
          Nook & Nail — Website concept
        </div>
      </div>

      <div className="nn-web-nav">
        <Logo />

        <div className="nn-web-nav-links">
          <span>Shop</span>
          <span>Projects & Ideas</span>
          <span>Home Essentials</span>
        </div>

        <div className="nn-web-icons">
          <Search size={19} />
          <ShoppingCart size={19} />
        </div>
      </div>

      <div className="nn-web-hero">
        <div>
          <span className="nn-eyebrow">
            THE WEEKEND STARTS HERE
          </span>

          <h3>{website.hero.headline}</h3>

          <p>{website.hero.copy}</p>

          <CTA>{website.hero.cta}</CTA>
        </div>

        <div className="nn-web-hero-art">
          <Hammer size={140} strokeWidth={1.2} />

          <span>PROJECT 01</span>
          <strong>LET'S GET IT DONE.</strong>
        </div>
      </div>

      <div className="nn-web-support">
        <h3>{website.supporting.headline}</h3>

        <Paragraphs items={website.supporting.paragraphs} />
      </div>

      <div className="nn-web-categories">
        <h3>{website.categories.headline}</h3>

        <div className="nn-three-grid">
          {website.categories.items.map((item, index) => {
            const Icon = icons[index];

            return (
              <div className="nn-web-category" key={item.title}>
                <Icon size={36} strokeWidth={1.5} />

                <h4>{item.title}</h4>

                <p>{item.copy}</p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="nn-web-closing">
        <h3>{website.closing.headline}</h3>

        <p>{website.closing.copy}</p>

        <CTA>{website.closing.cta}</CTA>
      </div>

      <ExecutionLabel>
        WEBSITE COPY / CONCEPT PREVIEW
      </ExecutionLabel>
    </div>
  );
}

// ==========================================
// GOOGLE SEARCH ADS
// ==========================================

function GoogleLogo() {
  return (
    <div className="nn-google-logo" aria-label="Google">
      <span>G</span>
      <span>o</span>
      <span>o</span>
      <span>g</span>
      <span>l</span>
      <span>e</span>
    </div>
  );
}

function GoogleAd({ ad }) {
  return (
    <div className="nn-google-wrapper">
      <ExecutionLabel>
        AD {ad.number} / {ad.label}
      </ExecutionLabel>

      <div className="nn-phone">
        <div className="nn-phone-screen">
          <div className="nn-phone-notch" />

          <div className="nn-google-header">
            <Menu size={17} />

            <GoogleLogo />

            <div className="nn-google-avatar">N</div>
          </div>

          <div className="nn-search-box">
            <Search size={15} />

            <span>{ad.label}</span>
          </div>

          <div className="nn-search-tabs">
            <strong>All</strong>
            <span>Shopping</span>
            <span>Images</span>
            <span>Videos</span>
          </div>

          <div className="nn-search-result">
            <strong className="nn-sponsored">
              Sponsored
            </strong>

            <div className="nn-search-account">
              <div className="nn-search-avatar">
                <Globe size={18} />
              </div>

              <div>
                <strong>Nook & Nail</strong>
                <small>Advertisement preview</small>
              </div>

              <MoreHorizontal size={18} />
            </div>

            <h3>{ad.headline}</h3>

            <p>{ad.description}</p>
          </div>

          <div className="nn-search-placeholders" aria-hidden="true">
            {[1, 2].map((item) => (
              <div key={item}>
                <i />
                <i />
                <i />
                <i />
              </div>
            ))}
          </div>

          <div className="nn-phone-home">
            <span />
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// META ADVERTISING
// ==========================================

function SocialHeader({ sponsored = false }) {
  return (
    <header className="nn-social-header">
      <div className="nn-social-avatar">
        <Hammer size={22} />
      </div>

      <div>
        <strong>Nook & Nail</strong>

        <small>
          {sponsored ? "Sponsored · Preview" : "Post preview"}
        </small>
      </div>

      <MoreHorizontal size={20} />
    </header>
  );
}

function MetaAd({ ad }) {
  return (
    <div className="nn-meta-wrapper">
      <ExecutionLabel>
        AD {ad.number} / {ad.label}
      </ExecutionLabel>

      <article className="nn-meta-card">
        <SocialHeader sponsored />

        <div className="nn-meta-caption">
          <Paragraphs items={ad.paragraphs} />
        </div>

        <div className={`nn-meta-creative nn-creative-${ad.number}`}>
          <Logo />

          <Hammer
            className="nn-creative-decoration"
            size={150}
            strokeWidth={1}
          />

          <h3>{ad.headline}</h3>

          <span>NOOK & NAIL</span>
        </div>

        <div className="nn-meta-cta">
          <div>
            <small>NOOK & NAIL</small>
            <strong>{ad.headline}</strong>
          </div>

          <span>{ad.cta}</span>
        </div>

        <ExecutionLabel>
          SPONSORED POST MOCKUP
        </ExecutionLabel>
      </article>
    </div>
  );
}

// ==========================================
// ORGANIC SOCIAL MEDIA
// ==========================================

function SocialActions() {
  return (
    <div className="nn-social-actions" aria-hidden="true">
      <Heart size={22} />
      <MessageCircle size={22} />
      <Send size={21} />
      <Bookmark size={22} />
    </div>
  );
}

function SocialPost({ post }) {
  return (
    <div className="nn-organic-wrapper">
      <ExecutionLabel>
        POST {post.number} / {post.label}
      </ExecutionLabel>

      <article className="nn-organic-card">
        <SocialHeader />

        <div className="nn-organic-art">
          <Logo />

          <h3>{post.paragraphs[0]}</h3>

          <span>THIS SATURDAY, NOT SOMEDAY.</span>
        </div>

        <SocialActions />

        <div className="nn-organic-caption">
          <strong>nookandnail</strong>

          <Paragraphs items={post.paragraphs} />
        </div>
      </article>
    </div>
  );
}

function SocialCarousel({ post }) {
  const [activeSlide, setActiveSlide] = useState(0);

  const total = post.slides.length;

  const slide = post.slides[activeSlide];

  function previous() {
    setActiveSlide((current) => (current - 1 + total) % total);
  }

  function next() {
    setActiveSlide((current) => (current + 1) % total);
  }

  return (
    <div className="nn-organic-wrapper">
      <ExecutionLabel>
        POST {post.number} / {post.label}
      </ExecutionLabel>

      <article className="nn-organic-card">
        <SocialHeader />

        <div
          className={`nn-carousel-art ${
            activeSlide % 2 === 0 ? "nn-slide-navy" : "nn-slide-yellow"
          }`}
          aria-live="polite"
        >
          <span className="nn-slide-counter">
            {activeSlide + 1}/{total}
          </span>

          <span className="nn-slide-brand">NOOK & NAIL</span>

          <h3>{slide.copy}</h3>

          <span className="nn-slide-footer">
            THE SATURDAY PROJECT LIST
          </span>
        </div>

        <div className="nn-carousel-controls">
          <button
            type="button"
            onClick={previous}
            aria-label="Previous slide"
          >
            <ArrowLeft size={19} />
          </button>

          <div className="nn-carousel-dots">
            {post.slides.map((item, index) => (
              <button
                key={item.number}
                type="button"
                className={activeSlide === index ? "active" : ""}
                onClick={() => setActiveSlide(index)}
                aria-label={`View slide ${index + 1}`}
                aria-pressed={activeSlide === index}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={next}
            aria-label="Next slide"
          >
            <ArrowRight size={19} />
          </button>
        </div>

        <SocialActions />

        <div className="nn-organic-caption">
          <strong>nookandnail</strong>

          <p>Carousel copy preview · {total} slides</p>
        </div>
      </article>
    </div>
  );
}

// ==========================================
// DISPLAY ADVERTISING
// ==========================================

function DisplayAd({ ad }) {
  return (
    <div>
      <ExecutionLabel>
        BANNER {ad.number}
      </ExecutionLabel>

      <div className={`nn-banner nn-banner-${ad.number}`}>
        <div>
          <Logo />

          <h3>{ad.headline}</h3>

          <p>{ad.copy}</p>

          <CTA>{ad.cta}</CTA>
        </div>

        <div className="nn-banner-art">
          <Hammer size={100} strokeWidth={1.3} />
        </div>
      </div>
    </div>
  );
}

// ==========================================
// OUTDOOR ADVERTISING
// ==========================================

function Billboard({ ad }) {
  return (
    <div className="nn-billboard-wrapper">
      <ExecutionLabel>
        OUTDOOR EXECUTION {ad.number}
      </ExecutionLabel>

      <div className="nn-billboard-scene">
        <div className="nn-billboard-cloud nn-cloud-one" />
        <div className="nn-billboard-cloud nn-cloud-two" />

        <div className={`nn-billboard nn-billboard-${ad.number}`}>
          <div className="nn-billboard-content">
            <h3>{ad.headline}</h3>

            <p>{ad.copy}</p>

            <Logo />
          </div>
        </div>

        <div className="nn-billboard-poles">
          <span />
          <span />
        </div>

        <div className="nn-billboard-ground" />
      </div>
    </div>
  );
}

// ==========================================
// PRINT COLLATERAL
// ==========================================

function PrintPreview({ item }) {
  return (
    <div>
      <ExecutionLabel>
        PRINT {item.number} / {item.format}
      </ExecutionLabel>

      <div className={`nn-print-stage nn-print-${item.number}`}>
        <article className="nn-print-paper">
          <Logo />

          <span className="nn-eyebrow">
            YOUR NEXT HOME PROJECT
          </span>

          <h3>{item.headline}</h3>

          <div className="nn-print-rule" />

          <Paragraphs items={item.paragraphs} />

          <div className="nn-print-closing">
            <Paragraphs items={item.closing} />
          </div>

          <span className="nn-print-bottom">
            TOOLS. SUPPLIES. INSPIRATION.
          </span>
        </article>
      </div>
    </div>
  );
}

// ==========================================
// EMAIL MARKETING
// ==========================================

function EmailPreview({ email }) {
  return (
    <div className="nn-email-wrapper">
      <ExecutionLabel>
        EMAIL {email.number} / {email.label}
      </ExecutionLabel>

      <article className="nn-email">
        <div className="nn-email-toolbar">
          <Mail size={18} />
          <span>Campaign email</span>
          <MoreHorizontal size={18} />
        </div>

        <div className="nn-email-inbox">
          <div className="nn-email-sender">
            <div className="nn-social-avatar">
              <Hammer size={19} />
            </div>

            <div>
              <strong>Nook & Nail</strong>
              <small>Newsletter preview</small>
            </div>
          </div>

          <small>SUBJECT LINE</small>
          <h3>{email.subject}</h3>

          <small>PREVIEW TEXT</small>
          <p>{email.preview}</p>
        </div>

        <div className="nn-email-body">
          <Logo />

          <div className="nn-email-hero">
            <h3>{email.subject}</h3>
          </div>

          <Paragraphs items={email.paragraphs} />

          <CTA>{email.cta}</CTA>
        </div>

        <div className="nn-email-footer">
          Nook & Nail · Email copy concept
        </div>
      </article>
    </div>
  );
}

// ==========================================
// PRODUCT COPY
// ==========================================

function ProductPreview({ product, index }) {
  const icons = [Hammer, PaintRoller, Package];

  const Icon = icons[index % icons.length];

  return (
    <article className="nn-product-card">
      <div className="nn-product-visual">
        <span>{product.category}</span>

        <Icon size={95} strokeWidth={1.3} />

        <small>PRODUCT {product.number}</small>
      </div>

      <div className="nn-product-content">
        <span className="nn-eyebrow">
          PRODUCT DESCRIPTION
        </span>

        <h3>{product.name}</h3>

        <Paragraphs items={product.paragraphs} />
      </div>
    </article>
  );
}

// ==========================================
// IN-STORE COMMUNICATION
// ==========================================

function InStorePreview() {
  const store = nook.inStore;

  return (
    <div className="nn-store-layout">
      <div className="nn-store-standee-wrapper">
        <ExecutionLabel>ENTRANCE STANDEE</ExecutionLabel>

        <div className="nn-store-standee">
          <Logo />

          <Hammer size={65} strokeWidth={1.5} />

          <h3>{store.standee.headline}</h3>

          <Paragraphs items={store.standee.copy} />
        </div>

        <div className="nn-standee-base" />
      </div>

      <div className="nn-store-signage">
        <ExecutionLabel>AISLE SIGNAGE</ExecutionLabel>

        {store.aisleSignage.map((item) => (
          <div className="nn-aisle-sign" key={item.category}>
            <span>{item.category}</span>

            <h3>{item.copy}</h3>

            <ArrowUpRight size={25} />
          </div>
        ))}
      </div>

      <div className="nn-store-shelf">
        <ExecutionLabel>SHELF TALKERS</ExecutionLabel>

        <div className="nn-three-grid">
          {store.shelfTalkers.map((copy) => (
            <div className="nn-shelf-talker" key={copy}>
              <Logo />
              <h3>{copy}</h3>
            </div>
          ))}
        </div>
      </div>

      <div className="nn-checkout">
        <ExecutionLabel>CHECKOUT COMMUNICATION</ExecutionLabel>

        <div className="nn-checkout-sign">
          <ShoppingCart size={42} strokeWidth={1.5} />

          <div>
            <h3>{store.checkout.headline}</h3>

            <Paragraphs items={store.checkout.paragraphs} />
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// CAMPAIGN ACTIVATION
// ==========================================

function CampaignActivation() {
  const activation = nook.activation;

  return (
    <section className="nn-activation">
      <header className="nn-section-heading">
        <span className="nn-section-number">
          BEYOND THE ADVERTISING
        </span>

        <h2>{activation.title}</h2>

        <p>{activation.description}</p>
      </header>

      <div className="nn-three-grid">
        <article className="nn-activation-card">
          <ExecutionLabel>01 / SOCIAL</ExecutionLabel>

          <h3>Start the conversation.</h3>

          <Paragraphs items={activation.socialPrompt} />
        </article>

        <article className="nn-activation-card">
          <ExecutionLabel>02 / IN-STORE</ExecutionLabel>

          <h3>{activation.inStorePrompt.headline}</h3>

          <p>{activation.inStorePrompt.description}</p>
        </article>

        <article className="nn-activation-card nn-project-list">
          <ExecutionLabel>03 / DIGITAL</ExecutionLabel>

          <h3>My Saturday Project List</h3>

          {activation.digitalChecklist.map((item) => (
            <div className="nn-checklist-line" key={item}>
              <span className="nn-check-square">
                <Check size={14} />
              </span>

              <span>{item}</span>
            </div>
          ))}
        </article>
      </div>
    </section>
  );
}

// ==========================================
// MAIN CASE STUDY
// ==========================================

export default function NookAndNail() {
  function scrollToSection(id) {
    const element = document.getElementById(`nn-${id}`);

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    element?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
  }

  return (
    <div className="nn-case-study">

      {/* ===============================
          CAMPAIGN MASTHEAD
      =============================== */}

      <div className="nn-masthead">
        <span>FILE 01 / INTEGRATED CAMPAIGN</span>
        <ArrowUpRight size={23} />
      </div>

      <div className="nn-brand-header">
        <Logo />

        <span>INDEPENDENT SPECULATIVE PROJECT</span>
      </div>

      {/* ===============================
          CAMPAIGN HERO
      =============================== */}

      <header className="nn-hero">
        <div className="nn-hero-copy">
          <span className="nn-eyebrow">
            AN INTEGRATED COPYWRITING CAMPAIGN
          </span>

          <h1>
            THIS SATURDAY,
            <br />
            <span>NOT SOMEDAY.</span>
          </h1>

          <Paragraphs items={nook.campaign.supportingCopy} />

          <CTA>{nook.campaign.cta}</CTA>
        </div>

        <div className="nn-hero-decoration" aria-hidden="true">
          <div className="nn-hero-calendar">
            <div className="nn-calendar-top">
              THE WEEKEND
            </div>

            <strong>SAT</strong>

            <span>MAKE IT COUNT.</span>

            <div className="nn-calendar-check">
              <Check size={50} strokeWidth={3} />
            </div>
          </div>

          <Hammer className="nn-hero-hammer" size={160} />
        </div>
      </header>

      {/* ===============================
          PROJECT INFORMATION
      =============================== */}

      <div className="nn-project-info">
        <div>
          <span>INDUSTRY</span>
          <strong>{nook.industry}</strong>
        </div>

        <div>
          <span>MARKET</span>
          <strong>{nook.market}</strong>
        </div>

        <div>
          <span>PRIMARY AUDIENCE</span>
          <strong>{nook.audience.primary}</strong>
        </div>

        <div>
          <span>PROJECT TYPE</span>
          <strong>Speculative campaign</strong>
        </div>
      </div>

      {/* ===============================
          CAMPAIGN THINKING
      =============================== */}

      <section className="nn-thinking">
        <header className="nn-section-heading">
          <span className="nn-section-number">
            THE STRATEGY
          </span>

          <h2>It starts with an unfinished project.</h2>
        </header>

        <div className="nn-thinking-intro">
          <Paragraphs items={nook.campaign.thought} />

          <div className="nn-brand-promise">
            <span>THE BRAND PROMISE</span>
            <h3>{nook.brandContext.promise}</h3>
          </div>
        </div>

        <div className="nn-thinking-grid">
          {nook.thinking.map((item) => (
            <article key={item.number}>
              <span>{item.number}</span>

              <h3>{item.title}</h3>

              <p>{item.copy}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ===============================
          ORIGINAL CAMPAIGN ARTWORK
      =============================== */}

      <section className="nn-showcase">
        <header className="nn-section-heading">
          <span className="nn-section-number">
            CAMPAIGN IN CONTEXT
          </span>

          <h2>One message. Multiple touchpoints.</h2>

          <p>
            Power drill campaign across e-commerce,
            mobile, in-store displays and aisle signage.
          </p>
        </header>

        <Asset
          src={nook.assets.omnichannel}
          alt="Nook & Nail omnichannel power drill campaign"
          caption="Supplied campaign artwork — illustrative product and retail executions."
        />

        <details className="nn-brand-details">
          <summary>
            <span>Explore the brand identity</span>
            <ArrowUpRight size={20} />
          </summary>

          <Asset
            src={nook.assets.brandIdentity}
            alt="Nook & Nail brand identity board"
            caption="Supporting visual identity, colour palette and typography."
          />
        </details>
      </section>

      {/* ===============================
          COPYWRITING INDEX
      =============================== */}

      <section className="nn-copy-index">
        <span className="nn-eyebrow">
          THE COPYWRITING PORTFOLIO
        </span>

        <h2>One idea. Ten executions.</h2>

        <p>
          Explore the campaign writing across digital,
          traditional and retail communication.
        </p>

        <nav aria-label="Campaign writing categories">
          {nook.sections.map((section) => (
            <button
              type="button"
              key={section.id}
              onClick={() => scrollToSection(section.id)}
            >
              <span>{section.number}</span>

              {section.label}

              <ArrowUpRight size={16} />
            </button>
          ))}
        </nav>
      </section>

      {/* ===============================
          01 — WEBSITE
      =============================== */}

      <Section
        id="website"
        number="01"
        title="Website Copy"
        subtitle="From the first impression to the final call to action."
      >
        <WebsitePreview />
      </Section>

      {/* ===============================
          02 — GOOGLE ADS
      =============================== */}

      <Section
        id="google"
        number="02"
        title="Google Search Ads"
        subtitle="Search-led copy for customers looking to start their next home project."
      >
        <div className="nn-three-grid">
          {nook.googleAds.map((ad) => (
            <GoogleAd key={ad.id} ad={ad} />
          ))}
        </div>
      </Section>

      {/* ===============================
          03 — META ADS
      =============================== */}

      <Section
        id="meta"
        number="03"
        title="Meta Advertising"
        subtitle="Relatable, inspirational and product-focused messaging."
      >
        <div className="nn-three-grid">
          {nook.metaAds.map((ad) => (
            <MetaAd key={ad.id} ad={ad} />
          ))}
        </div>
      </Section>

      {/* ===============================
          04 — ORGANIC SOCIAL
      =============================== */}

      <Section
        id="social"
        number="04"
        title="Organic Social Media"
        subtitle="Everyday observations turned into relatable brand conversations."
      >
        <div className="nn-three-grid">
          {nook.socialPosts.map((post) =>
            post.type === "carousel" ? (
              <SocialCarousel key={post.id} post={post} />
            ) : (
              <SocialPost key={post.id} post={post} />
            )
          )}
        </div>
      </Section>

      {/* ===============================
          05 — DISPLAY ADS
      =============================== */}

      <Section
        id="display"
        number="05"
        title="Display & Banner Ads"
        subtitle="Short, purposeful messaging designed for quick impressions."
      >
        <div className="nn-banner-stack">
          {nook.displayAds.map((ad) => (
            <DisplayAd key={ad.id} ad={ad} />
          ))}
        </div>
      </Section>

      {/* ===============================
          06 — OUTDOOR
      =============================== */}

      <Section
        id="outdoor"
        number="06"
        title="Outdoor Advertising"
        subtitle="Big ideas expressed in a few words."
      >
        <div className="nn-three-grid">
          {nook.outdoorAds.map((ad) => (
            <Billboard key={ad.id} ad={ad} />
          ))}
        </div>
      </Section>

      {/* ===============================
          07 — PRINT
      =============================== */}

      <Section
        id="print"
        number="07"
        title="Print Collateral"
        subtitle="Taking the campaign into customers' hands."
      >
        <div className="nn-two-grid">
          {nook.print.map((item) => (
            <PrintPreview key={item.id} item={item} />
          ))}
        </div>
      </Section>

      {/* ===============================
          08 — EMAIL
      =============================== */}

      <Section
        id="email"
        number="08"
        title="Email Marketing"
        subtitle="From the subject line to the final call to action."
      >
        <div className="nn-three-grid">
          {nook.emails.map((email) => (
            <EmailPreview key={email.id} email={email} />
          ))}
        </div>
      </Section>

      {/* ===============================
          09 — PRODUCT COPY
      =============================== */}

      <Section
        id="products"
        number="09"
        title="Product Descriptions"
        subtitle="Practical product communication with a human voice."
      >
        <div className="nn-three-grid">
          {nook.products.map((product, index) => (
            <ProductPreview
              key={product.id}
              product={product}
              index={index}
            />
          ))}
        </div>
      </Section>

      {/* ===============================
          10 — IN-STORE
      =============================== */}

      <Section
        id="instore"
        number="10"
        title="In-store Communication"
        subtitle="Keeping the campaign consistent throughout the retail experience."
      >
        <InStorePreview />
      </Section>

      {/* ===============================
          ACTIVATION
      =============================== */}

      <CampaignActivation />

      {/* ===============================
          CAMPAIGN ROLLOUT
      =============================== */}

      <section className="nn-rollout">
        <header className="nn-section-heading">
          <span className="nn-section-number">
            CAMPAIGN ROLLOUT
          </span>

          <h2>From reminder to action.</h2>
        </header>

        <div className="nn-three-grid">
          {nook.rollout.map((phase) => (
            <article className="nn-rollout-card" key={phase.number}>
              <span className="nn-phase-number">
                PHASE {phase.number}
              </span>

              <h3>{phase.title}</h3>

              <p>{phase.description}</p>

              <strong>{phase.message}</strong>
            </article>
          ))}
        </div>
      </section>

      {/* ===============================
          CLOSING THOUGHT
      =============================== */}

      <section className="nn-closing">
        <span className="nn-eyebrow">
          THE CLOSING THOUGHT
        </span>

        <Paragraphs items={nook.closing.paragraphs} />

        <h2>{nook.closing.finalLine}</h2>

        <Logo />

        <strong>{nook.closing.headline}</strong>
      </section>

      {/* ===============================
          PROJECT CREDITS
      =============================== */}

      <footer className="nn-credits">
        <div className="nn-credits-grid">
          <div>
            <span>CAMPAIGN</span>
            <h3>{nook.credits.campaign}</h3>
          </div>

          <div>
            <span>CREATIVE & COPYWRITING</span>
            <h3>{nook.credits.author}</h3>
          </div>

          <div>
            <span>ROLE</span>
            <p>{nook.credits.role}</p>
          </div>
        </div>

        <div className="nn-role-tags">
          {nook.credits.workShowcased.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>

        <div className="nn-disclosure">
          <strong>PROJECT DISCLOSURE</strong>

          <p>{nook.credits.disclosure}</p>

          <p>
            Advertising layouts are reconstructed for
            portfolio presentation. Product prices and
            ratings appearing in the supplied artwork
            are illustrative. No actual campaign
            performance is represented.
          </p>
        </div>
      </footer>
    </div>
  );
}
