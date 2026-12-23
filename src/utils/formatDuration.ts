interface FormattedDuration {
  hours: number;
  minutes: number;
  asSeconds: number;
  formattedColon: string;
  formattedShort: string;
  formattedLong: string;
}

export function formatDuration(seconds: number): FormattedDuration {
  const totalMinutes = Math.max(1, Math.round(seconds / 60));
  const h = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;

  return {
    hours: h,
    minutes: m,
    asSeconds: Math.floor(seconds),
    formattedColon: `${h}:${String(m).padStart(2, "0")}`,
    formattedShort: [h > 0 && `${h} hr`, m > 0 && `${m} min`]
      .filter(Boolean)
      .join(" "),
    formattedLong: [
      h > 0 && `${h} hour${h !== 1 ? "s" : ""}`,
      m > 0 && `${m} minute${m !== 1 ? "s" : ""}`,
    ]
      .filter(Boolean)
      .join(" "),
  };
}
