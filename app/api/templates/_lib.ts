import { mkdir, readFile, writeFile } from 'fs/promises';
import * as path from 'path';

export type TemplateSlot = { id: string; x: number; y: number; w: number; h: number };
export type TemplateSticker = { id: string; url?: string; emoji?: string; x: number; y: number; size: number; rotation?: number };
export type DynamicTemplate = {
  id: string;
  name: string;
  source: 'image-map';
  layout: 'single';
  photoCount: number;
  bg: string;
  accent: string;
  text: string;
  stripBg: string;
  border: string;
  slotStyle: 'clean' | 'bevel' | 'bubble';
  slots: TemplateSlot[];
  textBlocks: Array<{ id: string; kind: 'template'; text: string; x: number; y: number; size: number; color: string; font: string; align: string; weight: string }>;
  decor: string;
  templateImageUrl?: string;
  stickers?: TemplateSticker[];
};

const ROOT = '/root/projects/photo-booth-mvp/.runtime-data/templates';
const INDEX = path.join(ROOT, 'index.json');

export async function ensureStore() {
  await mkdir(path.join(ROOT, 'assets'), { recursive: true });
  try { await readFile(INDEX, 'utf8'); } catch { await writeFile(INDEX, '[]', 'utf8'); }
}

export async function loadTemplates(): Promise<DynamicTemplate[]> {
  await ensureStore();
  const raw = await readFile(INDEX, 'utf8');
  try { return JSON.parse(raw); } catch { return []; }
}

export async function saveTemplates(items: DynamicTemplate[]) {
  await ensureStore();
  await writeFile(INDEX, JSON.stringify(items, null, 2), 'utf8');
}

export function clamp01(n: number) { return Math.max(0, Math.min(1, n)); }
