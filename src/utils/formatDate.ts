const formatter = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC", // see below
});

export function formatDate(date: Date): string {
  return formatter.format(date);
}
