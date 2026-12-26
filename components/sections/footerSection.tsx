'use client'

import { Github, Linkedin, Mail } from 'lucide-react'
import { NAV_ITEMS, SITE_CONFIG } from '@/lib/portfolio-data'

export function FooterSection() {
  return (
    <footer className="border-t border-[#172C48]/12 bg-[#F4F0E8] py-10 text-[#172C48]">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="font-grotesk text-sm font-bold tracking-[0.14em] text-[#172C48]">
              {SITE_CONFIG.brandName}
            </span>
            <span className="text-[#172C48]/30">/</span>
            <span className="font-grotesk text-xs font-bold text-[#526EF5]">
              {SITE_CONFIG.brandMono}
            </span>
          </div>
          <p className="mt-1.5 font-grotesk text-xs font-medium text-[#172C48]/65">
            © 2026 Rahul Rathee · Python AI Engineer &amp; Backend Developer
          </p>
        </div>

        <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-5">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="font-grotesk text-xs font-semibold text-[#172C48]/75 transition-colors hover:text-[#526EF5]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={SITE_CONFIG.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#172C48]/15 bg-white text-[#172C48] transition-colors hover:border-[#526EF5] hover:bg-[#526EF5] hover:text-white"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={SITE_CONFIG.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#172C48]/15 bg-white text-[#172C48] transition-colors hover:border-[#526EF5] hover:bg-[#526EF5] hover:text-white"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            aria-label="Send email"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#172C48]/15 bg-white text-[#172C48] transition-colors hover:border-[#526EF5] hover:bg-[#526EF5] hover:text-white"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  )
}
