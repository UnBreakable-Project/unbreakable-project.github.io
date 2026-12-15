// Seasonal theming windows, evaluated in America/Sao_Paulo so the site turns
// festive at the same local moment for everyone, regardless of the visitor's
// own time zone. Reused every year — no hard-coded year.
export function isChristmasSeason(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Sao_Paulo",
    month: "numeric",
    day: "numeric",
  }).formatToParts(now);
  const month = Number(parts.find((part) => part.type === "month").value);
  const day = Number(parts.find((part) => part.type === "day").value);
  // December 1 through January 6 (Dia de Reis), the Brazilian holiday season.
  return month === 12 || (month === 1 && day <= 6);
}
