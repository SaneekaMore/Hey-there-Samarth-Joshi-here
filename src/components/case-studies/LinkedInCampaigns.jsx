
import {
  Search,
  MoreHorizontal,
  Globe,
  Menu,
  ArrowUpRight,
} from "lucide-react";

import {
  linkedInAds,
  googleAds,
  campaignInfo,
} from "../../data/paidCampaigns";

import "./LinkedInCampaigns.css";

function LinkedInAd({ ad }) {
  return (
    <div className="pc-ad-wrapper">
      <div className="pc-ad-label">
        <span>LINKEDIN / {ad.number}</span>
        <span>SPONSORED POST</span>
      </div>

      <article className="pc-linkedin-card">
        <header className="pc-li-header">
          <div className="pc-report-logo">PE.</div>

          <div className="pc-li-account">
            <strong>PE Market Report 2025</strong>
            <small>Promoted · Preview</small>
          </div>

          <MoreHorizontal size={20} />
        </header>

        <div className="pc-li-caption">
          {ad.caption}
        </div>

        <div
          className={`pc-li-creative pc-creative-${ad.visual.theme}`}
        >
          <div className="pc-creative-top">
            <span>PRIVATE EQUITY</span>
            <span>2025</span>
          </div>

          <svg
            className="pc-creative-pattern"
            viewBox="0 0 320 220"
            aria-hidden="true"
          >
            {[40, 80, 120, 160, 200].map((y) => (
              <path
                key={y}
                d={`M0 ${y} H320`}
                stroke="currentColor"
                opacity=".12"
              />
            ))}

            {[40, 80, 120, 160, 200, 240, 280].map((x) => (
              <path
                key={x}
                d={`M${x} 0 V220`}
                stroke="currentColor"
                opacity=".12"
              />
            ))}

            <path
              d="M0 190 L65 155 L110 170 L180 80 L235 105 L320 20"
              stroke="currentColor"
              strokeWidth="2"
              fill="none"
              opacity=".25"
            />
          </svg>

          <div className="pc-creative-main">
            <span className="pc-creative-stat">
              {ad.visual.emphasis}
            </span>

            <h3>{ad.creative}</h3>
          </div>

          <div className="pc-creative-bottom">
            <span>MARKET REPORT 2025</span>
            <ArrowUpRight size={22} />
          </div>
        </div>

        <div className="pc-li-cta">
          <div>
            <strong>{ad.cta}</strong>
            <small>Private Equity Market Report</small>
          </div>

          <span className="pc-li-button">
            {ad.number === "02" ? "Learn more" : "Download"}
          </span>
        </div>

        <div className="pc-preview-label">
          ADVERTISEMENT MOCKUP
        </div>
      </article>
    </div>
  );
}

