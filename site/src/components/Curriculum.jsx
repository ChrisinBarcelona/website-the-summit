import ReactMarkdown from 'react-markdown'
import { cornerstones } from '../content'

export function Curriculum() {
  const sections = cornerstones.sections

  return (
    <section id="curriculum" className="relative min-h-screen px-6 py-32">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <h2 className="text-4xl md:text-6xl font-light tracking-tight mb-4">{cornerstones.meta.title}</h2>
          <p className="text-xl text-mist">{cornerstones.meta.subtitle}</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sections.map((module) => (
            <article
              key={module.id}
              className="bg-cave/60 backdrop-blur-sm rounded-xl p-6 border border-white/5 hover:border-clarity/30 transition-colors"
            >
              <ReactMarkdown
                components={{
                  h2: ({ children }) => (
                    <h3 className="text-xl font-medium mb-3 text-clarity">{children}</h3>
                  ),
                  p: ({ children }) => (
                    <p className="text-sm text-mist mb-4">{children}</p>
                  ),
                  ul: ({ children }) => (
                    <ul className="space-y-2 text-sm text-summit/80">{children}</ul>
                  ),
                  li: ({ children }) => (
                    <li className="flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-ember mt-2 shrink-0" />
                      {children}
                    </li>
                  ),
                }}
              >
                {`${module.title}\n\n${module.body}`}
              </ReactMarkdown>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
