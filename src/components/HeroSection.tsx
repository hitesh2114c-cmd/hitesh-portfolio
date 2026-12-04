import { useState } from 'react';
import { ArrowDownRight, FileText, MapPin } from 'lucide-react';
import { PROFILE, EDUCATION } from '../data/portfolioData';

const HERO_METRICS = [
  {
    label: 'University',
    value: 'REVA University',
    subtext: `SRN ${EDUCATION.srn} · Class of ${EDUCATION.expectedGraduation}`,
  },
  {
    label: 'Hackathon',
    value: 'SIH 2026',
    subtext: 'Sovereign On-Premise Agentic AI',
  },
  {
    label: 'Academic Rigor',
    value: '94% Score',
    subtext: 'NPTEL Coursework Excellence',
  },
  {
    label: 'Engineering Output',
    value: '4 Systems',
    subtext: 'Web · Android · Desktop · FastAPI',
  },
];

export default function HeroSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="hero"
      className="no-print border-b border-zinc-200/80 bg-[#FAFAFA] pt-12 pb-16 md:pt-16 md:pb-20 lg:pt-20 lg:pb-24"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        {/* Split-Screen Hero */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Left Column: Typographic Hierarchy & CTAs */}
          <div className="flex flex-col justify-between lg:col-span-7 py-2">
            <div>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-zinc-600">
                <span>B.Tech CSE (AI &amp; ML) Student</span>
                <span aria-hidden="true" className="text-zinc-300">·</span>
                <span>Full-Stack &amp; Backend Developer</span>
                <span aria-hidden="true" className="text-zinc-300">·</span>
                <span className="inline-flex items-center gap-1 text-zinc-700">
                  <MapPin className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
                  {PROFILE.location}
                </span>
              </div>

              <h1
                className="font-display mt-5 text-[clamp(2.5rem,5vw,4.25rem)] font-bold leading-[1.06] tracking-tight text-zinc-950"
                style={{ textWrap: 'balance' }}
              >
                {PROFILE.name}
              </h1>

              <p className="mt-4 text-lg font-medium text-zinc-800 md:text-xl">
                {PROFILE.role}
              </p>

              <p className="mt-5 max-w-[62ch] text-base leading-relaxed text-zinc-600">
                {PROFILE.tagline}
              </p>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-700 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                <span>View Projects</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#resume"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-zinc-300 bg-white px-6 py-3 text-sm font-semibold text-zinc-900 transition-colors duration-150 hover:border-zinc-950 hover:bg-zinc-50 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                <FileText className="h-4 w-4 text-zinc-600" aria-hidden="true" />
                <span>View Resume</span>
              </a>
            </div>
          </div>

          {/* Right Column: Matching-Height Studio Engineering Visual */}
          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100">
              {!imageError ? (
                <img
                  src={PROFILE.heroImage}
                  alt="Minimalist developer workstation of Hitesh M showing clean code environment on a bright oak desk"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover lg:h-full"
                />
              ) : (
                <div className="flex h-full min-h-[280px] flex-col justify-between bg-zinc-900 p-8 text-white">
                  <span className="font-mono text-xs text-zinc-400">
                    BENGALURU · REVA UNIVERSITY
                  </span>
                  <div>
                    <p className="font-display text-2xl font-bold tracking-tight">
                      Full-Stack &amp; Backend Engineering
                    </p>
                    <p className="mt-2 text-sm text-zinc-400">
                      FastAPI · PostgreSQL · React · TypeScript · Flutter
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Highlights Strip Below Hero Split */}
        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-zinc-200 bg-zinc-200 sm:grid-cols-2 lg:grid-cols-4">
          {HERO_METRICS.map((metric) => (
            <div key={metric.label} className="bg-white p-5">
              <p className="text-xs font-medium text-zinc-500">{metric.label}</p>
              <p className="font-display mt-1.5 text-xl font-bold tracking-tight text-zinc-950 tabular-nums">
                {metric.value}
              </p>
              <p className="mt-1 text-xs text-zinc-600 tabular-nums">{metric.subtext}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
