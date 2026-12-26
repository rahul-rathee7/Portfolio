'use client'

import { useState } from 'react'
import { Calendar, Layers, MapPin } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { EXPERIENCE_LIST } from '@/lib/portfolio-data'
import { cn } from '@/lib/utils'

export function ExperienceSection() {
  const primaryExp = EXPERIENCE_LIST[0]
  const secondaryExp = EXPERIENCE_LIST[1]
  const [activeModuleIdx, setActiveModuleIdx] = useState(0)
  const modules = primaryExp.architectureModules ?? []
  const activeModule = modules[activeModuleIdx]

  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-[#101B33] py-24 text-[#F4F0E8] sm:py-32"
    >
      <div aria-hidden="true" className="bg-navy-grid pointer-events-none absolute inset-0 opacity-75" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header */}
        <div
          className="mb-16 flex flex-col justify-between gap-6 border-b border-[#E8E5FF]/15 pb-10 lg:flex-row lg:items-end"
          data-reveal
        >
          <div>
            <div className="mb-3 font-grotesk text-xs font-bold tracking-[0.22em] text-[#C9F36A] uppercase">
              03 / Career &amp; Production Systems
            </div>
            <h2 className="font-display text-4xl font-extrabold tracking-[-0.03em] text-white sm:text-6xl">
              Engineering Experience.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#E8E5FF]/75">
            Designing resilient backend services, durable event synchronization, cloud
            object storage pipelines, and conversational LLM automation.
          </p>
        </div>

        {/* V-PATROL Prominent Asymmetric Case Study */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14" data-reveal>
          {/* Left Sticky Column: Masthead + Interactive System Architecture Explorer */}
          <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <div className="mb-4 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#C9F36A] px-3.5 py-1 font-grotesk text-[11px] font-bold tracking-wider text-[#101B33] uppercase">
                Primary Experience
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E8E5FF]/20 px-3 py-1 font-grotesk text-xs text-[#E8E5FF]/85">
                <Calendar className="h-3.5 w-3.5 text-[#526EF5]" />
                {primaryExp.period}
              </span>
            </div>

            <h3 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {primaryExp.company}
            </h3>
            <div className="mt-1 flex flex-wrap items-center gap-3 font-grotesk text-base font-semibold text-[#C9F36A]">
              <span>{primaryExp.role}</span>
              <span className="text-[#E8E5FF]/35">·</span>
              <span className="inline-flex items-center gap-1 text-sm font-medium text-[#E8E5FF]/75">
                <MapPin className="h-3.5 w-3.5 text-[#526EF5]" />
                {primaryExp.location}
              </span>
            </div>

            <p className="font-editorial mt-5 text-sm leading-relaxed text-[#E8E5FF]/80 sm:text-base">
              {primaryExp.summary}
            </p>

            {/* Interactive System Architecture Explorer */}
            {modules.length > 0 && (
              <div className="mt-7 rounded-3xl border border-[#E8E5FF]/15 bg-[#172C48]/70 p-5">
                <div className="mb-3 flex items-center gap-2 font-grotesk text-[11px] font-bold tracking-[0.16em] text-[#C9F36A] uppercase">
                  <Layers className="h-3.5 w-3.5" />
                  <span>System Pipeline Explorer</span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {modules.map((mod, idx) => {
                    const active = idx === activeModuleIdx
                    return (
                      <button
                        key={mod.title}
                        type="button"
                        onClick={() => setActiveModuleIdx(idx)}
                        className={cn(
                          'rounded-xl border px-3 py-2.5 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9F36A]',
                          active
                            ? 'border-[#526EF5] bg-[#526EF5] text-white'
                            : 'border-[#E8E5FF]/12 bg-[#101B33]/70 text-[#E8E5FF]/75 hover:border-[#E8E5FF]/30 hover:text-white'
                        )}
                      >
                        <div className="font-grotesk text-[10px] font-bold opacity-80">
                          0{idx + 1}
                        </div>
                        <div className="mt-0.5 font-grotesk text-xs font-bold">
                          {mod.title}
                        </div>
                      </button>
                    )
                  })}
                </div>

                <AnimatePresence mode="wait">
                  {activeModule && (
                    <motion.div
                      key={activeModule.title}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="mt-3.5 rounded-2xl border border-[#E8E5FF]/12 bg-[#101B33] p-4"
                    >
                      <div className="font-grotesk text-xs font-bold text-[#C9F36A]">
                        {activeModule.flow}
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#E8E5FF]/85">
                        {activeModule.detail}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}

            {/* Stack Tags */}
            <div className="mt-6 flex flex-wrap gap-2">
              {primaryExp.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-[#E8E5FF]/16 bg-[#172C48]/60 px-3 py-1 font-grotesk text-[11px] font-semibold text-[#E8E5FF]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Right Column: Numbered Engineering Ledger */}
          <div className="lg:col-span-7">
            <div className="mb-4 font-grotesk text-xs font-bold tracking-[0.2em] text-[#526EF5] uppercase">
              Key Backend Responsibilities &amp; Systems Delivered
            </div>
            <div className="divide-y divide-[#E8E5FF]/15 border-t border-b border-[#E8E5FF]/15">
              {primaryExp.highlights.map((bullet, idx) => (
                <div
                  key={idx}
                  className="group flex items-start gap-5 py-5 transition-colors hover:bg-[#172C48]/45 hover:px-3"
                >
                  <span className="mt-0.5 font-grotesk text-xs font-bold text-[#C9F36A]">
                    0{idx + 1}
                  </span>
                  <p className="font-editorial text-sm leading-relaxed text-[#F4F0E8]/90 sm:text-[15px]">
                    {bullet}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Previous Experience: Geeta Technical Hub */}
        {secondaryExp && (
          <div
            className="mt-20 rounded-[2rem] border border-[#E8E5FF]/15 bg-[#172C48]/55 p-7 sm:p-10"
            data-reveal
          >
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <div className="font-grotesk text-[11px] font-bold tracking-[0.18em] text-[#526EF5] uppercase">
                  Previous Experience · {secondaryExp.period}
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold text-white">
                  {secondaryExp.company}
                </h3>
                <div className="mt-1 font-grotesk text-sm font-semibold text-[#C9F36A]">
                  {secondaryExp.role} · {secondaryExp.location}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#E8E5FF]/78">
                  {secondaryExp.summary}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {secondaryExp.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#E8E5FF]/15 bg-[#101B33] px-3 py-1 font-grotesk text-[11px] font-semibold text-[#E8E5FF]/90"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="divide-y divide-[#E8E5FF]/12 border-t border-[#E8E5FF]/12 lg:col-span-7 lg:border-t-0 lg:border-l lg:pl-8">
                {secondaryExp.highlights.map((bullet, idx) => (
                  <div key={idx} className="flex items-start gap-4 py-3.5 first:pt-0">
                    <span className="mt-0.5 font-grotesk text-xs font-bold text-[#526EF5]">
                      0{idx + 1}
                    </span>
                    <p className="text-sm leading-relaxed text-[#F4F0E8]/85">{bullet}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
