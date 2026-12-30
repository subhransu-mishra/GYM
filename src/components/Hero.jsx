import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowRight, Sparkles, ShieldCheck, Flame, Calendar } from 'lucide-react'
import { HERO_DATA } from '../data/gymData'
import { AnimatedCounter } from './MotionPrimitives'

function AmbientParticles() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    let animFrame
    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)

    const count = width < 768 ? 22 : 46
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.8 + 0.5,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -Math.random() * 0.45 - 0.12,
      alpha: Math.random() * 0.5 + 0.12,
      lime: Math.random() > 0.62,
    }))

    const handleResize = () => {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height)
      for (const p of particles) {
        p.x += p.vx
        p.y += p.vy
        if (p.y < -10) {
          p.y = height + 10
          p.x = Math.random() * width
        }
        if (p.x < -10) p.x = width + 10
        if (p.x > width + 10) p.x = -10

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = p.lime
          ? `rgba(198, 255, 61, ${p.alpha})`
          : `rgba(255, 255, 255, ${p.alpha * 0.6})`
        ctx.fill()
      }
      animFrame = requestAnimationFrame(render)
    }

    window.addEventListener('resize', handleResize)
    render()

    return () => {
      window.removeEventListener('resize', handleResize)
      cancelAnimationFrame(animFrame)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-10 h-full w-full opacity-75"
      aria-hidden="true"
    />
  )
}

