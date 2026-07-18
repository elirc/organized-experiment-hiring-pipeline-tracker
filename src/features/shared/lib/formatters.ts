const fullDateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  hour: "numeric",
  minute: "2-digit",
  timeZone: "America/Los_Angeles",
});

const shortDateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  timeZone: "America/Los_Angeles",
});

export function formatDateTime(value: string) {
  return fullDateFormatter.format(new Date(value));
}

export function formatDate(value: string) {
  return shortDateFormatter.format(new Date(value));
}

export function formatScore(value: number) {
  return value.toFixed(1);
}
