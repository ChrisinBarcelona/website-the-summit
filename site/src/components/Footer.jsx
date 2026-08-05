import { Mail, Briefcase, Code, Calendar } from 'lucide-react'

export function Footer() {
  return (
    <footer id="contact" className="relative px-6 py-24 border-t border-white/10">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-light tracking-tight mb-6">Start the conversation</h2>
        <p className="text-lg text-mist mb-10 max-w-2xl">
          Whether you want to enrol in the bootcamp, hire a freelance UX designer, or book a design sprint, I'd love to hear from you.
        </p>

        <div className="grid md:grid-cols-2 gap-6 mb-16">
          <a
            href="mailto:hello@chriskelly.it"
            className="flex items-center gap-4 p-6 rounded-xl bg-cave/60 border border-white/5 hover:border-clarity/30 transition-colors"
          >
            <Mail className="w-6 h-6 text-clarity" />
            <span>hello@chriskelly.it</span>
          </a>
          <a
            href="https://www.linkedin.com/in/chriskellyux/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-4 p-6 rounded-xl bg-cave/60 border border-white/5 hover:border-clarity/30 transition-colors"
          >
            <Briefcase className="w-6 h-6 text-clarity" />
            <span>LinkedIn</span>
          </a>
          <a
            href="https://github.com/chriskelly"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-4 p-6 rounded-xl bg-cave/60 border border-white/5 hover:border-clarity/30 transition-colors"
          >
            <Code className="w-6 h-6 text-clarity" />
            <span>GitHub</span>
          </a>
          <a
            href="#contact"
            className="flex items-center gap-4 p-6 rounded-xl bg-cave/60 border border-white/5 hover:border-clarity/30 transition-colors"
          >
            <Calendar className="w-6 h-6 text-clarity" />
            <span>Book a Sprint</span>
          </a>
        </div>

        <div className="text-sm text-mist/60 text-center">
          © {new Date().getFullYear()} Christopher Kelly. Built with React, Three.js, and a lot of caffeine.
        </div>
      </div>
    </footer>
  )
}
