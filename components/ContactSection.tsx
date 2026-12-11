'use client';

import { motion } from 'framer-motion';
import { Globe2, Mail } from 'lucide-react';
import type { InquiryFormData } from '@/lib/siteData';
import { contactEmail, services, siteUrl } from '@/lib/siteData';

interface ContactSectionProps {
  formData: InquiryFormData;
  onChange: (field: keyof InquiryFormData, value: string) => void;
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
  statusMessage: string;
}

const fieldClassName =
  'w-full rounded-xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-white placeholder:text-slate-500 focus:border-amber-300 focus:outline-none';

export function ContactSection({ formData, onChange, onSubmit, statusMessage }: ContactSectionProps) {
  return (
    <section id="contact" className="relative bg-slate-900 py-24 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="badge-luxury">Contact JGIX</span>
          <h2 className="mt-6 text-4xl font-semibold leading-tight text-white sm:text-5xl">
            Tell us what you&apos;re <span className="gradient-text">working on.</span>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-300">
            Share the challenge, the outcome you need and any timing or technical context. We&apos;ll review the
            requirements and discuss a suitable next step.
          </p>
          <div className="mt-9 space-y-5">
            <a href={`mailto:${contactEmail}`} className="flex items-start gap-4 text-slate-200 hover:text-amber-200">
              <Mail aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-amber-300" />
              <span>
                <span className="block text-xs font-semibold uppercase tracking-wider text-slate-400">Email</span>
                <span className="mt-1 block">{contactEmail}</span>
              </span>
            </a>
            <a href={siteUrl} className="flex items-start gap-4 text-slate-200 hover:text-amber-200">
              <Globe2 aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-amber-300" />
              <span>
                <span className="block text-xs font-semibold uppercase tracking-wider text-slate-400">Website</span>
                <span className="mt-1 block break-all">{siteUrl}</span>
              </span>
            </a>
          </div>
        </motion.div>

        <motion.div
          className="premium-panel p-6 sm:p-8"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="mb-6 text-sm leading-relaxed text-slate-300">
            This static website does not send form data to a server. Submitting prepares an email draft in your
            email app; review it and press Send. If no email app opens, email us directly using the address shown.
          </p>
          <form onSubmit={onSubmit}>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="mb-2 block text-sm font-medium text-slate-200">
                  Full name <span aria-hidden="true" className="text-amber-300">*</span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={formData.name}
                  onChange={(event) => onChange('name', event.target.value)}
                  className={fieldClassName}
                  placeholder="Your name"
                  minLength={2}
                  maxLength={120}
                  required
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="mb-2 block text-sm font-medium text-slate-200">
                  Email address <span aria-hidden="true" className="text-amber-300">*</span>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={formData.email}
                  onChange={(event) => onChange('email', event.target.value)}
                  className={fieldClassName}
                  placeholder="you@example.com"
                  maxLength={254}
                  required
                />
              </div>
              <div>
                <label htmlFor="contact-organization" className="mb-2 block text-sm font-medium text-slate-200">
                  Company or organization <span className="text-slate-500">(optional)</span>
                </label>
                <input
                  id="contact-organization"
                  name="organization"
                  type="text"
                  autoComplete="organization"
                  value={formData.organization}
                  onChange={(event) => onChange('organization', event.target.value)}
                  className={fieldClassName}
                  placeholder="Organization name"
                  maxLength={160}
                />
              </div>
              <div>
                <label htmlFor="contact-service" className="mb-2 block text-sm font-medium text-slate-200">
                  Service required <span aria-hidden="true" className="text-amber-300">*</span>
                </label>
                <select
                  id="contact-service"
                  name="service"
                  value={formData.service}
                  onChange={(event) => onChange('service', event.target.value)}
                  className={fieldClassName}
                  required
                >
                  <option value="" disabled>Select a service</option>
                  {services.map((service) => (
                    <option key={service.title} value={service.title}>{service.title}</option>
                  ))}
                  <option value="Other / not sure">Other / not sure</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="contact-description" className="mb-2 block text-sm font-medium text-slate-200">
                  Project description <span aria-hidden="true" className="text-amber-300">*</span>
                </label>
                <textarea
                  id="contact-description"
                  name="description"
                  rows={5}
                  value={formData.description}
                  onChange={(event) => onChange('description', event.target.value)}
                  className={`${fieldClassName} resize-y`}
                  placeholder="What are you trying to achieve? Include any requirements or constraints."
                  minLength={10}
                  maxLength={4000}
                  required
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="contact-budget" className="mb-2 block text-sm font-medium text-slate-200">
                  Budget <span className="text-slate-500">(optional)</span>
                </label>
                <select
                  id="contact-budget"
                  name="budget"
                  value={formData.budget}
                  onChange={(event) => onChange('budget', event.target.value)}
                  className={fieldClassName}
                >
                  <option value="">Prefer not to say</option>
                  <option value="Under USD 1,000">Under USD 1,000</option>
                  <option value="USD 1,000–5,000">USD 1,000–5,000</option>
                  <option value="Over USD 5,000">Over USD 5,000</option>
                  <option value="Not sure yet">Not sure yet</option>
                </select>
              </div>
            </div>

            <button type="submit" className="btn-luxury mt-6 w-full">
              Prepare Email Draft
            </button>
            {statusMessage && (
              <p role="status" aria-live="polite" className="mt-4 text-sm leading-relaxed text-amber-100">
                {statusMessage}
              </p>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  );
}
