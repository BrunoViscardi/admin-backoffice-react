const dateFormatter = new Intl.DateTimeFormat("pt-BR");

export function formatDate(value: string | Date): string {
  const date = value instanceof Date ? value : new Date(value);
  return dateFormatter.format(date);
}