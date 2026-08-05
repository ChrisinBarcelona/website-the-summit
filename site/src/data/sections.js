export const NARRATIVE_SECTIONS = [
  {
    id: 'hero',
    scene: 'cave',
    start: 0.0,
    end: 0.08,
    camera: { x: 0, y: 1.6, z: 5 },
    lookAt: { x: 0, y: 1.4, z: 0 },
    fog: { color: '#0a0a0c', near: 2, far: 18 },
  },
  {
    id: 'appearances',
    scene: 'cave',
    start: 0.08,
    end: 0.16,
    camera: { x: 0, y: 1.6, z: 3 },
    lookAt: { x: 0, y: 1.5, z: -2 },
    fog: { color: '#0a0a0c', near: 1, far: 14 },
  },
  {
    id: 'discovery',
    scene: 'stairway',
    start: 0.16,
    end: 0.24,
    camera: { x: -2, y: 1.4, z: 4 },
    lookAt: { x: 2, y: 2.5, z: -4 },
    fog: { color: '#1a1815', near: 3, far: 22 },
  },
  {
    id: 'ai',
    scene: 'valley',
    start: 0.24,
    end: 0.34,
    camera: { x: 0, y: 2.2, z: 8 },
    lookAt: { x: 0, y: 1.8, z: -12 },
    fog: { color: '#87ceeb', near: 8, far: 40 },
  },
  {
    id: 'travellers',
    scene: 'wilderness',
    start: 0.34,
    end: 0.44,
    camera: { x: 0, y: 1.8, z: 6 },
    lookAt: { x: 0, y: 1.6, z: -6 },
    fog: { color: '#2d4a22', near: 6, far: 35 },
  },
  {
    id: 'communication',
    scene: 'campfire',
    start: 0.44,
    end: 0.52,
    camera: { x: 1.5, y: 1.4, z: 4 },
    lookAt: { x: -0.5, y: 1.2, z: -2 },
    fog: { color: '#0f1419', near: 2, far: 20 },
  },
  {
    id: 'route',
    scene: 'campfire',
    start: 0.52,
    end: 0.60,
    camera: { x: 0.8, y: 1.5, z: 2.5 },
    lookAt: { x: -0.3, y: 1.3, z: -1.5 },
    fog: { color: '#0f1419', near: 2, far: 18 },
  },
  {
    id: 'stress',
    scene: 'bridge',
    start: 0.60,
    end: 0.72,
    camera: { x: -1, y: 1.8, z: 5 },
    lookAt: { x: 2, y: 1.5, z: -4 },
    fog: { color: '#d6e4ff', near: 5, far: 35 },
  },
  {
    id: 'summit',
    scene: 'summit',
    start: 0.72,
    end: 0.86,
    camera: { x: 0, y: 3, z: 4 },
    lookAt: { x: 0, y: 2.8, z: -8 },
    fog: { color: '#f0f9ff', near: 10, far: 60 },
  },
]

export const INFO_SECTIONS = [
  { id: 'curriculum', title: 'Cornerstones' },
  { id: 'schedule', title: 'Course Schedule' },
  { id: 'workshops', title: 'Workshops' },
  { id: 'portfolio', title: 'Portfolio' },
  { id: 'contact', title: 'Contact' },
]

export const SECTIONS = [
  ...NARRATIVE_SECTIONS,
  ...INFO_SECTIONS.map((s) => ({ ...s, scene: 'summit', start: 0.86, end: 1.0 })),
]

export function getSectionById(id) {
  return SECTIONS.find((s) => s.id === id)
}
