function parseFrontmatter(raw) {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
  if (!match) return { frontmatter: {}, content: raw }

  const frontmatter = {}
  match[1].split('\n').forEach((line) => {
    const idx = line.indexOf(':')
    if (idx === -1) return
    const key = line.slice(0, idx).trim()
    let value = line.slice(idx + 1).trim()
    if (value.startsWith('"') && value.endsWith('"')) value = value.slice(1, -1)
    if (value.startsWith("'") && value.endsWith("'")) value = value.slice(1, -1)
    frontmatter[key] = value
  })

  return { frontmatter, content: match[2].trim() }
}

export function parseMarkdown(raw) {
  const { frontmatter, content } = parseFrontmatter(raw)
  return { frontmatter, content }
}

export function splitByH2(markdown) {
  const sections = []
  const lines = markdown.split('\n')
  let current = null

  for (const line of lines) {
    const h2Match = line.match(/^##\s+(.+)$/)
    if (h2Match) {
      if (current) sections.push(current)
      current = { id: slugify(h2Match[1]), title: h2Match[1], body: [] }
    } else if (current) {
      current.body.push(line)
    }
  }

  if (current) sections.push(current)

  return sections.map((s) => ({
    ...s,
    body: s.body.join('\n').trim(),
  }))
}

export function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

export function parseHomeSections(raw) {
  const { data, content } = parseMarkdown(raw)
  const sections = splitByH2(content)
  return { meta: data, sections }
}
