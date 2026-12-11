import Image from 'next/image';
import { contactEmail, siteUrl } from '@/lib/siteData';

const serviceLinks = [
  'Website Development',
  'Software Development',
  'Python Automation',
  'AI Chatbot Development',
  'Web3 Development',
  'Technical Consulting',
];

export function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_0.8fr_1fr]">
          <div>
            <a href="#top" className="mb-4 inline-flex items-center gap-3" aria-label="JGIX, back to top">
              <Image
                src="/230720207.png"
                alt=""
                width={40}
                height={40}
                className="rounded-lg object-cover"
              />
              <span className="text-xl font-bold tracking-wide text-white">JGIX</span>
            </a>
            <p className="max-w-sm text-sm leading-relaxed text-slate-400">
              Jagadeesh Global Industries provides technology services and develops its own digital product ideas.
              Build. Automate. Scale.
            </p>
          </div>

          <div>
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Explore</h2>
            <ul className="space-y-3 text-sm text-slate-400">
              <li><a className="hover:text-amber-200" href="#about">About JGIX</a></li>
              <li><a className="hover:text-amber-200" href="#products">Products &amp; Ventures</a></li>
              <li><a className="hover:text-amber-200" href="#process">How We Work</a></li>
              <li><a className="hover:text-amber-200" href="#work">Portfolio</a></li>
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Services</h2>
            <ul className="space-y-3 text-sm text-slate-400">
              {serviceLinks.map((service) => (
                <li key={service}><a className="hover:text-amber-200" href="#services">{service}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Contact</h2>
            <a className="break-all text-sm text-slate-300 hover:text-amber-200" href={`mailto:${contactEmail}`}>
              {contactEmail}
            </a>
            <a className="mt-3 block break-all text-sm text-slate-400 hover:text-amber-200" href={siteUrl}>
              {siteUrl}
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-slate-800 pt-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} JGIX — Jagadeesh Global Industries.</p>
          <p>Build. Automate. Scale.</p>
        </div>
      </div>
    </footer>
  );
}