export default function Hero({ onClaimOffer, onBookSession }) {
  const sectionRef = useRef(null)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const smoothX = useSpring(mouseX, { stiffness: 60, damping: 20 })
  const smoothY = useSpring(mouseY, { stiffness: 60, damping: 20 })

  // Parallax layers
  const bgX = useTransform(smoothX, [-0.5, 0.5], [14, -14])
  const bgY = useTransform(smoothY, [-0.5, 0.5], [10, -10])
  const plateRotateY = useTransform(smoothX, [-0.5, 0.5], [-22, 22])
  const plateRotateX = useTransform(smoothY, [-0.5, 0.5], [18, -18])
  const plateX = useTransform(smoothX, [-0.5, 0.5], [-24, 24])
  const plateY = useTransform(smoothY, [-0.5, 0.5], [-18, 18])
  const badgeX = useTransform(smoothX, [-0.5, 0.5], [22, -22])
  const badgeY = useTransform(smoothY, [-0.5, 0.5], [16, -16])

  const handleMouseMove = (e) => {
    const rect = sectionRef.current?.getBoundingClientRect()
    if (!rect) return
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5)
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex min-h-screen flex-col justify-between overflow-x-clip bg-[#080909] pt-28 pb-10 lg:pt-32 lg:pb-12"
    >
      {/* Background Cinematic Photography with Parallax */}
      <motion.div
        style={{ x: bgX, y: bgY, scale: 1.07 }}
        className="pointer-events-none absolute inset-0 z-0"
      >
        <img
          src={HERO_DATA.heroImage}
          alt="IronVault Fitness dark luxury strength training floor"
          className="h-full w-full object-cover object-center opacity-45 contrast-125 grayscale-[25%]"
        />
      </motion.div>

      {/* Dark Vignettes & Atmospheric Lighting */}
      <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#080909] via-[#080909]/82 to-[#080909]/45" />
      <div className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-[#080909] via-transparent to-[#080909]/60" />
      <div className="pointer-events-none absolute -top-24 right-[-10%] z-[2] h-[540px] w-[540px] rounded-full bg-[#C6FF3D]/10 blur-[130px]" />
      <div className="noise-overlay pointer-events-none absolute inset-0 z-[3] opacity-60" />

      {/* Subtle floating particle field */}
      <AmbientParticles />

      {/* Main Hero Grid */}
      <div className="relative z-20 mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-12">
        {/* Left Content Column */}
        <div className="lg:col-span-7">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.04] px-4 py-1.5 backdrop-blur-md"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#C6FF3D]" />
            <span className="font-heading text-[11px] font-semibold tracking-[0.22em] text-white/85 uppercase">
              {HERO_DATA.eyebrow}
            </span>
          </motion.div>

          {/* Oversized Display Headline */}
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[clamp(4.1rem,11vw,9.4rem)] leading-[0.86] tracking-[0.015em] text-white"
            >
              {HERO_DATA.headlineLine1}
            </motion.h1>
          </div>
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.85, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[clamp(4.1rem,11vw,9.4rem)] leading-[0.86] tracking-[0.015em] text-[#C6FF3D]"
            >
              {HERO_DATA.headlineLine2}
            </motion.h1>
          </div>

          {/* Supporting Copy */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.38 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#C2C2C2] sm:text-lg"
          >
            {HERO_DATA.subtext}
          </motion.p>

          {/* Primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.48 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={() => scrollTo('membership')}
              className="group inline-flex items-center gap-3 rounded-full bg-[#C6FF3D] px-7 py-4 font-heading text-xs font-bold tracking-[0.16em] text-[#080909] uppercase transition-all duration-300 hover:bg-white hover:shadow-[0_0_32px_rgba(198,255,61,0.5)] sm:px-8 sm:text-sm"
            >
              Explore Memberships
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              onClick={onBookSession}
              className="group inline-flex items-center gap-3 rounded-full border border-white/25 bg-white/[0.04] px-7 py-4 font-heading text-xs font-semibold tracking-[0.16em] text-white uppercase backdrop-blur-md transition-all duration-300 hover:border-[#C6FF3D] hover:bg-[#C6FF3D]/10 hover:text-[#C6FF3D] sm:px-8 sm:text-sm"
            >
              <Calendar className="h-4 w-4" />
              Book A Free Session
            </button>
          </motion.div>

          {/* Special Promotional Offer Banner */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.6 }}
            className="animate-pulse-lime mt-9 max-w-xl rounded-2xl border border-[#C6FF3D]/45 bg-[#111313]/85 p-4 backdrop-blur-xl sm:p-5"
          >
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 font-heading text-[10px] font-bold tracking-[0.22em] text-[#C6FF3D] uppercase">
                  <Flame className="h-3.5 w-3.5 fill-[#C6FF3D]" />
                  {HERO_DATA.offer.badge}
                </div>
                <p className="font-heading text-base font-bold tracking-wide text-white sm:text-lg">
                  {HERO_DATA.offer.title}
                </p>
                <p className="font-heading text-[10px] tracking-[0.2em] text-[#A1A1A1] uppercase">
                  {HERO_DATA.offer.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={onClaimOffer}
                className="shrink-0 rounded-full border border-[#C6FF3D] bg-[#C6FF3D]/15 px-5 py-2.5 font-heading text-[11px] font-bold tracking-[0.16em] text-[#C6FF3D] uppercase transition-all duration-300 hover:bg-[#C6FF3D] hover:text-[#080909]"
              >
                {HERO_DATA.offer.cta}
              </button>
            </div>
          </motion.div>
        </div>

        {/* Right 3D Interactive Visual Showcase */}
        <div className="relative hidden h-[520px] items-center justify-center lg:col-span-5 lg:flex [perspective:1200px]">
          {/* Animated Orbiting Lime Ring 1 */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
            className="pointer-events-none absolute h-[430px] w-[430px] rounded-full border border-dashed border-[#C6FF3D]/30"
          />

          {/* Animated Orbiting Lime Ring 2 */}
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 38, repeat: Infinity, ease: 'linear' }}
            style={{ rotateX: 68 }}
            className="pointer-events-none absolute h-[490px] w-[490px] rounded-full border border-[#C6FF3D]/25 shadow-[0_0_50px_rgba(198,255,61,0.12)]"
          />

          {/* 3D Floating Calibrated Olympic Weight Plate */}
          <motion.div
            style={{
              rotateX: plateRotateX,
              rotateY: plateRotateY,
              x: plateX,
              y: plateY,
              transformStyle: 'preserve-3d',
            }}
            initial={{ scale: 0.75, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex h-[340px] w-[340px] items-center justify-center"
          >
            {/* Ambient plate back-glow */}
            <div className="absolute inset-8 rounded-full bg-[#C6FF3D]/18 blur-[60px]" />

            {/* Outer beveled steel rim */}
            <div className="metallic-plate relative flex h-full w-full items-center justify-center rounded-full border-[6px] border-[#2C3133] shadow-[0_35px_90px_rgba(0,0,0,0.85),inset_0_2px_22px_rgba(255,255,255,0.14)]">
              {/* Engraved Lime Accent Ring */}
              <div className="absolute inset-6 rounded-full border-2 border-[#C6FF3D]/70 shadow-[0_0_18px_rgba(198,255,61,0.28)]" />
              <div className="absolute inset-11 rounded-full border border-white/10" />

              {/* Four structural grip cutouts */}
              {[0, 90, 180, 270].map((deg) => (
                <div
                  key={deg}
                  style={{ transform: `rotate(${deg}deg) translateY(-102px)` }}
                  className="absolute h-8 w-16 rounded-full border border-white/10 bg-[#080909]/90 shadow-[inset_0_4px_12px_rgba(0,0,0,0.9)]"
                />
              ))}

              {/* Engraved Brand Typography */}
              <span className="absolute top-14 font-display text-2xl tracking-[0.22em] text-white/85">
                IRONVAULT
              </span>
              <span className="absolute bottom-14 font-heading text-xs font-bold tracking-[0.34em] text-[#C6FF3D]">
                25 KG • CALIBRATED
              </span>

              {/* Center Olympic Collar */}
              <div className="relative flex h-24 w-24 items-center justify-center rounded-full border-4 border-[#3B4042] bg-gradient-to-br from-[#2a2e30] to-[#0d0f10] shadow-[inset_0_2px_10px_rgba(255,255,255,0.2),0_8px_20px_rgba(0,0,0,0.8)]">
                <div className="h-12 w-12 rounded-full border-2 border-[#C6FF3D]/80 bg-[#080909] shadow-[inset_0_0_16px_rgba(0,0,0,0.95)]" />
              </div>
            </div>
          </motion.div>

          {/* Floating Membership Badge */}
          <motion.div
            style={{ x: badgeX, y: badgeY }}
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            className="glass-panel absolute top-14 -left-4 z-30 rounded-2xl border border-[#C6FF3D]/35 px-4 py-3 shadow-2xl"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C6FF3D]/15 text-[#C6FF3D]">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <p className="font-heading text-[10px] font-bold tracking-[0.2em] text-[#C6FF3D] uppercase">
                  VIP Access Pass
                </p>
                <p className="font-heading text-sm font-semibold text-white">
                  2026 Club Edition
                </p>
              </div>
            </div>
          </motion.div>

          {/* Floating Performance Tag */}
          <motion.div
            style={{ x: badgeX, y: plateY }}
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
            className="glass-panel absolute right-0 bottom-14 z-30 rounded-2xl px-4 py-3 shadow-2xl"
          >
            <div className="flex items-center gap-2.5">
              <Sparkles className="h-4 w-4 text-[#C6FF3D]" />
              <span className="font-heading text-xs font-semibold tracking-wider text-white">
                Rated 4.9 / 5 by Athletes
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Floating Stats Panel */}
      <div className="relative z-20 mx-auto mt-12 w-full max-w-[1440px] px-5 sm:px-8 lg:mt-10 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.72 }}
          className="glass-panel grid grid-cols-1 divide-y divide-white/10 rounded-2xl sm:grid-cols-3 sm:divide-x sm:divide-y-0"
        >
          {HERO_DATA.stats.map((stat, idx) => (
            <div
              key={stat.label}
              className="flex items-center justify-between px-6 py-5 sm:flex-col sm:items-start sm:justify-center sm:px-8 sm:py-6"
            >
              <span className="font-display text-4xl leading-none tracking-wide text-[#C6FF3D] sm:text-5xl">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </span>
              <span className="mt-0 font-heading text-xs font-medium tracking-[0.18em] text-[#D1D1D1] uppercase sm:mt-1.5">
                {stat.label}
              </span>
              <span className="hidden text-[10px] font-heading tracking-[0.2em] text-white/25 sm:mt-1 sm:inline">
                0{idx + 1}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
