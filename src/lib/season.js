// Seasonal theming windows, evaluated in America/Sao_Paulo so the site turns
// festive at the same local moment for everyone, regardless of the visitor's
// own time zone. Reused every year — no hard-coded year.
function monthDay(now) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Sao_Paulo",
    month: "numeric",
    day: "numeric",
  }).formatToParts(now);
  return {
    month: Number(parts.find((part) => part.type === "month").value),
    day: Number(parts.find((part) => part.type === "day").value),
  };
}

export function isChristmasSeason(now = new Date()) {
  const { month, day } = monthDay(now);
  // December 1 through January 6 (Dia de Reis), the Brazilian holiday season.
  return month === 12 || (month === 1 && day <= 6);
}

export function isHalloweenSeason(now = new Date()) {
  const { month } = monthDay(now);
  // All of October.
  return month === 10;
}