function GoogleLogo() {
  return (
    <div className="pc-google-logo" aria-label="Google">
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
    <div className="pc-google-wrapper">
      <div className="pc-ad-label">
        <span>GOOGLE / {ad.number}</span>
        <span>SEARCH AD</span>
      </div>

      <div className="pc-phone">
        <div className="pc-phone-screen">
          <div className="pc-phone-notch" />

          <div className="pc-google-header">
            <Menu size={17} />
            <GoogleLogo />
            <div className="pc-google-avatar">
              P
            </div>
          </div>

          <div className="pc-search-box">
            <Search size={15} />
            <span>{ad.keywords[0]}</span>
          </div>

          <div className="pc-search-tabs">
            <span className="pc-search-active">All</span>
            <span>News</span>
            <span>Images</span>
            <span>Videos</span>
          </div>

          <div className="pc-search-result">
            <strong className="pc-sponsored">
              Sponsored
            </strong>

            <div className="pc-result-account">
              <div className="pc-result-icon">
                <Globe size={17} />
              </div>

              <div>
                <strong>PE Market Report</strong>
                <small>Advertisement preview</small>
              </div>

              <MoreHorizontal size={17} />
            </div>

            <h3>{ad.headlines.join(" | ")}</h3>

            <p>{ad.descriptions.join(" ")}</p>
          </div>

          <div
            className="pc-search-placeholder"
            aria-hidden="true"
          >
            {[1, 2].map((item) => (
              <div
                className="pc-placeholder-result"
                key={item}
              >
                <span />
                <span />
                <span />
                <span />
              </div>
            ))}
          </div>

          <div className="pc-phone-footer">
            <span />
          </div>
        </div>
      </div>

      <div className="pc-keywords">
        <span className="pc-keyword-label">
          TARGET KEYWORDS
        </span>

        <div className="pc-keyword-list">
          {ad.keywords.map((keyword) => (
            <span key={keyword}>{keyword}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function LinkedInCampaigns() {
  return (
    <div className="pc-campaign">

      {/* CAMPAIGN INTRODUCTION */}

      <header className="pc-hero">
        <div className="pc-masthead">
          <span>FILE 05 / PAID MEDIA</span>
          <ArrowUpRight size={25} />
        </div>

        <div className="pc-hero-grid">
          <h1>
            WORDS THAT
            <br />
            <span>DRIVE ACTION.</span>
          </h1>

          <div className="pc-hero-copy">
            <p>
              One report. Multiple messages.
              Different platforms.
            </p>

            <span className="pc-handwritten">
              Every word has a job.
            </span>
          </div>
        </div>

        <div className="pc-brief">
          <div>
            <span>THE CAMPAIGN</span>
            <h2>{campaignInfo.name}</h2>
          </div>

          <div>
            <span>INDUSTRY</span>
            <p>{campaignInfo.category}</p>
          </div>

          <div>
            <span>PLATFORMS</span>
            <p>{campaignInfo.formats.join(" / ")}</p>
          </div>

          <div>
            <span>OBJECTIVE</span>
            <p>{campaignInfo.objective}</p>
          </div>
        </div>
      </header>

      {/* LINKEDIN CAMPAIGN */}

      <section className="pc-platform">
        <div className="pc-platform-heading">
          <div className="pc-linkedin-logo">in</div>

          <div>
            <span>01 / PAID SOCIAL</span>
            <h2>LinkedIn Campaigns</h2>
          </div>

          <span className="pc-ad-count">03 ADS</span>
        </div>

        <p className="pc-platform-intro">
          Three messaging approaches for a B2B
          financial-services audience, combining
          creative headlines, captions and
          calls to action.
        </p>

        <div className="pc-linkedin-grid">
          {linkedInAds.map((ad) => (
            <LinkedInAd key={ad.id} ad={ad} />
          ))}
        </div>
      </section>

      {/* GOOGLE SEARCH CAMPAIGN */}

      <section className="pc-platform pc-google-section">
        <div className="pc-platform-heading">
          <div className="pc-google-mark">
            <svg viewBox="0 0 64 64" aria-hidden="true">
              <path
                d="M25 9 L6 43 L23 53 L42 19 Z"
                fill="#fbbc04"
              />
              <path
                d="M25 9 Q34 3 40 13 L59 46 Q64 56 53 60 Q45 63 40 54 L21 21 Q17 13 25 9"
                fill="#4285f4"
              />
              <circle
                cx="15"
                cy="48"
                r="11"
                fill="#34a853"
              />
            </svg>
          </div>

          <div>
            <span>02 / PAID SEARCH</span>
            <h2>Google Search Ads</h2>
          </div>

          <span className="pc-ad-count">03 ADS</span>
        </div>

        <p className="pc-platform-intro">
          Keyword-led advertising copy presented
          in mobile search previews, with original
          headlines and descriptions.
        </p>

        <div className="pc-google-grid">
          {googleAds.map((ad) => (
            <GoogleAd key={ad.id} ad={ad} />
          ))}
        </div>
      </section>

      {/* DELIVERABLES */}

      <section className="pc-deliverables">
        <span>THE SCOPE OF WORK</span>

        <h2>Writing with intent.</h2>

        <div className="pc-deliverable-list">
          {campaignInfo.deliverables.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </section>

      <footer className="pc-footer">
        <p>
          Original advertising copy by Samarth Joshi.
          Platform layouts and creative graphics are
          reconstructed for portfolio presentation.
          Statistics are reproduced from the writing
          sample and have not been independently verified.
          No live campaign performance is represented.
        </p>

        <span className="pc-handwritten">
          Different platforms. Same purpose.
        </span>
      </footer>

    </div>
  );
}