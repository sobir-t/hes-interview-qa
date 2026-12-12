// A birth date is a calendar day. Use UTC consistently at the database boundary.
export function parseBirthDate(value: string): Date | null {
  const [month, day, year] = value.split(/[/-]/).map(Number);
  const date = new Date(0);
  date.setUTCFullYear(year, month - 1, day);
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day
    ? date
    : null;
}

export function formatBirthDate(date: Date): string {
  const [year, month, day] = date.toISOString().slice(0, 10).split("-");
  return [month, day, year].join("/");
}
