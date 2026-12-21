const compact = new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 });

/** 1284 -> "1.3K"; strings pass through unchanged. */
export const formatCompact = (value) =>
  typeof value === 'number' ? compact.format(value) : value;

/** ISO date -> "3 days ago", "2 months ago", "1 year ago". */
export const relativeTime = (iso, now = Date.now()) => {
  const seconds = Math.round((new Date(iso).getTime() - now) / 1000);
  const units = [
    ['year', 31536000],
    ['month', 2592000],
    ['week', 604800],
    ['day', 86400],
    ['hour', 3600],
    ['minute', 60],
  ];
  const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });
  for (const [unit, size] of units) {
    if (Math.abs(seconds) >= size) return rtf.format(Math.round(seconds / size), unit);
  }
  return 'just now';
};

const DATE_ONLY = /^(\d{4})-(\d{2})-(\d{2})$/;

/**
 * ISO date -> "Oct 11, 2026".
 * Date-only strings (`YYYY-MM-DD`) are calendar dates, not UTC midnights — parse in local
 * civil time so they do not shift back a day west of UTC.
 */
export const formatDate = (iso) => {
  const dateOnly = DATE_ONLY.exec(String(iso ?? ''));
  const date = dateOnly
    ? new Date(Number(dateOnly[1]), Number(dateOnly[2]) - 1, Number(dateOnly[3]))
    : new Date(iso);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};
