import { motion, useInView, animate } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

export function Reveal({
  children,
  className = '',
  delay = 0,
  y = 28,
  duration = 0.7,
  once = true,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.15 }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function AnimatedCounter({ value, suffix = '', prefix = '', duration = 1.8 }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.5 })
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    if (!isInView) return
    const controls = animate(0, value, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplayValue(Math.round(latest)),
    })
    return () => controls.stop()
  }, [isInView, value, duration])

  return (
    <span ref={ref}>
      {prefix}
      {displayValue.toLocaleString()}
      {suffix}
    </span>
  )
}

export function SectionHeader({ label, title, subtitle, align = 'left' }) {
  const isCenter = align === 'center'
  return (
    <div className={isCenter ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <Reveal y={16}>
        <div
          className={`mb-4 inline-flex items-center gap-3 ${
            isCenter ? 'justify-center' : ''
          }`}
        >
          <span className="h-[2px] w-8 bg-[#C6FF3D]" />
          <span className="font-heading text-xs font-semibold tracking-[0.26em] text-[#C6FF3D] uppercase">
            {label}
          </span>
        </div>
      </Reveal>
      <Reveal delay={0.08} y={24}>
        <h2 className="font-display text-5xl leading-[0.94] tracking-wide text-white sm:text-6xl md:text-7xl lg:text-8xl">
          {title}
        </h2>
      </Reveal>
      {subtitle && (
        <Reveal delay={0.16} y={18}>
          <p
            className={`mt-5 text-base leading-relaxed text-[#A1A1A1] sm:text-lg ${
              isCenter ? 'mx-auto max-w-2xl' : 'max-w-xl'
            }`}
          >
            {subtitle}
          </p>
        </Reveal>
      )}
    </div>
  )
}
