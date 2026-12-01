export function formatPeriod(start: string, end: string | null): string {
  const format = (value: string) =>
    new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(
      new Date(`${value}-01T00:00:00Z`),
    );
  return `${format(start)} – ${end ? format(end) : 'Present'}`;
}
