import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { courses, type Material } from "../data";

type Tab = "materials" | "assignments" | "grades";

function collectionLabel(key: string) {
  const fixed: Record<string, string> = {
    predavanja: "Predavanja",
    vjezbe: "Vježbe",
    ispit: "Ispit",
    other: "Materijali",
  };
  return fixed[key] ?? key.charAt(0).toUpperCase() + key.slice(1);
}

function materialKindLabel(kind: Material["kind"]) {
  if (kind === "Exercise") return "Vježba";
  if (kind === "Exam") return "Ispit";
  return "Predavanje";
}

function groupMaterials(materials: Material[]) {
  const order = ["predavanja", "vjezbe", "ispit", "other"];
  const buckets = new Map<string, Material[]>();
  for (const item of materials) {
    const key = item.collection ?? "other";
    const list = buckets.get(key) ?? [];
    list.push(item);
    buckets.set(key, list);
  }
  return order
    .filter((key) => buckets.has(key))
    .map((key) => ({
      key,
      label: collectionLabel(key),
      items: buckets.get(key) ?? [],
    }));
}

function folderUrlForMaterial(course: (typeof courses)[number], item: Material) {
  return (
    item.openUrl ??
    course.materialFolders?.find((folder) => folder.id === item.collection)?.url
  );
}

export function CoursePage({
  submitted,
  onSubmit,
}: {
  submitted: Record<string, string>;
  onSubmit: (id: string) => void;
}) {
  const { courseId } = useParams();
  const course = courses.find((item) => item.id === courseId);
  const [tab, setTab] = useState<Tab>("materials");
  const [previewId, setPreviewId] = useState<string | null>(null);
  const [peekId, setPeekId] = useState<string | null>(null);

  if (!course) {
    return (
      <div className="page">
        <p>This course is not in the prototype.</p>
        <Link className="nav-back" to="/courses">
          Courses
        </Link>
      </div>
    );
  }

  const preview = course.materials.find((item) => item.id === previewId);
  const peek = course.assignments.find((item) => item.id === peekId);

  return (
    <div className="page">
      <Link className="nav-back" to="/courses">
        ‹ Courses
      </Link>
      <header>
        <p className="section-label" style={{ marginLeft: 0 }}>
          {course.code}
        </p>
        <h1 className="large-title">{course.title}</h1>
        {course.studio ? <p className="subtitle">{course.studio}</p> : null}
      </header>

      <div className="segmented" role="tablist" aria-label="Course sections">
        {(
          [
            ["materials", "Materials"],
            ["assignments", "Assignments"],
            ["grades", "Grades"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            className={tab === id ? "on" : ""}
            onClick={() => setTab(id)}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === "materials" && course.materials.length === 0 && (
        <p className="subtitle">
          Materijali još nisu povezani. U pilotu dodajte SharePoint poveznice za prezentacije.
        </p>
      )}

      {tab === "materials" && course.materials.length > 0 && (
        <>
          {groupMaterials(course.materials).map((group) => (
            <section key={group.key} className="section">
              <h2 className="section-label">{group.label}</h2>
              <div className="table-card">
                <table className="table">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Material</th>
                      <th />
                    </tr>
                  </thead>
                  <tbody>
                    {group.items.map((item) => (
                      <tr key={item.id}>
                        <td>{item.week}</td>
                        <td>
                          {item.title}
                          <p className="quiet">
                            {materialKindLabel(item.kind)} · {item.pages}
                          </p>
                        </td>
                        <td className="material-actions">
                          {item.openUrl && (
                            <a
                              className="minimal-button tint"
                              href={item.openUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              Open
                            </a>
                          )}
                          <button
                            className="minimal-button"
                            type="button"
                            onClick={() => setPreviewId(item.id)}
                          >
                            Info
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          ))}
        </>
      )}

      {tab === "assignments" && course.assignments.length === 0 && (
        <p className="subtitle">Zadaci za ovaj kolegij bit će dodani tijekom semestra.</p>
      )}

      {tab === "assignments" && course.assignments.length > 0 && (
        <div className="table-card">
          <table className="table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Due</th>
                <th />
                <th>Submission</th>
                <th>Grade</th>
              </tr>
            </thead>
            <tbody>
              {course.assignments.map((item) => (
                <tr key={item.id}>
                  <td>{item.title}</td>
                  <td>{item.due}</td>
                  <td>
                    <button className="link-button" type="button" onClick={() => setPeekId(item.id)}>
                      Details
                    </button>
                  </td>
                  <td>
                    {submitted[item.id] ? (
                      <span className="quiet">{submitted[item.id]}</span>
                    ) : (
                      <button className="minimal-button tint" type="button" onClick={() => onSubmit(item.id)}>
                        Submit
                      </button>
                    )}
                  </td>
                  <td>{item.grade ?? "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === "grades" && course.assignments.length === 0 && (
        <p className="subtitle">Nema zabilježenih ocjena za ovaj kolegij.</p>
      )}

      {tab === "grades" && course.assignments.length > 0 && (
        <div className="table-card">
          <table className="table">
            <thead>
              <tr>
                <th>Assignment</th>
                <th>Due</th>
                <th>Grade</th>
              </tr>
            </thead>
            <tbody>
              {course.assignments.map((item) => (
                <tr key={item.id}>
                  <td>{item.title}</td>
                  <td>{item.due}</td>
                  <td>{item.grade ?? "Not returned"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {preview && (
        <div className="sheet-back centered" onClick={() => setPreviewId(null)}>
          <div className="sheet" onClick={(event) => event.stopPropagation()}>
            <p className="section-label" style={{ marginLeft: 0 }}>
              Week {preview.week} · {preview.kind}
            </p>
            <h2>{preview.title}</h2>
            <p className="subtitle" style={{ marginBottom: 0 }}>
              {preview.note}
            </p>
            <div className="preview">PDF na SharePointu</div>
            <div className="sheet-actions">
              <button className="text-button" type="button" onClick={() => setPreviewId(null)}>
                Close
              </button>
              {preview && folderUrlForMaterial(course, preview) && (
                <a
                  className="fill-button"
                  style={{ width: "auto", minHeight: 44, padding: "10px 20px" }}
                  href={folderUrlForMaterial(course, preview)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open folder
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      {peek && (
        <div className="sheet-back" onClick={() => setPeekId(null)}>
          <div className="sheet" onClick={(event) => event.stopPropagation()}>
            <div className="sheet-handle" />
            <p className="section-label" style={{ marginLeft: 0 }}>
              Due {peek.due}
            </p>
            <h2>{peek.title}</h2>
            <p className="subtitle" style={{ marginBottom: 0 }}>
              {peek.description}
            </p>
            <div className="sheet-actions">
              <button className="text-button" type="button" onClick={() => setPeekId(null)}>
                Close
              </button>
              <button
                className="fill-button"
                type="button"
                style={{ width: "auto", minHeight: 44, padding: "10px 20px" }}
                onClick={() => {
                  onSubmit(peek.id);
                  setPeekId(null);
                }}
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}