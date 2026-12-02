import type { SiteType, Site, Assignment } from '../../types/types';
import type { TimeScale } from '../../utils/timeScale.ts';
import { formatTime } from '../../utils/time.ts';

/**
 * tailwind classes for each site type (background color, left border color, and text color),
 * so that alternating sites of the same type are visually distinct at a glance.
 * The type is `Record<SiteType, string>`, so TypeScript will give an error if a new site type is added without a color here.
 */

const SITE_COLORS: Record<SiteType, string> = {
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

interface Props {
  assignment: Assignment;
  site: Site | undefined;
  scale: TimeScale;
}

export default function AssignmentBlock({ assignment, site, scale }: Props) {
  const color = site
    ? SITE_COLORS[site.type]
    : 'bg-slate-100 border-slate-400 text-slate-900';
  const time = `${formatTime(assignment.start)}–${formatTime(assignment.end)}`;

  const left = scale.pct(assignment.start);
  const width = Math.max(scale.pct(assignment.end) - left, 0);

  /* position and width are calculated from the shift's time range. 2px is
   * added to the left edge and 4px is subtracted from the width to leave
   * a small gap between consecutive bars so they don't look like a single bar.
   */

  return (
    <div
      title={[site?.name, site?.address, time, assignment.notes]
        .filter(Boolean)
        .join('\n')}
      className={`absolute inset-y-2 overflow-hidden rounded-md border-l-4 px-2 py-1 text-xs shadow-sm ${color}`}
      style={{
        left: `calc(${left}% + 2px)`,
        width: `max(calc(${width}% - 4px), 0px)`,
      }}
    >
      {/* too long lines are truncated with three dots, so that even short shifts (e.g. 1.5 h) remain neat.
       The full text is shown in the tooltip. */}
      <div className="truncate font-semibold">
        {site?.name ?? assignment.siteId}
      </div>
      <div className="truncate opacity-80">{time}</div>
      {site && <div className="truncate opacity-70">{site.address}</div>}
    </div>
  );
}
