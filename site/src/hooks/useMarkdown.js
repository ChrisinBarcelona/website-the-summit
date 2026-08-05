import { useState, useEffect } from 'react'
import { parseMarkdown, splitByH2 } from '../utils/markdown'

export function useMarkdown(url) {
  const [data, setData] = useState({ meta: null, sections: [], raw: '' })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false

    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to load ${url}`)
        return res.text()
      })
      .then((raw) => {
        if (cancelled) return
        const { frontmatter, content } = parseMarkdown(raw)
        const sections = splitByH2(content)
        setData({ meta: frontmatter, sections, raw })
        setLoading(false)
      })
      .catch((err) => {
        if (cancelled) return
        setError(err)
        setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [url])

  return { ...data, loading, error }
}
