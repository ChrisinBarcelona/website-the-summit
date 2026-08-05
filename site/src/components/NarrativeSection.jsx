import ReactMarkdown from 'react-markdown'

export function NarrativeSection({ section }) {
  const { id, content } = section
  if (!content) return null

  return (
    <section
      id={id}
      className="relative min-h-screen flex items-center px-6 py-24"
    >
      <div className="max-w-3xl w-full mx-auto bg-cave/60 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-white/5">
        <ReactMarkdown
          components={{
            h1: ({ children }) => (
              <h2 className="text-3xl md:text-5xl font-light tracking-tight mb-6 text-summit">
                {children}
              </h2>
            ),
            p: ({ children }) => (
              <p className="text-base md:text-lg text-mist leading-relaxed mb-6">
                {children}
              </p>
            ),
            strong: ({ children }) => (
              <strong className="text-clarity font-medium">{children}</strong>
            ),
            em: ({ children }) => (
              <em className="text-ember not-italic">{children}</em>
            ),
            ul: ({ children }) => (
              <ul className="list-disc pl-5 space-y-2 text-mist mb-6">{children}</ul>
            ),
            li: ({ children }) => <li>{children}</li>,
          }}
        >
          {content.body}
        </ReactMarkdown>
      </div>
    </section>
  )
}
