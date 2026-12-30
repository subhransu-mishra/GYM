import { Check, Sparkles, Flame, ArrowRight } from 'lucide-react'
import { PRICING_DATA } from '../data/gymData'
import { Reveal, SectionHeader } from './MotionPrimitives'

export default function Pricing({ onSelectPlan }) {
  return (
    <section
      id="membership"
      className="relative overflow-x-clip bg-[#0C0E0E] py-24 sm:py-32"
    >
      {/* Ambient Accent */}
      <div className="pointer-events-none absolute top-1/3 left-1/2 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-[#C6FF3D]/6 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeader
          label="MEMBERSHIP PLANS"
          title="INVEST IN YOUR STRONGER SELF."
          subtitle="Transparent, no-compromise memberships built to match your training intensity and transformation goals."
          align="center"
        />

        {/* Pricing Cards */}
        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch">
          {PRICING_DATA.map((plan, idx) => {
            const isPopular = plan.popular
            return (
              <Reveal key={plan.id} delay={idx * 0.1} className="flex">
                <div
                  className={`relative flex w-full flex-col justify-between rounded-3xl p-8 transition-transform duration-300 hover:-translate-y-1.5 sm:p-10 ${
                    isPopular
                      ? 'border-2 border-[#C6FF3D] bg-[#131616] shadow-[0_0_55px_-16px_rgba(198,255,61,0.38)]'
                      : 'border border-white/10 bg-[#111313] hover:border-white/25'
                  }`}
                >
                  {isPopular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C6FF3D] px-4 py-1.5 font-heading text-[10px] font-bold tracking-[0.22em] text-[#080909] uppercase shadow-lg">
                        <Sparkles className="h-3.5 w-3.5" />
                        {plan.badge}
                      </span>
                    </div>
                  )}

                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className={`font-heading text-xs font-bold tracking-[0.24em] uppercase ${
                          isPopular ? 'text-[#C6FF3D]' : 'text-[#A1A1A1]'
                        }`}
                      >
                        {plan.name}
                      </span>
                      <span className="font-heading text-[11px] tracking-[0.18em] text-white/30">
                        0{idx + 1}
                      </span>
                    </div>

                    <div className="mt-6 flex items-baseline gap-2">
                      <span className="font-display text-6xl leading-none tracking-wide text-white sm:text-7xl">
                        {plan.price}
                      </span>
                      <span className="font-heading text-sm font-medium text-[#A1A1A1]">
                        {plan.period}
                      </span>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-[#A1A1A1]">
                      {plan.tagline}
                    </p>

                    <div className="my-8 h-[1px] bg-white/10" />

                    <ul className="space-y-4">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-3">
                          <span
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                              isPopular
                                ? 'bg-[#C6FF3D] text-[#080909]'
                                : 'bg-white/10 text-[#C6FF3D]'
                            }`}
                          >
                            <Check className="h-3 w-3 stroke-[3]" />
                          </span>
                          <span className="text-sm text-[#EAEAEA]">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onSelectPlan?.(`${plan.name} — ${plan.price} ${plan.period}`)
                    }
                    className={`mt-10 flex w-full items-center justify-center gap-2 rounded-full px-6 py-4 font-heading text-xs font-bold tracking-[0.18em] uppercase transition-all duration-300 ${
                      isPopular
                        ? 'bg-[#C6FF3D] text-[#080909] hover:bg-white hover:shadow-[0_0_28px_rgba(198,255,61,0.5)]'
                        : 'border border-white/20 bg-white/[0.04] text-white hover:border-[#C6FF3D] hover:bg-[#C6FF3D] hover:text-[#080909]'
                    }`}
                  >
                    {plan.cta}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </Reveal>
            )
          })}
        </div>

        {/* Special Annual Offer Banner */}
        <Reveal delay={0.25} className="mt-14">
          <div className="relative overflow-hidden rounded-3xl border border-[#C6FF3D]/45 bg-gradient-to-r from-[#141911] via-[#111313] to-[#141911] p-8 sm:p-12 lg:p-14">
            <div className="pointer-events-none absolute -right-20 -bottom-20 h-72 w-72 rounded-full bg-[#C6FF3D]/15 blur-[90px]" />
            <div className="pointer-events-none absolute top-0 left-0 h-[2px] w-full bg-gradient-to-r from-transparent via-[#C6FF3D] to-transparent" />

            <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#C6FF3D]/40 bg-[#C6FF3D]/10 px-3.5 py-1 font-heading text-[10px] font-bold tracking-[0.22em] text-[#C6FF3D] uppercase">
                  <Flame className="h-3.5 w-3.5 fill-[#C6FF3D]" />
                  LIMITED-TIME OFFER
                </div>
                <h3 className="font-display text-4xl leading-[0.95] tracking-wide text-white sm:text-5xl lg:text-6xl">
                  YOUR 12-MONTH TRANSFORMATION STARTS HERE.
                </h3>
                <p className="mt-3 font-heading text-xl font-bold tracking-wide text-[#C6FF3D] sm:text-2xl">
                  ANNUAL MEMBERSHIP — JUST ₹7,999
                </p>
              </div>

              <button
                type="button"
                onClick={() => onSelectPlan?.('Annual Offer — ₹7,999 / Year')}
                className="group inline-flex shrink-0 items-center gap-3 rounded-full bg-[#C6FF3D] px-8 py-4 font-heading text-xs font-bold tracking-[0.18em] text-[#080909] uppercase transition-all duration-300 hover:bg-white hover:shadow-[0_0_32px_rgba(198,255,61,0.55)] sm:text-sm"
              >
                Claim Annual Offer
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
