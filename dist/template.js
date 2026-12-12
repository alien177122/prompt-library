export function render(template, vars) {
    return template.replace(/\{\{\s*(\w+)\s*\}\}/g, (_, key) => (vars[key] ?? `{{${key}}}`));
}
export function extractVars(template) {
    const set = new Set();
    for (const m of template.matchAll(/\{\{\s*(\w+)\s*\}\}/g))
        set.add(m[1]);
    return [...set];
}
