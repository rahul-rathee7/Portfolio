'use client'

import dynamic from 'next/dynamic'
import { useEffect, useRef } from 'react'
import { ArrowDown, ArrowUpRight, Download, Github, Linkedin, MapPin } from 'lucide-react'
import gsap from 'gsap'
import { HERO_CONTENT, SITE_CONFIG } from '@/lib/portfolio-data'
import { MagneticElement } from '@/components/ui/MagneticElement'
import { prefersReducedMotion } from '@/lib/webgl-support'

const HeroSculptureScene = dynamic(
  () => import('@/components/three/HeroNeuralScene').then((m) => m.HeroSculptureScene),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full min-h-[420px] w-full items-center justify-center rounded-[2.25rem] bg-[#E8E5FF]/70 sm:min-h-[500px] lg:min-h-[580px]">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#526EF5]/25 border-t-[#526EF5]" />
          <span className="font-grotesk text-xs font-semibold tracking-widest text-[#172C48]/70 uppercase">
            Loading 3D Sculpture
          </span>
        </div>
      </div>
    ),
  }
)

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (prefersReducedMotion() || !heroRef.current) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-hero-stagger]',
        { y: 16, opacity: 0.92 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.05,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        }
      )
    }, heroRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative flex min-h-screen items-center overflow-hidden bg-[#F4F0E8] pt-28 pb-14 sm:pt-32 sm:pb-20"
    >
      {/* Subtle architectural background texture */}
      <div aria-hidden="true" className="bg-ivory-grid pointer-events-none absolute inset-0 opacity-75" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 h-[520px] w-[520px] rounded-full bg-[#E8E5FF]/75 blur-[110px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* LEFT SIDE — Editorial Typography & CTAs */}
          <div className="lg:col-span-6">
            <div data-hero-stagger className="mb-6 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#172C48] px-3.5 py-1.5 font-grotesk text-[10px] font-semibold tracking-[0.14em] text-[#F4F0E8] uppercase sm:text-[11px]">
                <span className="h-2 w-2 rounded-full bg-[#C9F36A]" />
                {HERO_CONTENT.eyebrow}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#172C48]/15 bg-white px-3 py-1.5 font-grotesk text-[11px] font-semibold text-[#172C48]">
                <MapPin className="h-3.5 w-3.5 text-[#526EF5]" />
                {SITE_CONFIG.location}
              </span>
            </div>

            <div
              data-hero-stagger
              className="mb-3 font-grotesk text-xs font-bold tracking-[0.26em] text-[#526EF5] uppercase sm:text-sm"
            >
              {HERO_CONTENT.name}
            </div>

            <h1
              data-hero-stagger
              className="font-display text-[2.75rem] leading-[1.02] font-extrabold tracking-[-0.035em] text-[#172C48] sm:text-6xl xl:text-[4.35rem]"
            >
              {HERO_CONTENT.headingLine1}
              <span className="mt-1 block text-[#526EF5]">
                {HERO_CONTENT.headingLine2}
              </span>
            </h1>

            <p
              data-hero-stagger
              className="font-editorial mt-6 max-w-xl text-base leading-relaxed text-[#172C48]/78 sm:text-lg"
            >
              {HERO_CONTENT.description}
            </p>

            {/* Primary & Secondary Editorial CTAs */}
            <div data-hero-stagger className="mt-9 flex flex-wrap items-center gap-4">
              <MagneticElement strength={0.2}>
                <a
                  href="#projects"
                  className="group inline-flex items-center gap-3 rounded-full bg-[#526EF5] py-2 pr-2.5 pl-6 text-sm font-semibold text-white shadow-[0_20px_40px_-14px_rgba(82,110,245,0.55)] transition-all hover:bg-[#3F5AE0] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#172C48]"
                >
                  <span>{HERO_CONTENT.primaryCta}</span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#C9F36A] text-[#172C48] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </a>
              </MagneticElement>

              <MagneticElement strength={0.18}>
                <a
                  href={SITE_CONFIG.resumePath}
                  download="Rahul_Rathee_Resume.pdf"
                  className="inline-flex items-center gap-2.5 rounded-full border border-[#172C48]/20 bg-white px-6 py-3.5 text-sm font-semibold text-[#172C48] transition-all hover:border-[#172C48] hover:bg-[#E8E5FF]/55 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#526EF5]"
                >
                  <Download className="h-4 w-4 text-[#526EF5]" />
                  <span>{HERO_CONTENT.secondaryCta}</span>
                </a>
              </MagneticElement>
            </div>

            {/* Social Links & Scroll Anchor */}
            <div
              data-hero-stagger
              className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#172C48]/12 pt-6"
            >
              <div className="flex flex-wrap items-center gap-5">
                <a
                  href={SITE_CONFIG.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 whitespace-nowrap font-grotesk text-xs font-semibold text-[#172C48]/80 transition-colors hover:text-[#526EF5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#526EF5]"
                >
                  <Github className="h-4 w-4 text-[#172C48]" />
                  <span>GitHub</span>
                </a>
                <a
                  href={SITE_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 whitespace-nowrap font-grotesk text-xs font-semibold text-[#172C48]/80 transition-colors hover:text-[#526EF5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#526EF5]"
                >
                  <Linkedin className="h-4 w-4 text-[#526EF5]" />
                  <span>LinkedIn</span>
                </a>
              </div>

              <a
                href="#about"
                aria-label="Scroll to About section"
                className="inline-flex items-center gap-2 font-grotesk text-xs font-semibold tracking-[0.16em] text-[#172C48]/65 uppercase transition-colors hover:text-[#172C48]"
              >
                <span>Scroll</span>
                <ArrowDown className="h-3.5 w-3.5 text-[#526EF5]" />
              </a>
            </div>
          </div>

          {/* RIGHT SIDE — 3D Gallery Installation */}
          <div className="lg:col-span-6" data-hero-stagger>
            <div className="relative overflow-hidden rounded-[2.25rem] border border-[#172C48]/12 bg-gradient-to-br from-[#E8E5FF] via-[#EFECE9] to-[#E8E5FF]/90 shadow-[0_36px_90px_-34px_rgba(23,44,72,0.28)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#526EF5]/16 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-[#C9F36A]/28 blur-3xl"
              />
              <HeroSculptureScene />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
