import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, Play, X, MoveHorizontal, Quote } from 'lucide-react'
import {
  TRANSFORMATIONS_DATA,
  TESTIMONIALS_DATA,
  VIDEO_TESTIMONIALS_DATA,
} from '../data/gymData'
import { Reveal, SectionHeader } from './MotionPrimitives'

function ComparisonSlider({ item }) {
  const [position, setPosition] = useState(50)

  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#111313]">
      {/* Interactive Before / After Frame */}
      <div className="relative h-[380px] select-none overflow-hidden sm:h-[440px]">
        {/* After Image (base) */}
        <img
          src={item.afterImage}
          alt={`${item.name} after transformation`}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-top"
        />

        {/* Before Image (clipped) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src={item.beforeImage}
            alt={`${item.name} before transformation`}
            loading="lazy"
            className="h-full w-full object-cover object-top grayscale contrast-95 brightness-90"
          />
        </div>

        {/* Labels */}
        <span className="pointer-events-none absolute top-4 left-4 rounded-full bg-[#080909]/80 px-3 py-1 font-heading text-[10px] font-bold tracking-[0.2em] text-white uppercase backdrop-blur-md">
          BEFORE
        </span>
        <span className="pointer-events-none absolute top-4 right-4 rounded-full bg-[#C6FF3D] px-3 py-1 font-heading text-[10px] font-bold tracking-[0.2em] text-[#080909] uppercase">
          AFTER
        </span>

        {/* Slider Handle Line */}
        <div
          className="pointer-events-none absolute inset-y-0 z-10 w-[2px] bg-[#C6FF3D] shadow-[0_0_16px_rgba(198,255,61,0.85)]"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#080909] bg-[#C6FF3D] text-[#080909] shadow-xl">
            <MoveHorizontal className="h-5 w-5" />
          </div>
        </div>

        {/* Accessible Range Input Overlay */}
        <input
          type="range"
          min={5}
          max={95}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label={`Compare before and after transformation for ${item.name}`}
          className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>

      {/* Transformation Meta */}
      <div className="p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-3xl tracking-wide text-white">
            {item.name}
          </h3>
          <span className="rounded-full border border-[#C6FF3D]/35 bg-[#C6FF3D]/10 px-3 py-1 font-heading text-[10px] font-bold tracking-[0.2em] text-[#C6FF3D] uppercase">
            {item.duration}
          </span>
        </div>
        <p className="mt-2 font-heading text-xs font-bold tracking-[0.16em] text-[#C6FF3D] uppercase">
          {item.metric}
        </p>
        <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1A1]">
          {item.achievement}
        </p>
      </div>
    </div>
  )
}

export default function Testimonials() {
  const [activeVideo, setActiveVideo] = useState(null)

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveVideo(null)
    }
    if (activeVideo) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', onKeyDown)
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [activeVideo])

  return (
    <section
      id="testimonials"
      className="relative overflow-x-clip bg-[#080909] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeader
          label="PROOF & RESULTS"
          title="REAL PEOPLE. REAL TRANSFORMATIONS."
          subtitle="Drag the comparison slider to explore member progress, read verified stories, and watch real member video reflections."
        />

        {/* Transformation Comparison Sliders */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {TRANSFORMATIONS_DATA.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.12}>
              <ComparisonSlider item={item} />
            </Reveal>
          ))}
        </div>

        {/* Written Testimonials Grid */}
        <div className="mt-20">
          <Reveal>
            <div className="mb-8 flex items-center gap-3">
              <span className="h-[2px] w-6 bg-[#C6FF3D]" />
              <h3 className="font-heading text-xs font-bold tracking-[0.24em] text-white uppercase">
                Member Reviews
              </h3>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {TESTIMONIALS_DATA.map((review, idx) => (
              <Reveal key={review.id} delay={idx * 0.08}>
                <article className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#111313] p-6 transition-all duration-300 hover:border-[#C6FF3D]/35">
                  <div>
                    <div className="mb-4 flex items-center justify-between">
                      <div className="flex gap-1">
                        {Array.from({ length: review.rating }).map((_, s) => (
                          <Star
                            key={s}
                            className="h-4 w-4 fill-[#C6FF3D] text-[#C6FF3D]"
                          />
                        ))}
                      </div>
                      <Quote className="h-5 w-5 text-white/15" />
                    </div>
                    <p className="text-sm leading-relaxed text-[#D8D8D8]">
                      “{review.quote}”
                    </p>
                  </div>

                  <div className="mt-6 flex items-center gap-3 border-t border-white/8 pt-4">
                    <img
                      src={review.avatar}
                      alt={review.name}
                      loading="lazy"
                      className="h-11 w-11 rounded-full border border-white/15 object-cover"
                    />
                    <div>
                      <p className="font-heading text-sm font-bold text-white">
                        {review.name}
                      </p>
                      <p className="font-heading text-[11px] tracking-wide text-[#A1A1A1]">
                        {review.duration}
                      </p>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Video Testimonials */}
        <div className="mt-20">
          <Reveal>
            <div className="mb-8 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-6 bg-[#C6FF3D]" />
                <h3 className="font-heading text-xs font-bold tracking-[0.24em] text-white uppercase">
                  Video Stories
                </h3>
              </div>
              <span className="hidden font-heading text-[11px] tracking-[0.18em] text-[#A1A1A1] uppercase sm:inline">
                Click any portrait to play
              </span>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {VIDEO_TESTIMONIALS_DATA.map((video, idx) => (
              <Reveal key={video.id} delay={idx * 0.1}>
                <button
                  type="button"
                  onClick={() => setActiveVideo(video)}
                  className="group relative block h-[420px] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#111313] text-left focus:outline-none focus:ring-2 focus:ring-[#C6FF3D]"
                >
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080909] via-[#080909]/30 to-[#080909]/20" />

                  {/* Duration Pill */}
                  <span className="absolute top-4 right-4 rounded-full bg-[#080909]/80 px-3 py-1 font-heading text-[10px] font-bold tracking-[0.18em] text-white backdrop-blur-md">
                    {video.duration}
                  </span>

                  {/* Center Play Button */}
                  <div className="absolute top-1/2 left-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#C6FF3D]/60 bg-[#080909]/65 text-[#C6FF3D] backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:bg-[#C6FF3D] group-hover:text-[#080909]">
                    <Play className="ml-0.5 h-6 w-6 fill-current" />
                  </div>

                  {/* Bottom Title */}
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <p className="font-heading text-xs font-bold tracking-[0.18em] text-[#C6FF3D] uppercase">
                      {video.name}
                    </p>
                    <p className="mt-1 font-display text-2xl leading-tight tracking-wide text-white">
                      {video.title}
                    </p>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* Video Player Modal */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveVideo(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#080909]/92 p-4 backdrop-blur-xl sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-[#111313] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
                <div>
                  <p className="font-heading text-[10px] font-bold tracking-[0.22em] text-[#C6FF3D] uppercase">
                    {activeVideo.name}
                  </p>
                  <h4 className="font-heading text-base font-bold text-white">
                    {activeVideo.title}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveVideo(null)}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-[#C6FF3D] hover:text-[#C6FF3D]"
                  aria-label="Close video modal"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="aspect-video w-full bg-black">
                <video
                  src={activeVideo.videoUrl}
                  poster={activeVideo.thumbnail}
                  controls
                  autoPlay
                  playsInline
                  className="h-full w-full object-contain"
                >
                  Your browser does not support HTML5 video playback.
                </video>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
