// "2 min ago", "Yesterday", "3 days ago", "Last week", "2 weeks ago", or a date for older ones.
export const timeAgo = (value, now = Date.now()) => {
  const time = new Date(value).getTime();
  if (Number.isNaN(time)) return "—";
  const minutes = Math.floor((now - time) / 60000);
  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} h ago`;
  const days = Math.floor(hours / 24);
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days} days ago`;
  if (days < 14) return "Last week";
  if (days < 30) return `${Math.floor(days / 7)} weeks ago`;
  return new Date(value).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
};

// True when the date falls in the current calendar month.
export const isThisMonth = (value, now = new Date()) => {
  const date = new Date(value);
  return date.getFullYear() === now.getFullYear() && date.getMonth() === now.getMonth();
};
