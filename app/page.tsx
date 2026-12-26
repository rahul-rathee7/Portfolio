'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { AboutSection } from '@/components/sections/aboutSection'
import { ContactSection } from '@/components/sections/contactSection'
import { EducationSection } from '@/components/sections/EducationSection'
import { ExperienceSection } from '@/components/sections/ExperienceSection'
import { FooterSection } from '@/components/sections/footerSection'
import { HeroSection } from '@/components/sections/heroSection'
import { NavSection } from '@/components/sections/navSection'
import { ProjectSection } from '@/components/sections/projectSection'
import { SkillSection } from '@/components/sections/skillSection'
import { AmbientCursor } from '@/components/ui/AmbientCursor'
import { ScrollProgress } from '@/components/ui/ScrollProgress'
import { prefersReducedMotion } from '@/lib/webgl-support'

gsap.registerPlugin(ScrollTrigger)

export default function Home() {
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (prefersReducedMotion() || !rootRef.current) return

    const ctx = gsap.context(() => {
      const revealEls = gsap.utils.toArray('[data-reveal]') as HTMLElement[]
      revealEls.forEach((el: HTMLElement) => {
        gsap.fromTo(
          el,
          { y: 20, opacity: 0.12 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              once: true,
            },
          }
        )
      })
    }, rootRef)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={rootRef} className="relative min-h-screen bg-[#F4F0E8] text-[#172C48]">
      <ScrollProgress />
      <AmbientCursor />
      <NavSection />
      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <SkillSection />
        <ExperienceSection />
        <ProjectSection />
        <EducationSection />
        <ContactSection />
      </main>
      <FooterSection />
    </div>
  )
}
