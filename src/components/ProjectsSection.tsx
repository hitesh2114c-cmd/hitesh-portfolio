import { useState, useEffect } from 'react';
import { ArrowUpRight, Code2, Layers, X } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';

const CATEGORIES: Array<'All' | ProjectItem['category']> = [
  'All',
  'Full-Stack',
  'Frontend',
  'Cross-Platform',
];

export default function ProjectsSection() {
  const [filter, setFilter] = useState<'All' | ProjectItem['category']>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filteredProjects =
    filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section
      id="projects"
      className="no-print border-b border-zinc-200/80 bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-wide text-blue-600">
              03. Selected Engineering Work
            </p>
            <h2
              className="font-display mt-2.5 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Featured Projects
            </h2>
            <p className="mt-3 text-base text-zinc-600">
              Production-oriented systems spanning real-time WebSocket platforms, full-stack service portals, and cross-platform applications.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by architecture type"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-zinc-200 bg-[#FAFAFA] p-1.5"
          >
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={filter === category}
                onClick={() => setFilter(category)}
                className={`min-h-[36px] rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                  filter === category
                    ? 'bg-zinc-950 text-white'
                    : 'text-zinc-600 hover:bg-zinc-200/60 hover:text-zinc-950'
                }`}
              >
                {category === 'All' ? 'All Projects' : category}
              </button>
            ))}
          </div>
        </div>

        {/* Responsive 2-Column Project Cards */}
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {filteredProjects.map((project, idx) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-[#FAFAFA] transition-transform duration-200 hover:-translate-y-0.5 hover:border-zinc-300"
            >
              {/* Project Preview Image */}
              <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-zinc-200 bg-zinc-100">
                {!failedImages[project.id] ? (
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                    }
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col justify-between bg-zinc-900 p-6 text-white">
                    <Layers className="h-6 w-6 text-blue-400" aria-hidden="true" />
                    <div>
                      <p className="font-mono text-xs text-zinc-400">{project.category}</p>
                      <p className="font-display mt-1 text-xl font-bold">{project.title}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="flex items-center gap-2 text-xs text-zinc-500 font-mono">
                    <span>0{idx + 1}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.category}</span>
                  </div>

                  <h3 className="font-display mt-2.5 text-xl font-bold tracking-tight text-zinc-950">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-6 border-t border-zinc-200 pt-5">
                  <p className="font-mono text-xs leading-relaxed text-zinc-700">
                    {project.techStack.join(' · ')}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-4 py-2 text-xs font-semibold text-zinc-900 transition-colors duration-150 hover:border-zinc-950 hover:bg-zinc-50 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                    >
                      <Code2 className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
                      <span>Architecture Details</span>
                    </button>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-zinc-950 px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-blue-600 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Project Architecture Detail Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/70 p-4 backdrop-blur-xs"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-zinc-200 bg-white p-6 shadow-xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs text-blue-600">{activeProject.category}</p>
                <h3
                  id="project-modal-title"
                  className="font-display mt-1 text-2xl font-bold tracking-tight text-zinc-950"
                >
                  {activeProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 aspect-[16/9] w-full overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100">
              {!failedImages[activeProject.id] ? (
                <img
                  src={activeProject.image}
                  alt={activeProject.imageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-zinc-900 text-white">
                  <span className="font-display text-lg font-semibold">
                    {activeProject.title}
                  </span>
                </div>
              )}
            </div>

            <div className="mt-6 space-y-5">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  Overview
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-700">
                  {activeProject.architectureDetail}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  Key Capabilities
                </h4>
                <ul className="mt-2 space-y-2">
                  {activeProject.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-zinc-700"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-zinc-200 pt-5 flex flex-wrap items-center justify-between gap-4">
                <p className="font-mono text-xs text-zinc-700">
                  {activeProject.techStack.join(' · ')}
                </p>
                <a
                  href={activeProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-blue-600 px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700 whitespace-nowrap shrink-0"
                >
                  <span>View on GitHub</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
