import { Link } from "react-router-dom";
import { externalLinks, news } from "../data";

export function ResourcesPage() {
  return (
    <div className="page">
      <header>
        <h1 className="large-title">Resources</h1>
        <p className="subtitle">Brze poveznice i obavijesti studentskih službi.</p>
      </header>

      <section className="section">
        <h2 className="section-label">Poveznice</h2>
        <ul className="grouped">
          {externalLinks.map((item) => (
            <li key={item.id}>
              <a
                className="row-link chevron"
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="row-main">
                  <span className="row-title">{item.title}</span>
                  <span className="row-detail">{item.detail}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="section">
        <h2 className="section-label">Pilot</h2>
        <ul className="grouped">
          <li>
            <Link className="row-link chevron" to="/privacy">
              <span className="row-main">
                <span className="row-title">Privatnost (pilot)</span>
                <span className="row-detail">Što se sprema u pregledniku</span>
              </span>
            </Link>
          </li>
        </ul>
      </section>

      <section className="section">
        <h2 className="section-label">Studentske službe</h2>
        <ul className="grouped news-feed">
          {news.map((item) => (
            <li key={item.id}>
              <article className="row-link news-item">
                <span className="row-main">
                  <span className="news-date">{item.date}</span>
                  <span className="row-title">{item.title}</span>
                  <span className="row-detail">{item.body}</span>
                </span>
              </article>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}