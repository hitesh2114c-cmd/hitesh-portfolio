import { useState } from 'react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

export default function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section
      id="skills"
      className="no-print border-b border-zinc-200/80 bg-[#FAFAFA] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-wide text-blue-600">
              02. Engineering Stack
            </p>
            <h2
              className="font-display mt-2.5 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Technical Skills
            </h2>
            <p className="mt-3 text-base text-zinc-600">
              Core languages, cross-platform UI frameworks, backend services, relational databases, and deployment workflows.
            </p>
          </div>

          {/* Interactive Category Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter technical skills by category"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-zinc-200 bg-white p-1.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                selectedCategory === 'all'
                  ? 'bg-zinc-950 text-white'
                  : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950'
              }`}
            >
              All Categories
            </button>
            {SKILL_CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                  selectedCategory === category.id
                    ? 'bg-zinc-950 text-white'
                    : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        {/* Categorized Skill Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((category) => (
            <div
              key={category.id}
              className={`flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6 transition-colors duration-150 hover:border-zinc-300 ${
                selectedCategory !== 'all' ? 'md:col-span-2 lg:col-span-3' : ''
              }`}
            >
              <div>
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-lg font-bold tracking-tight text-zinc-950">
                    {category.label}
                  </h3>
                  <span className="font-mono text-xs text-zinc-500 tabular-nums">
                    {category.skills.length} tools
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-zinc-600">{category.description}</p>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-lg border border-zinc-200 bg-[#FAFAFA] px-3 py-1.5 font-mono text-xs font-medium text-zinc-900 transition-colors duration-150 hover:border-blue-600/50 hover:bg-blue-50/40 whitespace-nowrap"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
