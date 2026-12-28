import { courseMaterials } from "./data/courseMaterials";

export type {
  Assignment,
  CalendarEventKind,
  CalendarScheduleItem,
  Course,
  Material,
  MaterialFolderLink,
} from "./data/types";

export type CalendarEvent = {
  id: string;
  title: string;
  subtitle: string;
  courseId: string;
  kind: CalendarEventKind;
};

import type { CalendarEventKind, CalendarScheduleItem, Course } from "./data/types";

export const student = {
  semester: "I. semestar",
  year: "2025./2026.",
  programme: "Arhitektura",
};

/** Official grades and standing (promijenite URL ako fakultet koristi drugu instancu). */
export const studomatUrl = "https://studomat.unizg.hr/";

const emptyCourse = (
  id: string,
  title: string,
  studio = "Materijali na SharePointu",
): Course => ({
  id,
  code: "I. sem.",
  title,
  studio,
  materials: [],
  assignments: [],
});

/** Anchored to “today” when the app loads — fills the home two-week calendar. */
export const calendarSchedule: CalendarScheduleItem[] = [
  {
    id: "cal-1",
    daysFromToday: 0,
    title: "Predavanje — uvod u konstrukcije",
    courseId: "arh-konstrukcije-i",
    kind: "lecture",
  },
  {
    id: "cal-2",
    daysFromToday: 1,
    title: "Predaja skica prostora",
    courseId: "crtanje-i",
    kind: "assignment",
  },
  {
    id: "cal-3",
    daysFromToday: 2,
    title: "Pin-up — prvi koncept",
    courseId: "arh-projektiranje-i",
    kind: "review",
  },
  {
    id: "cal-4",
    daysFromToday: 4,
    title: "Kolokvij (pisani dio)",
    courseId: "matematika",
    kind: "assignment",
  },
  {
    id: "cal-5",
    daysFromToday: 5,
    title: "Radionica nacrtne geometrije",
    courseId: "nacrtna-geometrija",
    kind: "lecture",
  },
  {
    id: "cal-6",
    daysFromToday: 7,
    title: "Esej — zagrebački prostor",
    courseId: "hrv-prostor-zagreb",
    kind: "assignment",
  },
  {
    id: "cal-7",
    daysFromToday: 8,
    title: "Prezentacija — povijest I",
    courseId: "povijest-arhitekture-i",
    kind: "review",
  },
  {
    id: "cal-8",
    daysFromToday: 9,
    title: "Vježba nosivosti",
    courseId: "nosive-konstrukcije-i",
    kind: "assignment",
  },
  {
    id: "cal-9",
    daysFromToday: 10,
    title: "Oralni ispit (engleski)",
    courseId: "engleski-i",
    kind: "assignment",
  },
  {
    id: "cal-10",
    daysFromToday: 12,
    title: "Predaja crteža u A3",
    courseId: "crtanje-i",
    kind: "assignment",
  },
  {
    id: "cal-11",
    daysFromToday: 13,
    title: "Test — uvod u računalo",
    courseId: "uvod-racunalo",
    kind: "assignment",
  },
];

const courseDefs: { id: string; title: string; studio?: string }[] = [
  { id: "arh-konstrukcije-i", title: "Arhitektonske konstrukcije i materijali I", studio: "" },
  { id: "arh-projektiranje-i", title: "Arhitektonsko projektiranje I" },
  { id: "crtanje-i", title: "Crtanje I" },
  { id: "engleski-i", title: "Engleski jezik za arhitekturu I" },
  { id: "hrv-prostor-zagreb", title: "Hrvatski prostor i arhitektura - Zagreb" },
  { id: "matematika", title: "Matematika" },
  { id: "nosive-konstrukcije-i", title: "Nosive konstrukcije I" },
  { id: "nacrtna-geometrija", title: "Osnove nacrtne geometrije" },
  { id: "povijest-arhitekture-i", title: "Povijest arhitekture I" },
  { id: "tzk-i", title: "Tjelesna i zdravstvena kultura I" },
  { id: "uvod-racunalo", title: "Uvod u primjenu računala" },
];

export const courses: Course[] = courseDefs.map(({ id, title, studio }) => {
  const { materialFolders, materials } = courseMaterials(id);
  return {
    ...emptyCourse(id, title, studio),
    ...(materialFolders ? { materialFolders } : {}),
    materials,
  };
});

export const news = [
  {
    id: "n1",
    date: "28. pro",
    title: "Studentske službe — radno vrijeme",
    body: "U tijeku ispita radimo 08:00–15:00. Za indeks i potvrde najavite se unaprijed.",
  },
  {
    id: "n2",
    date: "18. pro",
    title: "Knjižnica — produženi rad",
    body: "Knjižnica arhitekture ostaje otvorena do 20:00 tijekom tjedna kolokvija.",
  },
];

/** Replace SharePoint URL with the faculty portal when you have it. */
export const externalLinks = [
  {
    id: "ong-dijeljeni",
    title: "Dijeljeni dokumenti (I. sem)",
    detail: "SharePoint — ONG biblioteka",
    url: "https://arhitektzg.sharepoint.com/I/ONG/Dijeljeni%20dokumenti/Forms/AllItems.aspx",
  },
  {
    id: "sharepoint",
    title: "SharePoint — Arhitekt",
    detail: "Portal studija arhitekture",
    url: "https://arhitektzg.sharepoint.com/",
  },
  {
    id: "mail",
    title: "Školska pošta",
    detail: "Outlook — @arhitekt.hr",
    url: "https://outlook.office.com/mail/",
  },
];

export const projects = [
  { id: "p1", title: "Provjeri raspored za Arhitektonsko projektiranje I", done: false },
  { id: "p2", title: "Pripremi crtanje za Crtanje I", done: false },
  { id: "p3", title: "Prijavi se na TZK I", done: true },
];

export const restaurant = {
  name: "Studentski restoran",
  hours: "11:30 – 14:30",
  today: "Ponedjeljak",
  menu: ["Juha od leće", "Povrće i žitarice", "Jabukovača"],
};