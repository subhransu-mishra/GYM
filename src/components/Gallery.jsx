import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, Expand } from 'lucide-react'
import { GALLERY_DATA } from '../data/gymData'
import { Reveal, SectionHeader } from './MotionPrimitives'

export default function Gallery() {
  const [selectedIdx, setSelectedIdx] = useState(null)

  const openLightbox = (idx) => setSelectedIdx(idx)
  const closeLightbox = () => setSelectedIdx(null)

  const showPrev = () =>
    setSelectedIdx((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_DATA.length) % GALLERY_DATA.length
    )
  const showNext = () =>
    setSelectedIdx((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_DATA.length
    )

  useEffect(() => {
    const handleKey = (e) => {
      if (selectedIdx === null) return
      if (e.key === 'Escape') closeLightbox()
      if (e.key === 'ArrowLeft') showPrev()
      if (e.key === 'ArrowRight') showNext()
    }
    if (selectedIdx !== null) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', handleKey)
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKey)
    }
  }, [selectedIdx])

  const activeItem = selectedIdx !== null ? GALLERY_DATA[selectedIdx] : null

  return (
    <section
      id="gallery"
      className="relative overflow-x-clip bg-[#080909] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeader
          label="GALLERY"
          title="EXPERIENCE THE ENERGY."
          subtitle="Step inside IronVault. Raw iron, architectural lighting, and relentless momentum captured in frame."
        />

        {/* Asymmetric Masonry Grid */}
        <div className="mt-14 grid auto-rows-[240px] grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4 md:auto-rows-[260px]">
          {GALLERY_DATA.map((item, idx) => (
            <Reveal
              key={item.id}
              delay={(idx % 3) * 0.08}
              className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-[#111313] ${item.className}`}
            >
              <button
                type="button"
                onClick={() => openLightbox(idx)}
                className="relative block h-full w-full overflow-hidden text-left focus:outline-none focus:ring-2 focus:ring-[#C6FF3D]"
                aria-label={`Open gallery image: ${item.title}`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080909]/85 via-transparent to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95" />

                <div className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#080909]/70 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100">
                  <Expand className="h-4 w-4 text-[#C6FF3D]" />
                </div>

                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="font-heading text-[10px] font-bold tracking-[0.22em] text-[#C6FF3D] uppercase">
                    {item.category}
                  </p>
                  <p className="mt-1 font-display text-2xl tracking-wide text-white">
                    {item.title}
                  </p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Interactive Lightbox */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#080909]/95 p-4 backdrop-blur-xl sm:p-8"
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close lightbox"
              className="fixed top-5 right-5 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#111313] text-white transition-colors hover:border-[#C6FF3D] hover:text-[#C6FF3D]"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                showPrev()
              }}
              aria-label="Previous image"
              className="fixed left-4 top-1/2 z-50 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#111313]/90 text-white transition-colors hover:border-[#C6FF3D] hover:text-[#C6FF3D]"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                showNext()
              }}
              aria-label="Next image"
              className="fixed right-4 top-1/2 z-50 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#111313]/90 text-white transition-colors hover:border-[#C6FF3D] hover:text-[#C6FF3D]"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            <motion.div
              key={activeItem.id}
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[85vh] max-w-5xl overflow-hidden rounded-2xl border border-white/15 bg-[#111313]"
            >
              <img
                src={activeItem.image}
                alt={activeItem.title}
                className="max-h-[75vh] w-full object-contain"
              />
              <div className="flex items-center justify-between px-6 py-4">
                <div>
                  <p className="font-heading text-[10px] font-bold tracking-[0.22em] text-[#C6FF3D] uppercase">
                    {activeItem.category}
                  </p>
                  <p className="font-display text-2xl tracking-wide text-white">
                    {activeItem.title}
                  </p>
                </div>
                <span className="font-heading text-xs text-[#A1A1A1]">
                  {selectedIdx + 1} / {GALLERY_DATA.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
