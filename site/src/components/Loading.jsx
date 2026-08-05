import { Mountain } from 'lucide-react'

export function Loading() {
  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-cave text-summit"
      aria-label="Loading immersive experience"
    >
      <Mountain className="w-12 h-12 text-clarity mb-4 animate-pulse" />
      <p className="text-sm text-mist tracking-widest uppercase">Loading the ascent</p>
    </div>
  )
}
