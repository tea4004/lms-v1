export type Material = {
  id: string;
  title: string;
  week: string;
  kind: "Presentation" | "Exercise" | "Exam";
  collection?: string;
  pages: string;
  note: string;
  openUrl?: string;
};

export type MaterialFolderLink = {
  id: string;
  label: string;
  url: string;
};

export type Assignment = {
  id: string;
  title: string;
  description: string;
  due: string;
  dueDateIso?: string;
  grade: string | null;
};

export type CalendarEventKind = "assignment" | "review" | "lecture";

export type CalendarScheduleItem = {
  id: string;
  daysFromToday: number;
  title: string;
  courseId: string;
  kind: CalendarEventKind;
};

export type Course = {
  id: string;
  code: string;
  title: string;
  studio: string;
  materialFolders?: MaterialFolderLink[];
  materials: Material[];
  assignments: Assignment[];
};