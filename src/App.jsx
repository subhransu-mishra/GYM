import { useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Facilities from './components/Facilities'
import Equipment from './components/Equipment'
import Trainers from './components/Trainers'
import Testimonials from './components/Testimonials'
import Pricing from './components/Pricing'
import Gallery from './components/Gallery'
import Contact from './components/Contact'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import { NAV_LINKS } from './data/gymData'

export default function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [selectedPlan, setSelectedPlan] = useState('PRO — ₹1,999 / Month')

  // Track active section while scrolling
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id)
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.3, 0.6] }
    )

    NAV_LINKS.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const scrollToContactWithPlan = (planLabel) => {
    setSelectedPlan(planLabel)
    const el = document.getElementById('contact')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#080909] text-white">
        <Navbar
          activeSection={activeSection}
          onSelectPlan={(plan) => setSelectedPlan(plan)}
        />

        <main>
          <Hero
            onClaimOffer={() =>
              scrollToContactWithPlan('Annual Offer — ₹7,999 / Year')
            }
            onBookSession={() => scrollToContactWithPlan('Free Trial Session')}
          />
          <About />
          <Facilities
            onExploreProgram={() => scrollToContactWithPlan('Free Trial Session')}
          />
          <Equipment />
          <Trainers />
          <Testimonials />
          <Pricing onSelectPlan={scrollToContactWithPlan} />
          <Gallery />
          <Contact
            selectedPlan={selectedPlan}
            onPlanChange={(plan) => setSelectedPlan(plan)}
          />
        </main>

        <Footer />
        <WhatsAppButton />
      </div>
    </MotionConfig>
  )
}
