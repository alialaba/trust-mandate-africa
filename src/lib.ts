import { getCollection, getEntry, type CollectionEntry } from 'astro:content';

export const sortAreas = (a: CollectionEntry<'areas'>[]) => a.sort((x, y) => x.data.number - y.data.number);

export async function getAreas() { return sortAreas(await getCollection('areas')); }

export async function getPrograms() {
  const [programs, areas] = await Promise.all([getCollection('programs'), getCollection('areas')]);
  return programs
    .sort((a, b) => a.data.order - b.data.order)
    .map((p) => ({ ...p, areaEntry: areas.find((a) => a.id === p.data.area.id)! }));
}
export type ProgramWithArea = Awaited<ReturnType<typeof getPrograms>>[number];

export async function getEvents() {
  const [events, programs] = await Promise.all([getCollection('events'), getPrograms()]);
  return events
    .sort((a, b) => (a.data.date && b.data.date ? a.data.date.localeCompare(b.data.date) : a.data.order - b.data.order))
    .map((e) => ({ ...e, programEntry: programs.find((p) => p.id === e.data.program.id)! }));
}

export const deliveryLabels: Record<string, string> = { 'in-person': 'In person', online: 'Online', hybrid: 'Hybrid' };

export function formatDate(iso: string | null, display: string | null) {
  if (display) return display;
  if (!iso) return null;
  return new Date(iso + 'T12:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}
export { getEntry };
