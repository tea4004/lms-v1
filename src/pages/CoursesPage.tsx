import { Link } from "react-router-dom";
import { courses, student } from "../data";

export function CoursesPage() {
  return (
    <div className="page">
      <header>
        <h1 className="large-title">Courses</h1>
        <p className="subtitle">
          Kolegiji za {student.semester.toLowerCase()} — {courses.length} upisanih.
        </p>
      </header>

      <section className="section">
        <h2 className="section-label">Naziv kolegija</h2>
        <ul className="grouped">
          {courses.map((course) => (
            <li key={course.id}>
              <Link className="row-link chevron" to={`/courses/${course.id}`}>
                <span className="row-main">
                  <span className="row-title">{course.title}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}