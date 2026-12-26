'use client'

import dynamic from 'next/dynamic'
import { useState } from 'react'
import { ArrowRight, Brain, Cloud, Cpu, Database, Layout, Sparkles } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { SKILL_CATEGORIES } from '@/lib/portfolio-data'
import { cn } from '@/lib/utils'

const ToolkitPolyhedronScene = dynamic(
  () => import('@/components/three/ToolkitPolyhedronScene').then((m) => m.ToolkitPolyhedronScene),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-56 w-full items-center justify-center sm:h-64">
        <div className="h-7 w-7 animate-spin rounded-full border-2 border-[#526EF5]/25 border-t-[#526EF5]" />
      </div>
    ),
  }
)

const ICONS = {
  cpu: Cpu,
  sparkles: Sparkles,
  database: Database,
  cloud: Cloud,
  layout: Layout,
  brain: Brain,
} as const

export function SkillSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [viewMode, setViewMode] = useState<'studio' | 'matrix'>('studio')
  const activeCategory = SKILL_CATEGORIES[activeIndex]
  const ActiveIcon = ICONS[activeCategory.iconName]

  return (
    <section
      id="expertise"
      className="relative border-t border-[#172C48]/10 bg-[#E8E5FF] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header & Mode Switch */}
        <div
          className="mb-14 flex flex-col justify-between gap-6 border-b border-[#172C48]/12 pb-10 lg:flex-row lg:items-end"
          data-reveal
        >
          <div className="max-w-2xl">
            <div className="mb-3 font-grotesk text-xs font-bold tracking-[0.22em] text-[#526EF5] uppercase">
              02 / Technical Expertise
            </div>
            <h2 className="font-display text-4xl font-extrabold tracking-[-0.03em] text-[#172C48] sm:text-6xl">
              My Engineering Toolkit.
            </h2>
          </div>

          <div className="inline-flex self-start rounded-full border border-[#172C48]/12 bg-white p-1.5 shadow-sm lg:self-auto">
            <button
              type="button"
              onClick={() => setViewMode('studio')}
              className={cn(
                'rounded-full px-4 py-2 font-grotesk text-xs font-bold tracking-wider uppercase transition-colors',
                viewMode === 'studio'
                  ? 'bg-[#172C48] text-white'
                  : 'text-[#172C48]/70 hover:text-[#172C48]'
              )}
            >
              3D Cluster Studio
            </button>
            <button
              type="button"
              onClick={() => setViewMode('matrix')}
              className={cn(
                'rounded-full px-4 py-2 font-grotesk text-xs font-bold tracking-wider uppercase transition-colors',
                viewMode === 'matrix'
                  ? 'bg-[#172C48] text-white'
                  : 'text-[#172C48]/70 hover:text-[#172C48]'
              )}
            >
              Full Stack Index
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {viewMode === 'studio' ? (
            <motion.div
              key="studio"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12"
            >
              {/* Left Interactive Domain Directory */}
              <div className="divide-y divide-[#172C48]/14 border-t border-b border-[#172C48]/14 lg:col-span-6">
                {SKILL_CATEGORIES.map((category, idx) => {
                  const isActive = idx === activeIndex
                  const Icon = ICONS[category.iconName]

                  return (
                    <button
                      key={category.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      onMouseEnter={() => setActiveIndex(idx)}
                      className={cn(
                        'group flex w-full items-center justify-between gap-4 px-4 py-5 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#526EF5]',
                        isActive ? 'bg-white/90 px-6' : 'hover:bg-white/45 hover:px-5'
                      )}
                    >
                      <div className="flex items-center gap-4">
                        <span
                          className={cn(
                            'font-grotesk text-xs font-bold',
                            isActive ? 'text-[#526EF5]' : 'text-[#172C48]/50'
                          )}
                        >
                          0{idx + 1}
                        </span>
                        <div
                          className={cn(
                            'flex h-10 w-10 items-center justify-center rounded-xl transition-colors',
                            isActive
                              ? 'bg-[#526EF5] text-white'
                              : 'bg-white text-[#172C48]'
                          )}
                        >
                          <Icon className="h-4 w-4" />
                        </div>
                        <div>
                          <div className="font-grotesk text-base font-bold text-[#172C48] sm:text-lg">
                            {category.title}
                          </div>
                          <div className="text-xs text-[#172C48]/65">
                            {category.subtitle}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="hidden rounded-full bg-[#F4F0E8] px-2.5 py-1 font-grotesk text-[11px] font-semibold text-[#172C48] sm:inline-block">
                          {category.skills.length}
                        </span>
                        <span
                          className={cn(
                            'flex h-8 w-8 items-center justify-center rounded-full transition-transform',
                            isActive
                              ? 'bg-[#C9F36A] text-[#172C48]'
                              : 'text-[#172C48]/40 group-hover:translate-x-0.5'
                          )}
                        >
                          <ArrowRight className="h-4 w-4" />
                        </span>
                      </div>
                    </button>
                  )
                })}
              </div>

              {/* Right White Studio Sheet + Interactive 3D Object */}
              <div className="lg:col-span-6">
                <div className="editorial-sheet rounded-[2rem] p-6 sm:p-8">
                  <div className="grid grid-cols-1 items-center gap-6 sm:grid-cols-12">
                    <div className="rounded-2xl bg-[#F4F0E8] p-2 sm:col-span-5">
                      <ToolkitPolyhedronScene
                        activeAccent={activeCategory.accent}
                        activeIndex={activeIndex}
                      />
                    </div>

                    <div className="sm:col-span-7">
                      <div className="inline-flex items-center gap-2 rounded-full bg-[#E8E5FF] px-3 py-1 font-grotesk text-[11px] font-bold tracking-wider text-[#526EF5] uppercase">
                        <ActiveIcon className="h-3.5 w-3.5" />
                        <span>Cluster 0{activeIndex + 1}</span>
                      </div>
                      <h3 className="mt-3 font-display text-2xl font-bold text-[#172C48]">
                        {activeCategory.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#172C48]/75">
                        {activeCategory.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="mt-7 border-t border-[#172C48]/10 pt-6">
                    <div className="mb-3 font-grotesk text-[11px] font-bold tracking-[0.18em] text-[#172C48]/55 uppercase">
                      Technologies &amp; Capabilities
                    </div>
                    <motion.div
                      key={activeCategory.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.22 }}
                      className="flex flex-wrap gap-2.5"
                    >
                      {activeCategory.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full border border-[#172C48]/12 bg-[#F4F0E8] px-4 py-2 font-grotesk text-xs font-semibold text-[#172C48] transition-colors hover:border-[#526EF5] hover:bg-[#526EF5] hover:text-white"
                        >
                          {skill}
                        </span>
                      ))}
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="matrix"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="editorial-sheet divide-y divide-[#172C48]/12 overflow-hidden rounded-[2rem]"
            >
              {SKILL_CATEGORIES.map((category, idx) => {
                const Icon = ICONS[category.iconName]
                return (
                  <div
                    key={category.id}
                    className="grid grid-cols-1 gap-5 p-6 sm:p-7 lg:grid-cols-12 lg:items-center"
                  >
                    <div className="flex items-center gap-4 lg:col-span-4">
                      <span className="font-grotesk text-xs font-bold text-[#526EF5]">
                        0{idx + 1}
                      </span>
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E8E5FF] text-[#172C48]">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <h3 className="font-grotesk text-base font-bold text-[#172C48]">
                          {category.title}
                        </h3>
                        <p className="text-xs text-[#172C48]/65">{category.subtitle}</p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2 lg:col-span-8">
                      {category.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full border border-[#172C48]/12 bg-[#F4F0E8] px-3.5 py-1.5 font-grotesk text-xs font-semibold text-[#172C48] transition-colors hover:border-[#526EF5] hover:bg-[#526EF5] hover:text-white"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
