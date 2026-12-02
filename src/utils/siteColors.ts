import type { SiteType } from '../types/types.ts';

/**
 * tailwind classes for each site type (background, border and text).
 * Shared between the calendar assignment blocks and the editor view cards, so
 * that the same site looks the same in both.
 */
export const SITE_COLORS: Record<SiteType, string> = {
  toimisto: 'bg-sky-100 border-sky-400 text-sky-900',
  porraskäytävä: 'bg-amber-100 border-amber-400 text-amber-900',
  päiväkoti: 'bg-pink-100 border-pink-400 text-pink-900',
  koulu: 'bg-violet-100 border-violet-400 text-violet-900',
  terveydenhuolto: 'bg-emerald-100 border-emerald-400 text-emerald-900',
  ravintola: 'bg-orange-100 border-orange-400 text-orange-900',
  liikunta: 'bg-lime-100 border-lime-500 text-lime-900',
  liiketila: 'bg-indigo-100 border-indigo-400 text-indigo-900',
  teollisuus: 'bg-stone-200 border-stone-500 text-stone-900',
  julkinen: 'bg-teal-100 border-teal-400 text-teal-900',
};

// fallback color for sites with unknown type
export const FALLBACK_COLOR = 'bg-slate-100 border-slate-400 text-slate-900';
