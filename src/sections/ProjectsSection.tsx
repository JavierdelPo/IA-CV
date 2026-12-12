import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  FolderGit2,
  Github,
  Layers,
  Send,
} from 'lucide-react';
import {
  PERSONAL_INFO,
  PROJECT_FILTERS,
  PROJECTS_DATA,
  ProjectCategory,
} from '../data/portfolio';
import { SectionHeader } from '../components/SectionHeader';

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('Todos');

  const filteredProjects =
    activeFilter === 'Todos'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((project) => project.category === activeFilter);

  const hasAnyProjects = PROJECTS_DATA.length > 0;

  return (
    <section id="proyectos" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="05"
          eyebrow="Proyectos y portfolio"
          title="Espacio de proyectos aplicados"
          description="Sección modular diseñada para incorporar de forma progresiva casos reales en Marketing, Data Science, Inteligencia Artificial y Business Intelligence."
        />

        {/* Interactive Category Filters */}
        <div
          className="mb-8 flex flex-wrap gap-2"
          role="group"
          aria-label="Filtrar proyectos por categoría"
        >
          {PROJECT_FILTERS.map((filter) => {
            const isSelected = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                aria-pressed={isSelected}
                className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all ${
                  isSelected
                    ? 'bg-zinc-900 text-white shadow-studio dark:bg-wood-500 dark:text-white'
                    : 'border border-paper-300 bg-white/90 text-zinc-600 hover:border-wood-400 hover:text-zinc-900 dark:border-white/10 dark:bg-charcoal-850/75 dark:text-zinc-300 dark:hover:text-white'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* If real projects are added to PROJECTS_DATA, render the interactive cards grid */}
        {hasAnyProjects ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.article
                  layout
                  key={project.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3 }}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-paper-300 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-wood-400/70 hover:shadow-studio dark:border-white/10 dark:bg-charcoal-850/80"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-charcoal-950">
                    <img
                      src={project.coverImage}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-charcoal-950/80 px-3 py-1 font-mono text-[11px] font-medium text-wood-200 backdrop-blur-md">
                      {project.category}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-xl font-bold text-zinc-900 dark:text-white">
                      {project.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                      {project.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-paper-300 bg-paper-100 px-2 py-0.5 font-mono text-[11px] text-zinc-700 dark:border-white/10 dark:bg-charcoal-900 dark:text-zinc-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 flex items-center gap-3 border-t border-paper-200 pt-4 dark:border-white/10">
                      {project.projectUrl && (
                        <a
                          href={project.projectUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-zinc-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-wood-600 dark:bg-wood-500 dark:hover:bg-wood-400"
                        >
                          <span>Consultar proyecto</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Repositorio en GitHub de ${project.title}`}
                          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-paper-300 px-3.5 py-2 text-xs font-semibold text-zinc-700 transition-colors hover:border-wood-400 hover:text-wood-700 dark:border-white/10 dark:text-zinc-200 dark:hover:text-wood-300"
                        >
                          <Github className="h-4 w-4" />
                          <span>GitHub</span>
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="relative overflow-hidden rounded-3xl border border-dashed border-paper-300 bg-white/85 p-8 shadow-sm backdrop-blur-md sm:p-10 dark:border-white/15 dark:bg-charcoal-850/55"
          >
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-wood-300/70 bg-wood-100/80 px-3 py-1 font-mono text-[11px] font-medium text-wood-700 dark:border-wood-400/30 dark:bg-wood-500/15 dark:text-wood-200">
                  <FolderGit2 className="h-3.5 w-3.5" />
                  <span>Categoría seleccionada: {activeFilter}</span>
                </div>

                <h3 className="font-display text-2xl font-bold text-zinc-900 dark:text-white">
                  Proyectos reales en preparación
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-300">
                  Para mantener la máxima fidelidad con mi trayectoria real, este espacio no incluye
                  casos ficticios. A medida que finalice y documente mis proyectos académicos y
                  profesionales en{' '}
                  <strong className="font-semibold text-zinc-900 dark:text-white">
                    {activeFilter === 'Todos'
                      ? 'Marketing, Data Science, Inteligencia Artificial y Business Intelligence'
                      : activeFilter}
                  </strong>
                  , estarán disponibles aquí con su portada, tecnologías, enlace de consulta y
                  repositorio en GitHub.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href="#contacto"
                    className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-wood-600 dark:bg-wood-500 dark:hover:bg-wood-400 dark:hover:text-charcoal-950"
                  >
                    <Send className="h-4 w-4" />
                    <span>Solicitar información de trabajos recientes</span>
                  </a>
                  <a
                    href={PERSONAL_INFO.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-paper-300 bg-white px-4 py-2.5 text-xs sm:text-sm font-semibold text-zinc-700 transition-colors hover:border-wood-400 hover:text-wood-700 dark:border-white/15 dark:bg-charcoal-900/70 dark:text-zinc-200 dark:hover:text-wood-300"
                  >
                    <span>Seguir novedades en LinkedIn</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>

              {/* Modular blueprint preview */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-paper-300 bg-paper-100/90 p-5 dark:border-white/10 dark:bg-charcoal-900/80">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                      <Layers className="h-3.5 w-3.5 text-wood-600 dark:text-wood-300" />
                      Estructura preparada
                    </span>
                    <span className="rounded-md bg-wood-100 px-2 py-0.5 font-mono text-[10px] font-medium text-wood-700 dark:bg-wood-500/20 dark:text-wood-200">
                      src/data/portfolio.ts
                    </span>
                  </div>
                  <ul className="space-y-2 text-xs text-zinc-600 dark:text-zinc-300">
                    <li className="flex items-center justify-between rounded-lg border border-paper-200 bg-white px-3 py-2 dark:border-white/5 dark:bg-charcoal-800/70">
                      <span>Imagen de portada y categoría</span>
                      <span className="font-mono text-[10px] text-wood-600 dark:text-wood-300">coverImage</span>
                    </li>
                    <li className="flex items-center justify-between rounded-lg border border-paper-200 bg-white px-3 py-2 dark:border-white/5 dark:bg-charcoal-800/70">
                      <span>Nombre y descripción ejecutiva</span>
                      <span className="font-mono text-[10px] text-wood-600 dark:text-wood-300">title · desc</span>
                    </li>
                    <li className="flex items-center justify-between rounded-lg border border-paper-200 bg-white px-3 py-2 dark:border-white/5 dark:bg-charcoal-800/70">
                      <span>Stack de tecnologías utilizadas</span>
                      <span className="font-mono text-[10px] text-wood-600 dark:text-wood-300">technologies[]</span>
                    </li>
                    <li className="flex items-center justify-between rounded-lg border border-paper-200 bg-white px-3 py-2 dark:border-white/5 dark:bg-charcoal-800/70">
                      <span>Consulta directa y enlace a GitHub</span>
                      <span className="font-mono text-[10px] text-wood-600 dark:text-wood-300">projectUrl · githubUrl</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
