import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { homedir } from "node:os";
import type { Prompt } from "./types.js";

const DIR = join(homedir(), ".promptlib");
const FILE = join(DIR, "prompts.json");

function ensure(): void { if (!existsSync(DIR)) mkdirSync(DIR, { recursive: true }); if (!existsSync(FILE)) writeFileSync(FILE, "[]"); }

export function load(): Prompt[] {
  ensure();
  try { return JSON.parse(readFileSync(FILE, "utf8")); } catch { return []; }
}

export function save(prompts: Prompt[]): void {
  ensure();
  writeFileSync(FILE, JSON.stringify(prompts, null, 2));
}

export function add(name: string, template: string, tags: string[] = []): Prompt {
  const prompts = load();
  const now = Date.now();
  const p: Prompt = { id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, name, template, tags, version: 1, createdAt: now, updatedAt: now };
  prompts.push(p);
  save(prompts);
  return p;
}

export function get(idOrName: string): Prompt | undefined {
  const prompts = load();
  return prompts.find(p => p.id === idOrName || p.name === idOrName);
}

export function list(tag?: string): Prompt[] {
  const prompts = load();
  return tag ? prompts.filter(p => p.tags.includes(tag)) : prompts;
}

export function remove(idOrName: string): boolean {
  const prompts = load();
  const idx = prompts.findIndex(p => p.id === idOrName || p.name === idOrName);
  if (idx === -1) return false;
  prompts.splice(idx, 1);
  save(prompts);
  return true;
}

export function update(idOrName: string, template: string): Prompt | undefined {
  const prompts = load();
  const p = prompts.find(x => x.id === idOrName || x.name === idOrName);
  if (!p) return undefined;
  p.template = template;
  p.version++;
  p.updatedAt = Date.now();
  save(prompts);
  return p;
}