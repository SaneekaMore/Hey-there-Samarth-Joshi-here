
import { useState, useRef, useEffect } from "react";
import {
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  Clock,
  BookOpen,
} from "lucide-react";

import { articles } from "../../data/editorial/articles";
import "./Editorial.css";

function getReadingTime(article) {
  const content = [
    article.title,
    article.description,
    ...article.blocks.map((block) =>
      block.type === "list"
        ? block.items.join(" ")
        : block.text
    ),
  ].join(" ");

  return Math.max(
    1,
    Math.ceil(content.trim().split(/\s+/).length / 200)
  );
}

function ArticleContent({ blocks }) {
  return blocks.map((block, index) => {
    switch (block.type) {
      case "heading":
        return <h2 key={index}>{block.text}</h2>;

      case "subheading":
        return <h3 key={index}>{block.text}</h3>;

      case "list":
        return (
          <ul key={index}>
            {block.items.map((item, itemIndex) => (
              <li key={itemIndex}>{item}</li>
            ))}
          </ul>
        );

      default:
        return <p key={index}>{block.text}</p>;
    }
  });
}

export default function TelecomEditorial() {
  const [activeArticle, setActiveArticle] = useState(null);
  const sectionRef = useRef(null);
  const headingRef = useRef(null);

  useEffect(() => {
    const scrollContainer =
      sectionRef.current?.closest(".project-detail-scroll");

    scrollContainer?.scrollTo({
      top: 0,
      behavior: "instant",
    });

    headingRef.current?.focus({
      preventScroll: true,
    });
  }, [activeArticle]);

  const currentIndex = articles.findIndex(
    (article) => article.id === activeArticle
  );

  const article = articles[currentIndex];

  return (
    <div className="ed-archive" ref={sectionRef}>

      {/* ARCHIVE VIEW */}

      {!article && (
        <>
          <header className="ed-hero">

            <div className="ed-masthead">
              <span>FILE 04 / EDITORIAL & SEO</span>
              <BookOpen size={23} />
            </div>

            <div className="ed-hero-grid">

              <h1 ref={headingRef} tabIndex={-1}>
                BIG SUBJECTS.
                <br />
                <span>BETTER WORDS.</span>
              </h1>

              <div className="ed-hero-copy">
                <p>
                  A collection of articles, blogs and
                  business writing across technology,
                  telecom and finance.
                </p>

                <span className="ed-handwritten">
                  Clarity over complexity. Always.
                </span>
              </div>

            </div>

          </header>

          <section className="ed-collection">

            <div className="ed-collection-header">
              <span>THE READING ROOM</span>
              <span>
                {String(articles.length).padStart(2, "0")}
                {" "}WRITING SAMPLES
              </span>
            </div>

            {articles.map((item, index) => (
              <button
                type="button"
                className="ed-article-card"
                key={item.id}
                onClick={() => setActiveArticle(item.id)}
              >

                <span className="ed-card-index">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="ed-card-content">

                  <div className="ed-card-category">
                    {item.category} / {item.format}
                  </div>

                  <h2>{item.title}</h2>

                  {item.description && (
                    <p>{item.description}</p>
                  )}

                  <div className="ed-card-meta">
                    <Clock size={14} />
                    {getReadingTime(item)} min read
                    <span>·</span>
                    Original writing sample
                  </div>

                </div>

                <div className="ed-card-arrow">
                  <ArrowUpRight size={28} />
                </div>

              </button>
            ))}

          </section>

          <footer className="ed-archive-footer">
            <span>RESEARCH / STRUCTURE / STORYTELLING</span>
            <span className="ed-handwritten">
              The words speak for themselves.
            </span>
          </footer>
        </>
      )}

      {/* FULL ARTICLE VIEW */}

      {article && (
        <div className="ed-reader">

          <nav className="ed-reader-nav">

            <button
              type="button"
              onClick={() => setActiveArticle(null)}
            >
              <ArrowLeft size={17} />
              BACK TO COLLECTION
            </button>

            <span>
              {String(currentIndex + 1).padStart(2, "0")}
              {" / "}
              {String(articles.length).padStart(2, "0")}
            </span>

          </nav>

          <article className="ed-manuscript">

            <header className="ed-reader-header">

              <div className="ed-reader-category">
                {article.category} / {article.format}
              </div>

              <h1 ref={headingRef} tabIndex={-1}>
                {article.title}
              </h1>

              {article.description && (
                <p className="ed-reader-deck">
                  {article.description}
                </p>
              )}

              <div className="ed-reader-byline">

                <div className="ed-author-avatar">
                  SJ<span>.</span>
                </div>

                <div>
                  <strong>Samarth Joshi</strong>
                  <small>Original writing sample</small>
                </div>

                <span className="ed-reader-time">
                  <Clock size={15} />
                  {getReadingTime(article)} min read
                </span>

              </div>

            </header>

            <div className="ed-article-body">
              <ArticleContent blocks={article.blocks} />
            </div>

            <div className="ed-end-mark">
              SJ<span>.</span>
            </div>

            {article.id === "investment-banking" && (
              <p className="ed-source-note">
                PR writing sample. Figures and quotations
                are reproduced from the original submission.
              </p>
            )}

            {article.descriptionLabel === "SEO meta description" && (
              <aside className="ed-seo-note">
                <span>ORIGINAL SEO META DESCRIPTION</span>
                <p>{article.description}</p>
              </aside>
            )}

          </article>

          <div className="ed-reader-bottom">

            <button
              type="button"
              onClick={() => setActiveArticle(null)}
            >
              <ArrowLeft size={17} />
              ALL ARTICLES
            </button>

            {currentIndex < articles.length - 1 && (
              <button
                type="button"
                onClick={() =>
                  setActiveArticle(
                    articles[currentIndex + 1].id
                  )
                }
              >
                NEXT ARTICLE
                <ArrowRight size={17} />
              </button>
            )}

          </div>

        </div>
      )}

    </div>
  );
}
