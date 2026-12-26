'use client'

import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'
import {
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Github,
  Layers,
  X,
} from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { PROJECTS_LIST, SITE_CONFIG, type ProjectItem } from '@/lib/portfolio-data'
import { MagneticElement } from '@/components/ui/MagneticElement'
import { cn } from '@/lib/utils'

const ProjectArchitectureScene = dynamic(
  () =>
    import('@/components/three/ProjectArchitectureScene').then(
      (m) => m.ProjectArchitectureScene
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-64 w-full items-center justify-center sm:h-80">
        <div className="h-7 w-7 animate-spin rounded-full border-2 border-[#526EF5]/25 border-t-[#526EF5]" />
      </div>
    ),
  }
)

export function ProjectSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <section
      id="projects"
      className="relative border-t border-[#172C48]/10 bg-[#F4F0E8] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Masthead */}
        <div
          className="mb-16 flex flex-col justify-between gap-6 border-b border-[#172C48]/12 pb-10 sm:flex-row sm:items-end"
          data-reveal
        >
          <div>
            <div className="mb-3 font-grotesk text-xs font-bold tracking-[0.22em] text-[#526EF5] uppercase">
              04 / Featured Engineering Work
            </div>
            <h2 className="font-display text-4xl font-extrabold tracking-[-0.03em] text-[#172C48] sm:text-6xl">
              Selected Engineering Work.
            </h2>
          </div>

          <a
            href={SITE_CONFIG.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-full border border-[#172C48]/18 bg-white px-5 py-2.5 font-grotesk text-xs font-bold text-[#172C48] transition-colors hover:border-[#526EF5] hover:text-[#526EF5] sm:self-auto"
          >
            <Github className="h-4 w-4" />
            <span>github.com/rahul-rathee7</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Large Asymmetric Alternating Editorial Showcases */}
        <div className="space-y-12">
          {PROJECTS_LIST.map((project, idx) => {
            const isReversed = idx % 2 === 1

            return (
              <article
                key={project.id}
                data-reveal
                className={cn(
                  'overflow-hidden rounded-[2.25rem] border border-[#172C48]/12 p-6 sm:p-10 lg:p-12',
                  isReversed
                    ? 'bg-[#E8E5FF]'
                    : 'bg-white shadow-[0_28px_70px_-34px_rgba(23,44,72,0.18)]'
                )}
              >
                <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
                  {/* Editorial Content Column */}
                  <div
                    className={cn(
                      'lg:col-span-6',
                      isReversed ? 'lg:order-2' : 'lg:order-1'
                    )}
                  >
                    <div className="mb-4 flex flex-wrap items-center gap-2.5">
                      <span className="rounded-full bg-[#172C48] px-3.5 py-1 font-grotesk text-[11px] font-bold text-[#C9F36A] uppercase">
                        0{idx + 1} · {project.category}
                      </span>
                      <span className="rounded-full border border-[#172C48]/15 bg-[#F4F0E8] px-3 py-1 font-grotesk text-[11px] font-semibold text-[#172C48]">
                        {project.statusLabel}
                      </span>
                    </div>

                    <h3 className="font-display text-3xl font-extrabold tracking-tight text-[#172C48] sm:text-5xl">
                      {project.title}
                    </h3>
                    <div className="mt-1 font-grotesk text-base font-bold text-[#526EF5]">
                      {project.subtitle}
                    </div>

                    <p className="font-editorial mt-4 text-sm leading-relaxed text-[#172C48]/82 sm:text-base">
                      {project.description}
                    </p>

                    {/* Challenge & What I Built Split */}
                    <div className="mt-6 grid grid-cols-1 gap-4 border-t border-[#172C48]/12 pt-6 sm:grid-cols-2">
                      <div>
                        <div className="font-grotesk text-[11px] font-bold tracking-[0.16em] text-[#526EF5] uppercase">
                          Engineering Challenge
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#172C48]/78">
                          {project.challenge}
                        </p>
                      </div>
                      <div>
                        <div className="font-grotesk text-[11px] font-bold tracking-[0.16em] text-[#172C48] uppercase">
                          What I Built
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#172C48]/78">
                          {project.solution}
                        </p>
                      </div>
                    </div>

                    {/* Key Highlights */}
                    <ul className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {project.highlights.slice(0, 6).map((hl) => (
                        <li
                          key={hl}
                          className="flex items-start gap-2 text-xs font-medium text-[#172C48]"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#526EF5]" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Stack Pills */}
                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className={cn(
                            'rounded-full border border-[#172C48]/12 px-3 py-1 font-grotesk text-[11px] font-semibold text-[#172C48]',
                            isReversed ? 'bg-white' : 'bg-[#F4F0E8]'
                          )}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      <MagneticElement strength={0.16}>
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className={cn(
                            'inline-flex items-center gap-2.5 rounded-full px-6 py-3 font-grotesk text-xs font-bold tracking-wider uppercase transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#526EF5]',
                            isReversed
                              ? 'bg-[#172C48] text-white hover:bg-[#526EF5]'
                              : 'bg-[#526EF5] text-white hover:bg-[#3F5AE0]'
                          )}
                        >
                          <Layers className="h-4 w-4 text-[#C9F36A]" />
                          <span>Inspect Full Architecture ({project.highlights.length})</span>
                        </button>
                      </MagneticElement>

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#172C48]/20 bg-white px-4 py-3 font-grotesk text-xs font-bold text-[#172C48] hover:border-[#526EF5]"
                        >
                          <Github className="h-4 w-4" />
                          <span>GitHub</span>
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#172C48]/20 bg-white px-4 py-3 font-grotesk text-xs font-bold text-[#172C48] hover:border-[#526EF5]"
                        >
                          <ExternalLink className="h-4 w-4" />
                          <span>Live Demo</span>
                        </a>
                      )}
                    </div>
                  </div>

                  {/* 3D Interactive Visual Stage */}
                  <div
                    className={cn(
                      'lg:col-span-6',
                      isReversed ? 'lg:order-1' : 'lg:order-2'
                    )}
                  >
                    <div
                      className={cn(
                        'overflow-hidden rounded-[1.75rem] border border-[#172C48]/10 p-5 sm:p-6',
                        isReversed ? 'bg-white' : 'bg-[#E8E5FF]'
                      )}
                    >
                      <div className="mb-2 flex items-center justify-between">
                        <span className="font-grotesk text-[11px] font-bold tracking-[0.16em] text-[#172C48]/60 uppercase">
                          Interactive 3D System View
                        </span>
                        <span className="rounded-full bg-[#C9F36A] px-2.5 py-0.5 font-grotesk text-[10px] font-bold text-[#172C48]">
                          WebGL
                        </span>
                      </div>

                      <ProjectArchitectureScene sceneType={project.sceneType} />

                      {/* 4-Stage Pipeline Legend */}
                      <div className="mt-4 grid grid-cols-2 gap-2.5">
                        {project.architectureFlow.map((step, stepIdx) => (
                          <div
                            key={step.stage}
                            className={cn(
                              'rounded-xl border border-[#172C48]/10 p-3',
                              isReversed ? 'bg-[#F4F0E8]' : 'bg-white/90'
                            )}
                          >
                            <div className="font-grotesk text-[10px] font-bold text-[#526EF5]">
                              0{stepIdx + 1} · {step.stage}
                            </div>
                            <p className="mt-1 text-[11px] leading-snug text-[#172C48]/75">
                              {step.detail}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>

      {/* Architecture Deep-Dive Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="fixed inset-0 z-[150] flex items-center justify-center bg-[#101B33]/75 p-4 backdrop-blur-md"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.22 }}
              className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-[2rem] border border-[#172C48]/15 bg-[#F4F0E8] p-6 text-[#172C48] shadow-2xl sm:p-9"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#172C48]/12 pb-5">
                <div>
                  <div className="font-grotesk text-xs font-bold tracking-[0.18em] text-[#526EF5] uppercase">
                    {selectedProject.category}
                  </div>
                  <h3
                    id="project-modal-title"
                    className="mt-1 font-display text-2xl font-extrabold text-[#172C48] sm:text-3xl"
                  >
                    {selectedProject.title} — {selectedProject.subtitle}
                  </h3>
                </div>
                <button
                  type="button"
                  aria-label="Close architecture modal"
                  onClick={() => setSelectedProject(null)}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#172C48]/15 bg-white text-[#172C48] transition-colors hover:bg-[#172C48] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#526EF5]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="font-editorial mt-5 text-sm leading-relaxed text-[#172C48]/85 sm:text-base">
                {selectedProject.description}
              </p>

              <div className="mt-6">
                <div className="mb-3 flex items-center gap-2 font-grotesk text-xs font-bold tracking-[0.16em] text-[#526EF5] uppercase">
                  <Cpu className="h-4 w-4" />
                  <span>System Pipeline Flow</span>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {selectedProject.architectureFlow.map((step, idx) => (
                    <div
                      key={step.stage}
                      className="rounded-2xl border border-[#172C48]/10 bg-white p-4"
                    >
                      <div className="font-grotesk text-[11px] font-bold text-[#526EF5]">
                        STAGE 0{idx + 1}
                      </div>
                      <div className="mt-0.5 font-grotesk text-sm font-bold text-[#172C48]">
                        {step.stage}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#172C48]/75">
                        {step.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <div className="mb-3 font-grotesk text-xs font-bold tracking-[0.16em] text-[#172C48]/65 uppercase">
                  Complete Engineering Highlights
                </div>
                <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {selectedProject.highlights.map((hl) => (
                    <li
                      key={hl}
                      className="flex items-start gap-2.5 rounded-xl border border-[#172C48]/10 bg-white px-3.5 py-2.5 text-xs font-medium text-[#172C48]"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#526EF5]" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#172C48]/12 pt-5">
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-[#E8E5FF] px-3 py-1 font-grotesk text-[11px] font-semibold text-[#172C48]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="rounded-full bg-[#172C48] px-5 py-2 font-grotesk text-xs font-bold text-white hover:bg-[#526EF5]"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
