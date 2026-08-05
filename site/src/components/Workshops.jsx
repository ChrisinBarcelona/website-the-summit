import ReactMarkdown from 'react-markdown'
import { workshops } from '../content'

export function Workshops() {
  const items = workshops.sections

  return (
    <section id="workshops" className="relative min-h-screen px-6 py-32">
      <div className="max-w-5xl mx-auto">
        <div className="mb-16">
          <h2 className="text-4xl md:text-6xl font-light tracking-tight mb-4">{workshops.meta.title}</h2>
          <p className="text-xl text-mist">{workshops.meta.subtitle}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {items.map((item) => (
            <article
              key={item.id}
              className="bg-cave/60 backdrop-blur-sm rounded-xl p-6 md:p-8 border border-white/5 hover:border-ember/30 transition-colors"
            >
              <ReactMarkdown
                components={{
                  h2: ({ children }) => (
                    <h3 className="text-2xl font-medium mb-3 text-ember">{children}</h3>
                  ),
                  p: ({ children }) => <p className="text-mist leading-relaxed">{children}</p>,
                  em: ({ children }) => <em className="text-summit not-italic">{children}</em>,
                }}
              >
                {`${item.title}\n\n${item.body}`}
              </ReactMarkdown>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
