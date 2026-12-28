import { TwoWeekCalendar } from "../components/TwoWeekCalendar";
import { projects as seedProjects, student } from "../data";

type Task = (typeof seedProjects)[number];

export function HomePage({
  tasks,
  onToggle,
}: {
  tasks: Task[];
  onToggle: (id: string) => void;
}) {
  return (
    <div className="page">
      <header>
        <p className="section-label" style={{ marginLeft: 0 }}>
          {student.programme} · {student.year}
        </p>
        <h1 className="large-title">{student.semester}</h1>
      </header>

      <TwoWeekCalendar />

      <section className="section">
        <h2 className="section-label">To-do</h2>
        <ul className="grouped">
          {tasks.map((task) => (
            <li key={task.id}>
              <button
                type="button"
                className={task.done ? "row-button task done" : "row-button task"}
                onClick={() => onToggle(task.id)}
              >
                <span className={task.done ? "check on" : "check"} />
                <span className="row-main">
                  <span className="row-title">{task.title}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}