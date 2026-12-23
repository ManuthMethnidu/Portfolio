import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Github } from 'lucide-react';
import { useCursorStore } from '../store';
import {
  selectedProjects,
  workedProjects,
  type ProjectCategory,
  type ProjectItem,
} from '../data/projects';

type FilterValue = 'all' | ProjectCategory;

const filters: { label: string; value: FilterValue }[] = [
  { label: 'All', value: 'all' },
  { label: 'Apps', value: 'apps' },
  { label: 'EdTech', value: 'edtech' },
  { label: 'Web', value: 'web' },
];

function ProjectRow({ project, index }: { project: ProjectItem; index: number }) {
  const { setCursorState } = useCursorStore();

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.2), ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() =>
        setCursorState({ active: true, type: 'project', projectId: project.id })
      }
      onMouseLeave={() =>
        setCursorState({ active: false, type: 'default', projectId: null })
      }
      className="group border-t border-gray-300 py-8 md:py-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6"
    >
      {/* Mobile thumbnail (hover preview is desktop-only) */}
      <a
        href={project.link}
        target={project.isCurrentSite ? undefined : '_blank'}
        rel={project.isCurrentSite ? undefined : 'noreferrer'}
        className="w-full md:hidden overflow-hidden rounded-xl border border-gray-200 bg-[#1C1D20] aspect-[1200/630]"
        aria-label={`Open ${project.title}`}
      >
        <img
          src={project.image}
          alt={project.imageAlt}
          width={1200}
          height={630}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover"
        />
      </a>

      {/* Main project link */}
      <a
        href={project.link}
        target={project.isCurrentSite ? undefined : '_blank'}
        rel={project.isCurrentSite ? undefined : 'noreferrer'}
        className="flex-1 min-w-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#455CE9] rounded-lg"
      >
        <div className="flex flex-wrap items-center gap-3 mb-2">
          <h3 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#1C1D20] md:group-hover:translate-x-2 transition-transform duration-300 md:group-hover:text-gray-500">
            {project.title}
          </h3>
          {project.isCurrentSite && (
            <span className="px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wider rounded-full bg-[#1C1D20] text-white">
              This site
            </span>
          )}
        </div>
        <p className="text-sm md:text-base text-gray-600 max-w-2xl leading-relaxed mb-3">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {project.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 text-xs rounded-full bg-gray-100 text-gray-700 border border-gray-200"
            >
              {tag}
            </span>
          ))}
        </div>
      </a>

      {/* Meta & sibling links (no nested <a> tags) */}
      <div className="flex md:flex-col lg:flex-row items-center md:items-end lg:items-center gap-4 lg:gap-8 text-sm md:text-base text-gray-600 shrink-0 w-full md:w-auto justify-between md:justify-end">
        <div className="text-left md:text-right">
          <p className="font-medium text-[#1C1D20]">{project.role}</p>
          <p className="text-xs text-gray-500">{project.year}</p>
        </div>

        <div className="flex items-center gap-2">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              aria-label={`View ${project.title} source code on GitHub`}
              onMouseEnter={(e) => {
                e.stopPropagation();
                setCursorState({ active: false, type: 'default', projectId: null });
              }}
              onMouseLeave={() =>
                setCursorState({ active: true, type: 'project', projectId: project.id })
              }
              className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center text-[#1C1D20] hover:bg-[#1C1D20] hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#455CE9]"
            >
              <Github className="w-4 h-4" aria-hidden="true" />
            </a>
          )}
          <a
            href={project.link}
            target={project.isCurrentSite ? undefined : '_blank'}
            rel={project.isCurrentSite ? undefined : 'noreferrer'}
            aria-label={`Visit ${project.title}`}
            className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center text-[#1C1D20] hover:bg-[#455CE9] hover:border-[#455CE9] hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#455CE9]"
          >
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<FilterValue>('all');

  const visibleProjects =
    filter === 'all'
      ? selectedProjects
      : selectedProjects.filter((p) => p.category === filter);

  return (
    <section id="work" className="py-16 md:py-24 px-6 md:px-16">
      <div className="max-w-7xl mx-auto">
        {/* Selected Work Header + Filter Tabs */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div>
            <h2 className="text-gray-500 uppercase tracking-widest text-xs md:text-sm font-medium mb-2">
              Selected work
            </h2>
            <p className="text-sm text-gray-600">
              {selectedProjects.length} shipped apps, EdTech platforms, and web experiences.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap gap-1.5 p-1 rounded-full bg-gray-100 border border-gray-200 w-fit"
          >
            {filters.map((item) => {
              const isActive = filter === item.value;
              return (
                <button
                  key={item.value}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(item.value)}
                  className={`relative px-4 py-1.5 text-sm font-medium rounded-full transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#455CE9] ${
                    isActive ? 'text-white' : 'text-gray-600 hover:text-[#1C1D20]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="projectFilterPill"
                      transition={{ type: 'spring', duration: 0.35, bounce: 0 }}
                      className="absolute inset-0 rounded-full bg-[#1C1D20]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col">
          <AnimatePresence mode="popLayout" initial={false}>
            {visibleProjects.map((project, index) => (
              <ProjectRow key={project.id} project={project} index={index} />
            ))}
          </AnimatePresence>
          <div className="border-t border-gray-300" />
        </div>

        {/* Worked On / Collaborations Section */}
        <div className="mt-20 md:mt-24">
          <div className="mb-8">
            <h2 className="text-gray-500 uppercase tracking-widest text-xs md:text-sm font-medium mb-2">
              Worked on
            </h2>
            <p className="text-sm text-gray-600">
              Additional platforms and collaborative frontend engineering work.
            </p>
          </div>
          <div className="flex flex-col">
            {workedProjects.map((project, index) => (
              <ProjectRow key={project.id} project={project} index={index} />
            ))}
            <div className="border-t border-gray-300" />
          </div>
        </div>

        <div className="mt-20 mb-8 flex justify-center">
          <motion.a
            href="https://github.com/ManuthMethnidu"
            target="_blank"
            rel="noreferrer"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            className="px-8 py-4 rounded-full border border-gray-300 text-base md:text-lg font-medium text-[#1C1D20] hover:bg-[#1C1D20] hover:text-white hover:border-[#1C1D20] transition-colors inline-flex items-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#455CE9]"
          >
            <Github className="w-5 h-5" aria-hidden="true" />
            More on GitHub
          </motion.a>
        </div>
      </div>
    </section>
  );
}
