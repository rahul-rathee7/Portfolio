'use client'

import { Award, GraduationCap } from 'lucide-react'
import { ACHIEVEMENTS_LIST, EDUCATION_INFO } from '@/lib/portfolio-data'

export function EducationSection() {
  return (
    <section
      id="education"
      className="relative border-t border-[#172C48]/12 bg-[#F4F0E8] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-12" data-reveal>
          <div className="mb-3 font-grotesk text-xs font-bold tracking-[0.22em] text-[#526EF5] uppercase">
            05 / Academic &amp; Recognition
          </div>
          <h2 className="font-display text-3xl font-extrabold tracking-[-0.03em] text-[#172C48] sm:text-5xl">
            Education &amp; Achievements.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-12 border-t border-[#172C48]/14 pt-10 lg:grid-cols-12">
          {/* Minimal Editorial Degree Anchor */}
          <div className="lg:col-span-5" data-reveal>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#172C48] text-[#C9F36A]">
                <GraduationCap className="h-5 w-5" />
              </span>
              <span className="font-grotesk text-xs font-bold tracking-[0.16em] text-[#526EF5] uppercase">
                Undergraduate Degree
              </span>
            </div>

            <div className="mt-5 font-display text-4xl font-extrabold tracking-tight text-[#172C48]/20 sm:text-5xl">
              2022—2026
            </div>
            <h3 className="mt-2 font-display text-2xl font-bold text-[#172C48]">
              {EDUCATION_INFO.institution}
            </h3>
            <p className="mt-1 font-grotesk text-base font-semibold text-[#526EF5]">
              {EDUCATION_INFO.degree}
            </p>
            <p className="mt-2 text-sm font-medium text-[#172C48]/70">
              {EDUCATION_INFO.period} · {EDUCATION_INFO.location}
            </p>
          </div>

          {/* Minimal Hairline Achievements Ledger */}
          <div
            className="divide-y divide-[#172C48]/14 border-t border-b border-[#172C48]/14 lg:col-span-7"
            data-reveal
          >
            {ACHIEVEMENTS_LIST.map((item, idx) => (
              <div
                key={item.title}
                className="flex flex-col justify-between gap-4 py-6 sm:flex-row sm:items-start"
              >
                <div className="flex items-start gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E8E5FF] text-[#526EF5]">
                    <Award className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="font-grotesk text-[11px] font-bold tracking-[0.16em] text-[#526EF5] uppercase">
                      0{idx + 1} · {item.event}
                    </div>
                    <h3 className="mt-1 font-grotesk text-lg font-bold text-[#172C48]">
                      {item.title}
                    </h3>
                    <p className="font-editorial mt-1.5 text-sm leading-relaxed text-[#172C48]/78">
                      {item.detail}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 self-start rounded-full bg-[#C9F36A]/70 px-3 py-1 font-grotesk text-xs font-bold text-[#172C48]">
                  {item.date}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
