import projectsData from './projectsData.json';

// Neon stops from the reference: amber, coral, rose, lavender, cobalt.
const NIGHT = ['#f4b35e', '#f2896a', '#ee7fa8', '#ab95e3', '#5b8ee0'];
const DAY = ['#e0901f', '#e2603e', '#d8467f', '#7a5bd0', '#2d62c4'];

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const toHex = (rgb) => `#${rgb.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')}`;

function along(stops, t) {
  const seg = Math.min(stops.length - 2, Math.floor(t * (stops.length - 1)));
  const local = t * (stops.length - 1) - seg;
  const a = hex(stops[seg]);
  const b = hex(stops[seg + 1]);
  return toHex(a.map((v, i) => v + (b[i] - v) * local));
}

// Book heights (percent of the shelf) so the row reads like real spines.
const HEIGHTS = [100, 84, 93, 72, 97, 80, 90, 76, 88, 70, 95, 82, 78];

export const assetPath = (p) => (p ? `/${p.replace(/^(\.\/src\/|\.\.\/|\.\/|\/)/, '')}` : null);

export const projectYear = (p) => (Array.isArray(p.year) ? p.year.join('').replace(/\s+/g, '') : p.year);

export const shelf = projectsData.map((p, i) => {
  const t = projectsData.length > 1 ? i / (projectsData.length - 1) : 0;
  return {
    ...p,
    cover: assetPath(p.mainImage) ?? `/assets/projects/${p.id}/project-image.jpg`,
    night: along(NIGHT, t),
    day: along(DAY, t),
    height: HEIGHTS[i % HEIGHTS.length],
  };
});

export const allTags = [...new Set(projectsData.flatMap((p) => p.tags))];
