import { Compass } from 'lucide-react'

export function PortfolioTeaser() {
  return (
    <section id="portfolio" className="relative min-h-[60vh] flex items-center justify-center px-6 py-32">
      <div className="max-w-2xl text-center bg-cave/60 backdrop-blur-sm rounded-2xl p-10 md:p-16 border border-white/5">
        <Compass className="w-12 h-12 text-clarity mx-auto mb-6" />
        <h2 className="text-4xl md:text-5xl font-light tracking-tight mb-4">Design Portfolio</h2>
        <p className="text-lg text-mist mb-8">
          Case studies, design artefacts, and expedition logs from real projects are being prepared for the final ascent.
        </p>
        <span className="inline-block px-6 py-3 rounded-full bg-white/5 border border-white/10 text-summit/60">
          Coming Soon
        </span>
      </div>
    </section>
  )
}
