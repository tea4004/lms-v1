import { Link } from "react-router-dom";
import {
  buildCalendarEvents,
  formatDayMonth,
  formatWeekday,
  getTwoWeekDays,
  isoDateLocal,
} from "../calendar";
import type { CalendarEvent } from "../data";
import type { CalendarEventKind } from "../data";

const kindLabel: Record<CalendarEventKind, string> = {
  assignment: "Zadatak",
  review: "Pregled",
  lecture: "Nastava",
};

function DayCell({
  day,
  isToday,
  events,
}: {
  day: Date;
  isToday: boolean;
  events: CalendarEvent[];
}) {
  const visible = events.slice(0, 2);
  const extra = events.length - visible.length;

  return (
    <article className={isToday ? "calendar-day is-today" : "calendar-day"}>
      <header className="calendar-day-head">
        <span className="calendar-weekday">{formatWeekday(day)}</span>
        <span className={isToday ? "calendar-date today" : "calendar-date"}>
          {day.getDate()}
        </span>
      </header>
      <ul className="calendar-events">
        {visible.length === 0 ? (
          <li className="calendar-empty">·</li>
        ) : (
          visible.map((event) => (
            <li key={event.id}>
              <Link
                className={`calendar-event kind-${event.kind}`}
                to={`/courses/${event.courseId}`}
                title={event.title}
              >
                <span className="calendar-event-title">{event.title}</span>
              </Link>
            </li>
          ))
        )}
        {extra > 0 && <li className="calendar-more">+{extra}</li>}
      </ul>
    </article>
  );
}

export function TwoWeekCalendar({ anchor = new Date() }: { anchor?: Date }) {
  const days = getTwoWeekDays(anchor);
  const eventsByDay = buildCalendarEvents(anchor);
  const todayIso = isoDateLocal(anchor);
  const weeks = [days.slice(0, 7), days.slice(7, 14)];
  const rangeEnd = days[days.length - 1];

  return (
    <section className="section calendar-section">
      <div className="calendar-head">
        <h2 className="section-label" style={{ margin: 0 }}>
          Sljedeća 2 tjedna
        </h2>
        <span className="meta">
          {formatDayMonth(days[0])} – {formatDayMonth(rangeEnd)}
        </span>
      </div>
      <div className="calendar-board">
        {weeks.map((week, index) => (
          <div className="calendar-week" key={index} aria-label={`Tjedan ${index + 1}`}>
            {week.map((day) => {
              const iso = isoDateLocal(day);
              return (
                <DayCell
                  key={iso}
                  day={day}
                  isToday={iso === todayIso}
                  events={eventsByDay.get(iso) ?? []}
                />
              );
            })}
          </div>
        ))}
      </div>
      <p className="calendar-legend fine" style={{ textAlign: "left", marginTop: 10 }}>
        {kindLabel.assignment} · {kindLabel.review} · {kindLabel.lecture} — dodirnite stavku za
        kolegij
      </p>
    </section>
  );
}