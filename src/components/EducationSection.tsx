import { Award, GraduationCap, ShieldCheck } from 'lucide-react';
import { EDUCATION, CERTIFICATIONS, ACHIEVEMENTS } from '../data/portfolioData';

export default function EducationSection() {
  return (
    <section
      id="education"
      className="no-print border-b border-zinc-200/80 bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-wide text-blue-600">
            01. Academic Foundation &amp; Recognition
          </p>
          <h2
            className="font-display mt-2.5 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Education &amp; Achievements
          </h2>
        </div>

        {/* Primary Degree Block */}
        <div className="mt-10 rounded-2xl border border-zinc-200 bg-[#FAFAFA] p-6 sm:p-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-zinc-200 bg-white text-blue-600">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold tracking-tight text-zinc-950 sm:text-2xl">
                  {EDUCATION.degree}
                </h3>
                <p className="mt-1 text-base font-medium text-zinc-700">
                  {EDUCATION.institution}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-zinc-600 tabular-nums">
                  <span>Expected Graduation: {EDUCATION.expectedGraduation}</span>
                  <span aria-hidden="true" className="text-zinc-300">·</span>
                  <span>SRN: {EDUCATION.srn}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 border-t border-zinc-200 pt-5">
            <p className="text-xs font-medium text-zinc-500">Core Coursework Focus</p>
            <p className="mt-1.5 text-sm text-zinc-800">
              {EDUCATION.focusAreas.join(' · ')}
            </p>
          </div>
        </div>

        {/* Achievements & Certifications Split */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Achievements Column */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-2.5 pb-4 border-b border-zinc-200">
              <Award className="h-4 w-4 text-blue-600" aria-hidden="true" />
              <h3 className="font-display text-lg font-bold tracking-tight text-zinc-950">
                Key Achievements
              </h3>
            </div>

            <div className="divide-y divide-zinc-200">
              {ACHIEVEMENTS.map((item) => (
                <article key={item.title} className="py-5 first:pt-5 last:pb-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-display text-base font-bold text-zinc-950">
                      {item.title}
                    </h4>
                    <span className="font-mono text-xs font-medium text-blue-600 tabular-nums">
                      {item.metric}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-medium text-zinc-500">{item.event}</p>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">{item.detail}</p>
                </article>
              ))}
            </div>
          </div>

          {/* Certifications Column */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-2.5 pb-4 border-b border-zinc-200">
              <ShieldCheck className="h-4 w-4 text-blue-600" aria-hidden="true" />
              <h3 className="font-display text-lg font-bold tracking-tight text-zinc-950">
                Certifications
              </h3>
            </div>

            <div className="divide-y divide-zinc-200">
              {CERTIFICATIONS.map((cert) => (
                <article key={cert.title} className="py-5 first:pt-5 last:pb-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-display text-base font-bold text-zinc-950">
                      {cert.title}
                    </h4>
                    <span className="font-mono text-xs text-zinc-500">{cert.issuer}</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">{cert.focus}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
