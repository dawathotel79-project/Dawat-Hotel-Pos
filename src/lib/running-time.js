// How long a table has been running since its first order: "45 min", "1 hr 20 min"
export function runningTime(since, now = Date.now()) {
  const mins = Math.max(0, Math.floor((now - new Date(since).getTime()) / 60000));
  if (mins < 60) return `${mins} min`;
  const rest = mins % 60;
  return `${Math.floor(mins / 60)} hr${rest ? ` ${rest} min` : ''}`;
}
