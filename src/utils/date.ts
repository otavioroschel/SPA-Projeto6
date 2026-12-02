const relativeTime = new Intl.RelativeTimeFormat('pt-BR', { numeric: 'auto' });
const fullDate = new Intl.DateTimeFormat('pt-BR', {
  day: '2-digit',
  month: 'long',
  year: 'numeric',
});

interface RelativeUnit {
  unit: Intl.RelativeTimeFormatUnit;
  seconds: number;
}

const UNITS: RelativeUnit[] = [
  { unit: 'year', seconds: 31_536_000 },
  { unit: 'month', seconds: 2_592_000 },
  { unit: 'week', seconds: 604_800 },
  { unit: 'day', seconds: 86_400 },
  { unit: 'hour', seconds: 3_600 },
  { unit: 'minute', seconds: 60 },
];

function parseDate(iso: string): Date | null {
  const date = new Date(iso);
  return Number.isNaN(date.getTime()) ? null : date;
}

/**
 * Formata uma data ISO como tempo relativo em português (ex.: "há 2 dias").
 */
export function formatRelativeDate(iso: string, now: Date = new Date()): string {
  const date = parseDate(iso);
  if (!date) return 'Data desconhecida';

  const diffInSeconds = Math.round((date.getTime() - now.getTime()) / 1000);
  if (Math.abs(diffInSeconds) < 45) return 'agora mesmo';

  for (const { unit, seconds } of UNITS) {
    if (Math.abs(diffInSeconds) >= seconds) {
      return relativeTime.format(Math.round(diffInSeconds / seconds), unit);
    }
  }

  return 'agora mesmo';
}

export function formatFullDate(iso: string): string {
  const date = parseDate(iso);
  return date ? fullDate.format(date) : 'Data desconhecida';
}

export function formatCount(count: number, singular: string, plural: string): string {
  return `${count} ${count === 1 ? singular : plural}`;
}
