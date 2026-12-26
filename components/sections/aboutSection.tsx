'use client'

import { ArrowUpRight, GraduationCap } from 'lucide-react'
import {
  ABOUT_CONTENT,
  EDUCATION_INFO,
  HERO_CONTENT,
  SITE_CONFIG,
} from '@/lib/portfolio-data'

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative border-t border-[#172C48]/12 bg-[#F4F0E8] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Editorial Masthead */}
        <div
          className="mb-14 flex flex-col justify-between gap-6 border-b border-[#172C48]/12 pb-10 lg:flex-row lg:items-end"
          data-reveal
        >
          <div>
            <div className="mb-3 flex items-center gap-3 font-grotesk text-xs font-bold tracking-[0.22em] text-[#526EF5] uppercase">
              <span>01 / Editorial Profile</span>
            </div>
            <h2 className="font-display text-4xl font-extrabold tracking-[-0.03em] text-[#172C48] sm:text-6xl">
              {ABOUT_CONTENT.heading}
            </h2>
          </div>

          <p className="max-w-md font-grotesk text-sm leading-relaxed font-medium text-[#172C48]/75">
            Building reliable backend infrastructure, event-driven pipelines, and
            applied AI systems from ingestion to retrieval.
          </p>
        </div>

        {/* Horizontal Architectural Metrics Ledger (No repetitive card boxes) */}
        <div
          className="mb-16 grid grid-cols-2 divide-y divide-[#172C48]/12 border-b border-[#172C48]/12 pb-10 sm:grid-cols-4 sm:divide-x sm:divide-y-0"
          data-reveal
        >
          {ABOUT_CONTENT.verifiedStats.map((stat, idx) => (
            <div
              key={stat.label}
              className="flex flex-col justify-between px-4 py-4 sm:px-6 sm:py-2 first:sm:pl-0"
            >
              <div className="flex items-center gap-2">
                <span
                  className={`h-2 w-2 rounded-full ${
                    idx % 2 === 0 ? 'bg-[#526EF5]' : 'bg-[#C9F36A] ring-1 ring-[#172C48]/20'
                  }`}
                />
                <span className="font-grotesk text-[11px] font-semibold tracking-wider text-[#172C48]/55 uppercase">
                  {stat.context}
                </span>
              </div>
              <div className="mt-4 font-display text-4xl font-extrabold tracking-tight text-[#172C48] sm:text-5xl">
                {stat.value}
              </div>
              <div className="mt-1.5 text-sm font-semibold text-[#172C48]/80">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Asymmetric 12-Column Magazine Spread */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Narrative Column */}
          <div className="space-y-6 lg:col-span-7" data-reveal>
            <p className="font-display text-xl leading-snug font-semibold text-[#172C48] sm:text-2xl">
              {ABOUT_CONTENT.paragraphs[0]}
            </p>
            <div className="font-editorial space-y-5 text-base leading-[1.8] text-[#172C48]/80 sm:text-[17px]">
              {ABOUT_CONTENT.paragraphs.slice(1).map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Selected Engineering Interests as Editorial Hairline Rows */}
            <div className="pt-6">
              <div className="mb-4 font-grotesk text-xs font-bold tracking-[0.2em] text-[#526EF5] uppercase">
                Selected Engineering Interests
              </div>
              <div className="divide-y divide-[#172C48]/12 border-t border-b border-[#172C48]/12">
                {ABOUT_CONTENT.interests.map((interest, idx) => (
                  <div
                    key={interest}
                    className="group flex items-center justify-between py-3.5 transition-colors hover:bg-[#E8E5FF]/45 hover:px-3"
                  >
                    <div className="flex items-center gap-4">
                      <span className="font-grotesk text-xs font-bold text-[#526EF5]">
                        0{idx + 1}
                      </span>
                      <span className="font-grotesk text-sm font-semibold text-[#172C48] sm:text-base">
                        {interest}
                      </span>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[#172C48]/40 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#526EF5]" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: White Editorial Dossier + Soft Lavender Education Sheet */}
          <div className="space-y-6 lg:col-span-5" data-reveal>
            <div className="editorial-sheet overflow-hidden rounded-[1.75rem]">
              <div className="bg-[#172C48] px-7 py-6 text-white">
                <div className="font-grotesk text-[11px] font-semibold tracking-[0.2em] text-[#C9F36A] uppercase">
                  Professional Identity
                </div>
                <div className="mt-1.5 font-display text-xl font-bold">
                  {SITE_CONFIG.primaryTitle}
                </div>
              </div>

              <div className="p-7">
                <div className="mb-4 font-grotesk text-xs font-bold tracking-[0.18em] text-[#172C48]/60 uppercase">
                  Core Specializations
                </div>
                <ul className="divide-y divide-[#172C48]/10">
                  {HERO_CONTENT.specializations.map((spec, idx) => (
                    <li
                      key={spec}
                      className="flex items-center justify-between py-3 text-sm font-medium text-[#172C48]"
                    >
                      <span>{spec}</span>
                      <span className="font-grotesk text-xs font-bold text-[#526EF5]">
                        0{idx + 1}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="rounded-[1.75rem] border border-[#172C48]/10 bg-[#E8E5FF] p-7">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#172C48] text-[#C9F36A]">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-grotesk text-[11px] font-bold tracking-[0.18em] text-[#526EF5] uppercase">
                    Education
                  </div>
                  <h3 className="mt-1 font-grotesk text-lg font-bold text-[#172C48]">
                    {EDUCATION_INFO.degree}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#172C48]/80">
                    {EDUCATION_INFO.institution} · {EDUCATION_INFO.location}
                  </p>
                  <span className="mt-3 inline-block rounded-full bg-white px-3.5 py-1 font-grotesk text-xs font-semibold text-[#172C48]">
                    {EDUCATION_INFO.period}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
