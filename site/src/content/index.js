import homeRaw from './home.md?raw'
import cornerstonesRaw from './cornerstones.md?raw'
import scheduleRaw from './schedule.md?raw'
import workshopsRaw from './workshops.md?raw'
import { parseMarkdown, splitByH2 } from '../utils/markdown'

function load(raw) {
  const { frontmatter, content } = parseMarkdown(raw)
  const sections = splitByH2(content)
  return { meta: frontmatter, sections, raw: content }
}

export const home = load(homeRaw)
export const cornerstones = load(cornerstonesRaw)
export const schedule = load(scheduleRaw)
export const workshops = load(workshopsRaw)
