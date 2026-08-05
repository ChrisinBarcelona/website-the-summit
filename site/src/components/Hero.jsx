import { ArrowDown } from 'lucide-react'
import ReactMarkdown from 'react-markdown'

export function Hero({ content }) {
  if (!content) return null

  const scrollToNext = () => {
    const el = document.getElementById('appearances')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 text-center"
    >
      <div className="max-w-4xl mx-auto">
        <ReactMarkdown
          components={{
            h1: ({ children }) => (
              <h1 className="text-5xl md:text-8xl font-light tracking-tighter mb-6 leading-none">
                {children}
              </h1>
            ),
            p: ({ children }) => (
              <p className="text-lg md:text-2xl text-mist max-w-2xl mx-auto mb-10 leading-relaxed">
                {children}
              </p>
            ),
          }}
        >
          {content.body}
        </ReactMarkdown>

        <button
          onClick={scrollToNext}
          className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-clarity/10 border border-clarity/30 text-clarity hover:bg-clarity/20 transition-all group"
        >
          Take the journey
          <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
        </button>
      </div>
    </section>
  )
}
