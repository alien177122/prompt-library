export function render(template: string, vars: Record<string, string>): string {
  return template.replace(/\{\{\s*(\w+)\s*\}\}/g, (_, key) => (vars[key] ?? `{{${key}}}`));
}

export function extractVars(template: string): string[] {
  const set = new Set<string>();
  for (const m of template.matchAll(/\{\{\s*(\w+)\s*\}\}/g)) set.add(m[1]);
  return [...set];
}