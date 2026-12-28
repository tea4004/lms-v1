import { calendarSchedule, courses, type CalendarEvent } from "./data";

export function isoDateLocal(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function getTwoWeekDays(anchor = new Date()): Date[] {
  const start = new Date(anchor);
  start.setHours(0, 0, 0, 0);
  return Array.from({ length: 14 }, (_, index) => {
    const day = new Date(start);
    day.setDate(start.getDate() + index);
    return day;
  });
}

const weekday = new Intl.DateTimeFormat("hr-HR", { weekday: "short" });

export function formatWeekday(date: Date): string {
  return weekday.format(date).replace(".", "");
}

export function formatDayMonth(date: Date): string {
  return new Intl.DateTimeFormat("hr-HR", {
    day: "numeric",
    month: "short",
  }).format(date);
}

function courseTitle(courseId: string): string {
  return courses.find((course) => course.id === courseId)?.title ?? "Kolegij";
}

export function buildCalendarEvents(anchor = new Date()): Map<string, CalendarEvent[]> {
  const map = new Map<string, CalendarEvent[]>();
  const start = new Date(anchor);
  start.setHours(0, 0, 0, 0);

  const push = (iso: string, event: CalendarEvent) => {
    const list = map.get(iso) ?? [];
    list.push(event);
    map.set(iso, list);
  };

  for (const item of calendarSchedule) {
    const day = new Date(start);
    day.setDate(start.getDate() + item.daysFromToday);
    push(isoDateLocal(day), {
      id: item.id,
      title: item.title,
      subtitle: courseTitle(item.courseId),
      courseId: item.courseId,
      kind: item.kind,
    });
  }

  for (const course of courses) {
    for (const assignment of course.assignments) {
      if (!assignment.dueDateIso) continue;
      push(assignment.dueDateIso, {
        id: `${course.id}-${assignment.id}`,
        title: assignment.title,
        subtitle: course.title,
        courseId: course.id,
        kind: "assignment",
      });
    }
  }

  for (const [iso, list] of map) {
    list.sort((a, b) => a.title.localeCompare(b.title, "hr"));
    map.set(iso, list);
  }

  return map;
}