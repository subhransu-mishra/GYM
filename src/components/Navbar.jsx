import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ArrowUpRight, Dumbbell } from 'lucide-react'
import { BRAND, NAV_LINKS } from '../data/gymData'

export default function Navbar({ activeSection, onSelectPlan }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const handleNavClick = (id) => {
    setMobileOpen(false)
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const handleJoinClick = () => {
    setMobileOpen(false)
    if (onSelectPlan) {
      onSelectPlan('PRO — ₹1,999 / Month')
    }
    const el = document.getElementById('membership')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'border-b border-white/10 bg-[#080909]/88 py-3.5 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.5)]'
            : 'border-b border-transparent bg-gradient-to-b from-[#080909]/80 via-[#080909]/30 to-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Logo */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="group flex items-center gap-2.5 focus:outline-none"
            aria-label="IronVault Fitness Home"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-sm bg-[#C6FF3D] text-[#080909] transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3">
              <Dumbbell className="h-5 w-5 stroke-[2.5]" />
            </div>
            <div className="flex flex-col text-left leading-none">
              <span className="font-display text-2xl tracking-[0.12em] text-white sm:text-[26px]">
                {BRAND.name}
                <span className="text-[#C6FF3D]">.</span>
              </span>
              <span className="font-heading text-[8px] font-semibold tracking-[0.34em] text-[#A1A1A1]">
                FITNESS CLUB
              </span>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-1 xl:flex" aria-label="Primary Navigation">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleNavClick(link.id)}
                  className={`relative px-3.5 py-2 font-heading text-xs font-medium tracking-[0.14em] uppercase transition-colors duration-200 ${
                    isActive ? 'text-[#C6FF3D]' : 'text-white/75 hover:text-white'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-indicator"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute right-3.5 bottom-0 left-3.5 h-[2px] bg-[#C6FF3D]"
                    />
                  )}
                </button>
              )
            })}
          </nav>

          {/* Right CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleJoinClick}
              className="group hidden items-center gap-2 rounded-full bg-[#C6FF3D] px-5 py-2.5 font-heading text-xs font-bold tracking-[0.14em] text-[#080909] uppercase transition-all duration-300 hover:bg-white hover:shadow-[0_0_24px_rgba(198,255,61,0.45)] sm:inline-flex"
            >
              Join The Club
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#111313]/80 text-white transition-colors hover:border-[#C6FF3D] hover:text-[#C6FF3D] xl:hidden"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Fullscreen Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-[#080909]/98 backdrop-blur-2xl xl:hidden"
          >
            <div className="flex h-full flex-col justify-between px-6 pt-28 pb-10">
              <nav className="flex flex-col gap-2" aria-label="Mobile Navigation">
                {NAV_LINKS.map((link, idx) => {
                  const isActive = activeSection === link.id
                  return (
                    <motion.button
                      key={link.id}
                      type="button"
                      initial={{ opacity: 0, x: -24 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -16 }}
                      transition={{ delay: idx * 0.04, duration: 0.35 }}
                      onClick={() => handleNavClick(link.id)}
                      className={`group flex items-center justify-between border-b border-white/8 py-3.5 text-left font-display text-4xl tracking-wide transition-colors ${
                        isActive ? 'text-[#C6FF3D]' : 'text-white hover:text-[#C6FF3D]'
                      }`}
                    >
                      <span>{link.label}</span>
                      <span className="font-heading text-xs tracking-[0.2em] text-[#A1A1A1] group-hover:text-[#C6FF3D]">
                        0{idx + 1}
                      </span>
                    </motion.button>
                  )
                })}
              </nav>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="space-y-4"
              >
                <button
                  type="button"
                  onClick={handleJoinClick}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#C6FF3D] px-6 py-4 font-heading text-sm font-bold tracking-[0.16em] text-[#080909] uppercase"
                >
                  Join The Club
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <p className="text-center font-heading text-[11px] tracking-[0.22em] text-[#A1A1A1] uppercase">
                  {BRAND.tagline}
                </p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
