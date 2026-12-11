'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Boxes, Workflow } from 'lucide-react';
import { heroCopy, heroHeadline, heroTitle } from '@/lib/siteData';

interface HeroSectionProps {
  scrollY: number;
}

export function HeroSection({ scrollY }: HeroSectionProps) {
  return (
    <section className="hero-gradient relative flex min-h-[88vh] items-center overflow-hidden bg-grid pb-16 pt-32 sm:pb-24">
      <div className="hero-overlay" />
      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          style={{ transform: `translateY(${Math.min(scrollY * 0.015, 18)}px)` }}
        >
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-amber-300">
            Jagadeesh Global Industries
          </p>
          <h1 className="gradient-text mb-5 text-7xl font-bold tracking-tight sm:text-8xl lg:text-9xl">
            {heroTitle}
          </h1>
          <h2 className="mb-6 max-w-3xl text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
            {heroHeadline}
          </h2>
          <p className="mb-4 max-w-2xl text-lg leading-relaxed text-slate-300 sm:text-xl">
            {heroCopy}
          </p>
          <p className="mb-9 text-sm font-medium tracking-wide text-amber-200">
            Build. Automate. Scale.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href="#contact" className="btn-luxury inline-flex items-center justify-center gap-2">
              Start a Project
              <ArrowRight aria-hidden="true" className="h-5 w-5" />
            </a>
            <a href="#services" className="btn-luxury-outline inline-flex items-center justify-center">
              Explore Our Services
            </a>
          </div>
        </motion.div>

        <motion.aside
          aria-label="JGIX focus"
          className="premium-panel relative overflow-hidden p-7 sm:p-9"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12 }}
        >
          <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-amber-400/10 blur-3xl" />
          <p className="relative mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-amber-300">
            A practical technology partner
          </p>
          <h3 className="relative mb-8 text-2xl font-semibold leading-snug text-white sm:text-3xl">
            Services for today. Products for tomorrow.
          </h3>
          <div className="relative space-y-5">
            <div className="flex gap-4 border-t border-slate-700/70 pt-5">
              <Workflow aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-amber-300" />
              <div>
                <h4 className="font-semibold text-white">Technology services</h4>
                <p className="mt-1 text-sm leading-relaxed text-slate-400">
                  Websites, software, automation and technical problem-solving for businesses and startups.
                </p>
              </div>
            </div>
            <div className="flex gap-4 border-t border-slate-700/70 pt-5">
              <Boxes aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-amber-300" />
              <div>
                <h4 className="font-semibold text-white">Our own product work</h4>
                <p className="mt-1 text-sm leading-relaxed text-slate-400">
                  Developing useful digital products alongside client projects, with plans clearly labeled.
                </p>
              </div>
            </div>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
