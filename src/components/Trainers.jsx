import { Award } from 'lucide-react'
import { InstagramIcon, XIcon, LinkedInIcon } from './SocialIcons'
import { TRAINERS_DATA } from '../data/gymData'
import { Reveal, SectionHeader } from './MotionPrimitives'

export default function Trainers() {
  return (
    <section
      id="trainers"
      className="relative overflow-x-clip bg-[#0C0E0E] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            label="COACHING ROSTER"
            title="TRAIN WITH THE BEST."
            subtitle="World-class coaches who pair biomechanical precision with relentless accountability."
          />
          <Reveal delay={0.2}>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#111313] px-4 py-2 font-heading text-xs font-semibold tracking-[0.16em] text-white/80 uppercase">
              <Award className="h-4 w-4 text-[#C6FF3D]" />
              Internationally Certified
            </div>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TRAINERS_DATA.map((trainer, idx) => (
            <Reveal key={trainer.id} delay={idx * 0.08}>
              <article className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#111313]">
                {/* Portrait */}
                <div className="relative h-[430px] overflow-hidden">
                  <img
                    src={trainer.image}
                    alt={`${trainer.name} - ${trainer.role}`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080909] via-[#080909]/35 to-transparent" />

                  {/* Experience Pill */}
                  <span className="absolute top-4 left-4 rounded-full border border-white/15 bg-[#080909]/70 px-3 py-1 font-heading text-[10px] font-bold tracking-[0.18em] text-[#C6FF3D] uppercase backdrop-blur-md">
                    {trainer.experience}
                  </span>

                  {/* Social Icons */}
                  <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-90 transition-all duration-300 lg:translate-x-2 lg:opacity-0 lg:group-hover:translate-x-0 lg:group-hover:opacity-100">
                    <a
                      href={trainer.socials.instagram}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${trainer.name} on Instagram`}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#080909]/80 text-white backdrop-blur-md transition-colors hover:border-[#C6FF3D] hover:bg-[#C6FF3D] hover:text-[#080909]"
                    >
                      <InstagramIcon className="h-4 w-4" />
                    </a>
                    <a
                      href={trainer.socials.twitter}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${trainer.name} on X`}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#080909]/80 text-white backdrop-blur-md transition-colors hover:border-[#C6FF3D] hover:bg-[#C6FF3D] hover:text-[#080909]"
                    >
                      <XIcon className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={trainer.socials.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${trainer.name} on LinkedIn`}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#080909]/80 text-white backdrop-blur-md transition-colors hover:border-[#C6FF3D] hover:bg-[#C6FF3D] hover:text-[#080909]"
                    >
                      <LinkedInIcon className="h-4 w-4" />
                    </a>
                  </div>

                  {/* Overlay Info */}
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <p className="font-heading text-[11px] font-bold tracking-[0.2em] text-[#C6FF3D] uppercase">
                      {trainer.role}
                    </p>
                    <h3 className="mt-1 font-display text-3xl tracking-wide text-white">
                      {trainer.name}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#CCCCCC]">
                      {trainer.bio}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
