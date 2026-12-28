export const STUDENT_EMAIL_DOMAIN = "@arhitekt.hr";

export function isStudentEmail(email: string): boolean {
  const normalized = email.trim().toLowerCase();
  return /^[^\s@]+@arhitekt\.hr$/.test(normalized);
}

export function normalizeStudentEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function displayNameFromEmail(email: string): string {
  const local = normalizeStudentEmail(email).split("@")[0] ?? email;
  return local
    .split(/[._-]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}