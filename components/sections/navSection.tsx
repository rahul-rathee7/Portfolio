'use client'

import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { NAV_ITEMS, SITE_CONFIG } from '@/lib/portfolio-data'
import { cn } from '@/lib/utils'

export function NavSection() {
  const [activeId, setActiveId] = useState<string>('hero')
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id)
    const observers: IntersectionObserver[] = []

    sectionIds.forEach((id) => {
      const element = document.getElementById(id)
      if (!element) return
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveId(id)
            }
          })
        },
        { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
      )
      observer.observe(element)
      observers.push(observer)
    })

    return () => {
      observers.forEach((obs) => obs.disconnect())
    }
  }, [])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <header className="fixed top-0 right-0 left-0 z-[100] px-4 pt-3 sm:px-6 sm:pt-4">
      <nav
        aria-label="Primary Navigation"
        className={cn(
          'mx-auto flex max-w-7xl items-center justify-between rounded-full px-4 py-2.5 transition-all duration-300 sm:px-6',
          scrolled
            ? 'glass-ivory shadow-[0_18px_42px_-20px_rgba(23,44,72,0.22)]'
            : 'border border-[#172C48]/10 bg-[#F4F0E8]/70 backdrop-blur-md'
        )}
      >
        <a
          href="#hero"
          className="group flex items-center gap-3 rounded-full pr-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#526EF5]"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#172C48] font-grotesk text-xs font-bold tracking-wider text-[#F4F0E8] transition-colors group-hover:bg-[#526EF5]">
            RR
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-grotesk text-xs font-bold tracking-[0.14em] text-[#172C48] sm:text-sm">
              {SITE_CONFIG.brandName}
            </span>
            <span className="mt-0.5 font-grotesk text-[10px] font-medium tracking-[0.2em] text-[#172C48]/60">
              {SITE_CONFIG.brandMono}
            </span>
          </div>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  className={cn(
                    'relative inline-flex items-center rounded-full px-4 py-2 font-grotesk text-xs font-semibold tracking-[0.08em] uppercase transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#526EF5]',
                    isActive
                      ? 'text-white'
                      : 'text-[#172C48]/70 hover:text-[#172C48]'
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      aria-hidden="true"
                      className="absolute inset-0 z-0 rounded-full bg-[#526EF5]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-2.5">
          {SITE_CONFIG.availability.visible && (
            <div className="hidden items-center gap-2 rounded-full border border-[#172C48]/12 bg-[#C9F36A]/55 px-3.5 py-1.5 sm:flex">
              <span
                aria-hidden="true"
                className={cn(
                  'h-2 w-2 rounded-full',
                  SITE_CONFIG.availability.active ? 'bg-[#172C48]' : 'bg-[#172C48]/40'
                )}
              />
              <span className="font-grotesk text-[11px] font-semibold tracking-wide text-[#172C48]">
                {SITE_CONFIG.availability.label}
              </span>
            </div>
          )}

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#172C48]/15 bg-white text-[#172C48] transition-colors hover:border-[#526EF5] hover:text-[#526EF5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#526EF5] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Editorial Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="mx-auto mt-2.5 max-w-7xl overflow-hidden rounded-3xl border border-[#172C48]/12 bg-white/95 p-4 shadow-[0_24px_60px_-20px_rgba(23,44,72,0.28)] backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeId === item.id
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      'flex items-center justify-between rounded-2xl px-4 py-3 font-grotesk text-xs font-bold tracking-[0.12em] uppercase transition-colors',
                      isActive
                        ? 'bg-[#526EF5] text-white'
                        : 'text-[#172C48] hover:bg-[#E8E5FF]/70'
                    )}
                  >
                    <span>
                      0{idx + 1} · {item.label}
                    </span>
                    <span className="text-[11px]">{isActive ? 'ACTIVE' : '→'}</span>
                  </a>
                )
              })}
              {SITE_CONFIG.availability.visible && (
                <div className="mt-2 flex items-center gap-2 border-t border-[#172C48]/10 px-4 pt-3">
                  <span className="h-2 w-2 rounded-full bg-[#526EF5]" />
                  <span className="font-grotesk text-[11px] font-semibold text-[#172C48]/80">
                    {SITE_CONFIG.availability.label}
                  </span>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
