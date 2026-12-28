import { Link } from "react-router-dom";
import { courses, student, studomatUrl } from "../data";

export function ProfilePage({ name, email }: { name: string; email: string }) {
  return (
    <div className="page">
      <header>
        <h1 className="large-title">Your standing</h1>
        <a
          className="studomat-link"
          href={studomatUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Ocjene i status — Studomat
        </a>
        <p className="subtitle">Profil i semestar. Službene ocjene i položenost vode se u Studomatu.</p>
      </header>

      <section className="section">
        <h2 className="section-label">Profil</h2>
        <ul className="grouped">
          <li>
            <div className="row-link">
              <span className="row-main">
                <span className="row-title">{name}</span>
                <span className="row-detail">{email}</span>
              </span>
            </div>
          </li>
          <li>
            <div className="row-link">
              <span className="row-main">
                <span className="row-title">{student.programme}</span>
                <span className="row-detail">
                  {student.semester} · {student.year}
                </span>
              </span>
            </div>
          </li>
          <li>
            <div className="row-link">
              <span className="row-main">
                <span className="row-title">Upisani kolegiji</span>
                <span className="row-detail">{courses.length} kolegija (u ovom LMS-u)</span>
              </span>
            </div>
          </li>
          <li>
            <Link className="row-link chevron" to="/privacy">
              <span className="row-main">
                <span className="row-title">Privatnost (pilot)</span>
                <span className="row-detail">Podaci samo u ovom pregledniku</span>
              </span>
            </Link>
          </li>
        </ul>
      </section>
    </div>
  );
}