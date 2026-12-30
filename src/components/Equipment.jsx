import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Gauge } from 'lucide-react'
import { EQUIPMENT_DATA } from '../data/gymData'
import { Reveal, SectionHeader } from './MotionPrimitives'

export default function Equipment() {
  const scrollRef = useRef(null)
  const [scrollProgress, setScrollProgress] = useState(0)

  const handleScroll = () => {
    const el = scrollRef.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    setScrollProgress(max > 0 ? el.scrollLeft / max : 0)
  }

  const nudge = (direction) => {
    const el = scrollRef.current
    if (!el) return
    const amount = Math.max(el.clientWidth * 0.65, 320)
    el.scrollBy({ left: direction * amount, behavior: 'smooth' })
  }

  return (
    <section
      id="equipment"
      className="relative overflow-x-clip bg-[#080909] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header Row + Controls */}
        <div className="mb-12 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeader
            label="EQUIPMENT SHOWCASE"
            title="ENGINEERED FOR PERFORMANCE."
            subtitle="Every station is calibrated, precision-machined, and maintained to international competition standards."
          />

          <Reveal delay={0.2} className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => nudge(-1)}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-[#111313] text-white transition-all duration-300 hover:border-[#C6FF3D] hover:bg-[#C6FF3D] hover:text-[#080909]"
              aria-label="Scroll equipment left"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => nudge(1)}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-[#111313] text-white transition-all duration-300 hover:border-[#C6FF3D] hover:bg-[#C6FF3D] hover:text-[#080909]"
              aria-label="Scroll equipment right"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </Reveal>
        </div>

        {/* Horizontal Immersive Gallery */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4"
        >
          {EQUIPMENT_DATA.map((item, idx) => (
            <article
              key={item.id}
              className="group relative w-[84vw] max-w-[360px] shrink-0 snap-start overflow-hidden rounded-2xl border border-white/10 bg-[#111313] transition-colors duration-300 hover:border-[#C6FF3D]/45 sm:w-[340px]"
            >
              <div className="relative h-[270px] overflow-hidden bg-[#0c0e0e]">
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111313] via-transparent to-[#080909]/35" />

                <span className="absolute top-4 left-4 rounded-full border border-white/15 bg-[#080909]/75 px-3 py-1 font-heading text-[10px] font-bold tracking-[0.2em] text-[#C6FF3D] uppercase backdrop-blur-md">
                  0{idx + 1}
                </span>
              </div>

              <div className="p-6">
                <div className="mb-2 flex items-center gap-2 text-[#A1A1A1]">
                  <Gauge className="h-3.5 w-3.5 text-[#C6FF3D]" />
                  <span className="font-heading text-[10px] font-semibold tracking-[0.22em] uppercase">
                    {item.series}
                  </span>
                </div>
                <h3 className="font-display text-3xl tracking-wide text-white transition-colors duration-300 group-hover:text-[#C6FF3D]">
                  {item.name}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1A1]">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Scroll Progress Bar */}
        <div className="mt-6 flex items-center gap-4">
          <div className="relative h-[2px] flex-1 overflow-hidden bg-white/10">
            <div
              className="absolute inset-y-0 left-0 bg-[#C6FF3D] transition-all duration-150"
              style={{ width: `${Math.max(14, scrollProgress * 100)}%` }}
            />
          </div>
          <span className="font-heading text-[10px] font-semibold tracking-[0.22em] text-[#A1A1A1] uppercase">
            Swipe / Scroll Gallery
          </span>
        </div>
      </div>
    </section>
  )
}
