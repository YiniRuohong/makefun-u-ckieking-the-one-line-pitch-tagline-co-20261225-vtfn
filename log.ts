export function bracket(label: string): string {
  return `[${label}]`;
}

export function concise(text: string, max = 40): string {
  return text.length <= max ? text : `${text.slice(0, max - 3)}...`;
}

export function report(label: string, value: number | string): string {
  return `${bracket(label)} ${value}`;
}