import { Printer } from 'lucide-react';
import {
  PROFILE,
  EDUCATION,
  SKILL_CATEGORIES,
  PROJECTS,
  CERTIFICATIONS,
  ACHIEVEMENTS,
} from '../data/portfolioData';

export default function ResumeSection() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <section
      id="resume"
      className="border-b border-zinc-200/80 bg-[#FAFAFA] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="no-print flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-wide text-blue-600">
              04. Curriculum Vitae
            </p>
            <h2
              className="font-display mt-2.5 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Resume Preview
            </h2>
            <p className="mt-3 text-base text-zinc-600">
              Structured overview of academic credentials, technical capabilities, engineered projects, and certifications.
            </p>
          </div>

          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-zinc-950 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-600 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            <span>Download / Print Resume</span>
          </button>
        </div>

        {/* Printable Document Sheet */}
        <div
          id="resume-sheet"
          className="mt-10 rounded-2xl border border-zinc-200 bg-white p-6 sm:p-10 lg:p-12"
        >
          {/* Resume Header */}
          <div className="flex flex-col gap-4 border-b border-zinc-200 pb-6 md:flex-row md:items-end md:justify-between">
            <div>
              <h3 className="font-display text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
                {PROFILE.name}
              </h3>
              <p className="mt-1 text-sm font-medium text-zinc-700">
                {PROFILE.role}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-zinc-600">
              <span>{PROFILE.location}</span>
              <span aria-hidden="true">·</span>
              <a
                href={`mailto:${PROFILE.email}`}
                className="underline decoration-zinc-300 underline-offset-4 hover:text-blue-600"
              >
                {PROFILE.email}
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-zinc-300 underline-offset-4 hover:text-blue-600"
              >
                github.com/hitesh2114c-cmd
              </a>
            </div>
          </div>

          {/* Resume Body */}
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Column: Education, Skills, Certifications */}
            <div className="space-y-8 lg:col-span-5">
              <div>
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  Education
                </h4>
                <div className="mt-3">
                  <p className="font-display text-base font-bold text-zinc-950">
                    {EDUCATION.degree}
                  </p>
                  <p className="mt-0.5 text-sm text-zinc-700">{EDUCATION.institution}</p>
                  <p className="mt-1 font-mono text-xs text-zinc-500 tabular-nums">
                    Expected {EDUCATION.expectedGraduation} · SRN: {EDUCATION.srn}
                  </p>
                </div>
              </div>

              <div className="border-t border-zinc-200 pt-6">
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  Technical Skills
                </h4>
                <dl className="mt-3 space-y-3 text-sm">
                  {SKILL_CATEGORIES.map((category) => (
                    <div key={category.id}>
                      <dt className="font-semibold text-zinc-900">{category.label}</dt>
                      <dd className="mt-0.5 text-zinc-600">
                        {category.skills.join(', ')}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="border-t border-zinc-200 pt-6">
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  Certifications
                </h4>
                <ul className="mt-3 space-y-2.5 text-sm">
                  {CERTIFICATIONS.map((cert) => (
                    <li key={cert.title}>
                      <p className="font-medium text-zinc-900">{cert.title}</p>
                      <p className="text-xs text-zinc-500">{cert.issuer}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Column: Projects & Achievements */}
            <div className="space-y-8 lg:col-span-7 lg:border-l lg:border-zinc-200 lg:pl-8">
              <div>
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  Selected Projects
                </h4>
                <div className="mt-3 divide-y divide-zinc-200">
                  {PROJECTS.map((project) => (
                    <div key={project.id} className="py-4 first:pt-0 last:pb-0">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h5 className="font-display text-base font-bold text-zinc-950">
                          {project.title}
                        </h5>
                        <span className="font-mono text-xs text-zinc-500">
                          {project.techStack.join(' · ')}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">
                        {project.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-zinc-200 pt-6">
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  Achievements
                </h4>
                <div className="mt-3 space-y-4">
                  {ACHIEVEMENTS.map((item) => (
                    <div key={item.title}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h5 className="font-display text-sm font-bold text-zinc-950">
                          {item.title}
                        </h5>
                        <span className="font-mono text-xs font-medium text-blue-600 tabular-nums">
                          {item.metric}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-zinc-600">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
