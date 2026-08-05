import ReactMarkdown from 'react-markdown'
import { schedule } from '../content'

export function Schedule() {
  const weeks = schedule.sections

  return (
    <section id="schedule" className="relative min-h-screen px-6 py-32">
      <div className="max-w-5xl mx-auto">
        <div className="mb-16">
          <h2 className="text-4xl md:text-6xl font-light tracking-tight mb-4">{schedule.meta.title}</h2>
          <p className="text-xl text-mist">{schedule.meta.subtitle}</p>
        </div>

        <div className="space-y-6">
          {weeks.map((week, index) => (
            <article
              key={week.id}
              className="bg-cave/60 backdrop-blur-sm rounded-xl p-6 md:p-8 border border-white/5 hover:border-clarity/20 transition-colors"
            >
              <div className="flex items-baseline gap-4 mb-4">
                <span className="text-4xl font-light text-clarity/40">{String(index + 1).padStart(2, '0')}</span>
                <ReactMarkdown
                  components={{
                    h2: ({ children }) => (
                      <h3 className="text-xl md:text-2xl font-medium">{children}</h3>
                    ),
                  }}
                >
                  {week.title}
                </ReactMarkdown>
              </div>
              <ReactMarkdown
                components={{
                  p: ({ children }) => <p className="text-mist mb-4">{children}</p>,
                  ul: ({ children }) => <ul className="grid md:grid-cols-2 gap-2 text-sm text-summit/80">{children}</ul>,
                  li: ({ children }) => <li>{children}</li>,
                  strong: ({ children }) => <strong className="text-ember">{children}</strong>,
                }}
              >
                {week.body}
              </ReactMarkdown>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
