const DEFAULT_OPTIONS: Intl.DateTimeFormatOptions = {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
};

export function formatLocalDate(
  isoUtc: string,
  options?: Intl.DateTimeFormatOptions
): string {
  const d = new Date(isoUtc);
  return new Intl.DateTimeFormat(undefined, options ?? DEFAULT_OPTIONS).format(d);
}

export function toLocalDatetimeInputValue(isoUtc: string): string {
  const d = new Date(isoUtc);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}
