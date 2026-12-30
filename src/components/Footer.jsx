import { useState } from 'react'
import { Dumbbell, ArrowRight, Check } from 'lucide-react'
import { InstagramIcon, YouTubeIcon, FacebookIcon, XIcon } from './SocialIcons'
import { BRAND, NAV_LINKS, FACILITIES_DATA } from '../data/gymData'

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const [error, setError] = useState('')

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Enter a valid email address.')
      return
    }
    setError('')
    setSubscribed(true)
    setEmail('')
  }

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#080909] pt-20 pb-8">
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <button
              type="button"
              onClick={() => scrollTo('home')}
              className="flex items-center gap-2.5 text-left"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-[#C6FF3D] text-[#080909]">
                <Dumbbell className="h-5 w-5 stroke-[2.5]" />
              </div>
              <div>
                <span className="block font-display text-3xl leading-none tracking-[0.12em] text-white">
                  {BRAND.name}
                  <span className="text-[#C6FF3D]">.</span>
                </span>
                <span className="font-heading text-[9px] font-semibold tracking-[0.3em] text-[#A1A1A1]">
                  {BRAND.tagline}
                </span>
              </div>
            </button>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#A1A1A1]">
              An architectural performance sanctuary engineered for athletes,
              founders, and everyday lifters committed to building lasting
              strength.
            </p>

            {/* Social Icons */}
            <div className="mt-6 flex items-center gap-3">
              {[
                { Icon: InstagramIcon, href: BRAND.socials.instagram, label: 'Instagram' },
                { Icon: YouTubeIcon, href: BRAND.socials.youtube, label: 'YouTube' },
                { Icon: FacebookIcon, href: BRAND.socials.facebook, label: 'Facebook' },
                { Icon: XIcon, href: BRAND.socials.twitter, label: 'X / Twitter' },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-[#111313] text-white/80 transition-all duration-300 hover:border-[#C6FF3D] hover:bg-[#C6FF3D] hover:text-[#080909]"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="font-heading text-xs font-bold tracking-[0.22em] text-white uppercase">
              Navigation
            </h4>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => scrollTo(link.id)}
                    className="text-sm text-[#A1A1A1] transition-colors hover:text-[#C6FF3D]"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Training Programs */}
          <div className="lg:col-span-3">
            <h4 className="font-heading text-xs font-bold tracking-[0.22em] text-white uppercase">
              Training Programs
            </h4>
            <ul className="mt-5 space-y-3">
              {FACILITIES_DATA.map((f) => (
                <li key={f.id}>
                  <button
                    type="button"
                    onClick={() => scrollTo('facilities')}
                    className="text-sm text-[#A1A1A1] transition-colors hover:text-[#C6FF3D]"
                  >
                    {f.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter & Contact */}
          <div className="lg:col-span-3">
            <h4 className="font-heading text-xs font-bold tracking-[0.22em] text-white uppercase">
              Stay In The Loop
            </h4>
            <p className="mt-4 text-sm text-[#A1A1A1]">
              Get training protocols, member events, and early-access offers.
            </p>

            <form onSubmit={handleSubscribe} className="mt-4 space-y-2.5" noValidate>
              <div className="flex items-center gap-2 rounded-full border border-white/15 bg-[#111313] p-1.5 pl-4 focus-within:border-[#C6FF3D]">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (error) setError('')
                    if (subscribed) setSubscribed(false)
                  }}
                  placeholder="Your email address"
                  aria-label="Newsletter email address"
                  className="w-full bg-transparent text-xs text-white placeholder-[#707070] outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#C6FF3D] text-[#080909] transition-colors hover:bg-white"
                >
                  {subscribed ? (
                    <Check className="h-4 w-4 stroke-[3]" />
                  ) : (
                    <ArrowRight className="h-4 w-4" />
                  )}
                </button>
              </div>
              {error && <p className="pl-2 text-xs text-red-400">{error}</p>}
              {subscribed && (
                <p className="pl-2 text-xs text-[#C6FF3D]">
                  Demo signup saved. Thanks for subscribing!
                </p>
              )}
            </form>

            <div className="mt-6 space-y-1 text-xs text-[#A1A1A1]">
              <p>{BRAND.phone}</p>
              <p>{BRAND.email}</p>
            </div>
          </div>
        </div>

        {/* Oversized Background Typography */}
        <div className="pointer-events-none mt-16 select-none overflow-hidden text-center">
          <p className="font-display text-[clamp(4.4rem,16vw,15rem)] leading-[0.82] tracking-[0.04em] text-white/[0.04]">
            STAY STRONG.
          </p>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-4 flex flex-col items-center justify-between gap-3 border-t border-white/8 pt-6 text-xs text-[#7F7F7F] sm:flex-row">
          <p>© {CURRENT_YEAR} {BRAND.fullName}. All rights reserved.</p>
          <p className="font-heading tracking-[0.16em] uppercase">
            Engineered For Performance
          </p>
        </div>
      </div>
    </footer>
  )
}
