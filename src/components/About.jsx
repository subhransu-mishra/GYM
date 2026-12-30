import { motion } from 'framer-motion'
import { Award, Target, Users, ArrowUpRight } from 'lucide-react'
import { ABOUT_DATA } from '../data/gymData'
import { Reveal } from './MotionPrimitives'

const ICON_MAP = {
  Award,
  Target,
  Users,
}

export default function About() {
  const scrollToFacilities = () => {
    const el = document.getElementById('facilities')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="about"
      className="relative overflow-x-clip bg-[#080909] py-24 sm:py-32"
    >
      {/* Subtle architectural marquee band */}
      <div className="mb-20 overflow-hidden border-y border-white/8 bg-[#0c0e0e] py-4">
        <div className="animate-marquee flex w-max items-center gap-12 whitespace-nowrap">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="flex items-center gap-12">
              <span className="font-display text-3xl tracking-[0.14em] text-white/85 sm:text-4xl">
                STRENGTH
              </span>
              <span className="h-2 w-2 rounded-full bg-[#C6FF3D]" />
              <span className="font-display text-stroke-white text-3xl tracking-[0.14em] sm:text-4xl">
                DISCIPLINE
              </span>
              <span className="h-2 w-2 rounded-full bg-[#C6FF3D]" />
              <span className="font-display text-3xl tracking-[0.14em] text-white/85 sm:text-4xl">
                PERFORMANCE
              </span>
              <span className="h-2 w-2 rounded-full bg-[#C6FF3D]" />
              <span className="font-display text-stroke-lime text-3xl tracking-[0.14em] sm:text-4xl">
                TRANSFORMATION
              </span>
              <span className="h-2 w-2 rounded-full bg-[#C6FF3D]" />
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-16 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-12">
        {/* Left Staggered Editorial Imagery */}
        <div className="relative lg:col-span-6">
          <Reveal className="relative z-10 overflow-hidden rounded-2xl border border-white/10">
            <motion.img
              whileHover={{ scale: 1.04 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              src={ABOUT_DATA.primaryImage}
              alt="Athlete training intensely at IronVault Fitness"
              loading="lazy"
              className="h-[460px] w-full object-cover object-center sm:h-[580px]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080909]/70 via-transparent to-transparent" />
          </Reveal>

          {/* Staggered secondary image */}
          <Reveal
            delay={0.2}
            className="absolute -right-2 -bottom-10 z-20 hidden w-56 overflow-hidden rounded-2xl border-4 border-[#080909] shadow-2xl sm:block md:w-64 lg:-right-8"
          >
            <img
              src={ABOUT_DATA.secondaryImage}
              alt="IronVault premium gym floor"
              loading="lazy"
              className="h-44 w-full object-cover object-center md:h-52"
            />
          </Reveal>

          {/* Floating Experience Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="glass-panel absolute top-6 left-4 z-20 rounded-2xl border border-[#C6FF3D]/40 px-5 py-4 shadow-2xl sm:top-8 sm:-left-4"
          >
            <p className="font-display text-5xl leading-none text-[#C6FF3D]">
              {ABOUT_DATA.badgeValue}
            </p>
            <p className="mt-1 font-heading text-[10px] font-bold tracking-[0.22em] text-white uppercase">
              {ABOUT_DATA.badgeLabel}
            </p>
          </motion.div>
        </div>

        {/* Right Content Column */}
        <div className="lg:col-span-6 lg:pl-6">
          <Reveal y={16}>
            <div className="mb-4 inline-flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#C6FF3D]" />
              <span className="font-heading text-xs font-semibold tracking-[0.26em] text-[#C6FF3D] uppercase">
                {ABOUT_DATA.label}
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <h2 className="font-display text-5xl leading-[0.92] tracking-wide text-white sm:text-6xl md:text-7xl">
              {ABOUT_DATA.title}
            </h2>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mt-6 text-lg leading-relaxed text-white/90">
              {ABOUT_DATA.intro}
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#A1A1A1]">
              {ABOUT_DATA.philosophy}
            </p>
          </Reveal>

          {/* Three Highlighted Values */}
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {ABOUT_DATA.values.map((val, idx) => {
              const Icon = ICON_MAP[val.icon] || Award
              return (
                <Reveal key={val.title} delay={0.22 + idx * 0.08}>
                  <div className="group h-full rounded-2xl border border-white/8 bg-[#111313] p-5 transition-all duration-300 hover:border-[#C6FF3D]/40 hover:bg-[#151818]">
                    <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#C6FF3D]/12 text-[#C6FF3D] transition-transform duration-300 group-hover:scale-110">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-heading text-sm font-bold tracking-wide text-white">
                      {val.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1A1]">
                      {val.description}
                    </p>
                  </div>
                </Reveal>
              )
            })}
          </div>

          <Reveal delay={0.42}>
            <button
              type="button"
              onClick={scrollToFacilities}
              className="group mt-10 inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/[0.04] px-7 py-4 font-heading text-xs font-bold tracking-[0.18em] text-white uppercase transition-all duration-300 hover:border-[#C6FF3D] hover:bg-[#C6FF3D] hover:text-[#080909]"
            >
              Discover Our Story
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
