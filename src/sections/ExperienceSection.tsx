import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Briefcase,
  Building2,
  Calendar,
  ChevronDown,
  Info,
  Users,
} from 'lucide-react';
import { EXPERIENCE_DATA } from '../data/portfolio';
import { SectionHeader } from '../components/SectionHeader';

export function ExperienceSection() {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    pruebing: true,
    'executive-forum': false,
    complementarias: false,
  });

  const toggleItem = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="experiencia" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="02"
          eyebrow="Experiencia profesional"
          title="Línea temporal de trayectoria"
          description="Haz clic en cada experiencia para desplegar el detalle completo de responsabilidades, modelo de negocio y contexto."
        />

        <div className="relative mx-auto max-w-4xl">
          {/* Vertical walnut-to-stone timeline spine */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-4 w-[2px] bg-gradient-to-b from-wood-500 via-wood-300/70 to-paper-300 sm:left-6 dark:to-white/10"
          />

          <div className="space-y-6">
            {EXPERIENCE_DATA.map((item, idx) => {
              const isOpen = Boolean(expandedIds[item.id]);

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="relative pl-12 sm:pl-16"
                >
                  {/* Timeline node */}
                  <div
                    aria-hidden="true"
                    className={`absolute top-6 left-[7px] flex h-5 w-5 items-center justify-center rounded-full border-2 sm:left-[15px] ${
                      item.isCurrent
                        ? 'border-wood-300 bg-wood-500 shadow-wood-sm'
                        : 'border-wood-400 bg-paper-50 dark:bg-charcoal-900'
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        item.isCurrent ? 'bg-white animate-pulse' : 'bg-wood-500 dark:bg-wood-300'
                      }`}
                    />
                  </div>

                  {/* Card */}
                  <div
                    className={`overflow-hidden rounded-3xl border backdrop-blur-md transition-all duration-300 ${
                      isOpen
                        ? 'border-wood-400/60 bg-white shadow-studio dark:border-wood-300/40 dark:bg-charcoal-850/95'
                        : 'border-paper-300 bg-white/85 hover:border-wood-400/50 dark:border-white/10 dark:bg-charcoal-850/65 dark:hover:border-white/20'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-start justify-between gap-4 p-6 text-left focus:outline-none"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="mb-2 flex flex-wrap items-center gap-2">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                              item.isCurrent
                                ? 'bg-wood-100 text-wood-700 dark:bg-wood-500/20 dark:text-wood-200'
                                : 'bg-paper-200/80 text-zinc-700 dark:bg-white/10 dark:text-zinc-300'
                            }`}
                          >
                            <Calendar className="h-3 w-3" />
                            {item.period}
                          </span>

                          {item.statusLabel && (
                            <span
                              className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                                item.isCurrent
                                  ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                                  : 'bg-paper-100 text-zinc-600 dark:bg-charcoal-900/70 dark:text-zinc-400'
                              }`}
                            >
                              {item.statusLabel}
                            </span>
                          )}
                        </div>

                        <h3 className="font-display text-xl font-bold text-zinc-900 sm:text-2xl dark:text-white">
                          {item.company}
                        </h3>
                        <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-wood-600 dark:text-wood-300">
                          {item.isComplementary ? (
                            <Users className="h-4 w-4 shrink-0" />
                          ) : (
                            <Briefcase className="h-4 w-4 shrink-0" />
                          )}
                          <span>{item.role}</span>
                        </p>
                        {item.expectedEnd && (
                          <p className="mt-1 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                            {item.expectedEnd}
                          </p>
                        )}
                        <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                          {item.summary}
                        </p>
                      </div>

                      <span
                        className={`mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-paper-300 bg-paper-100 text-zinc-600 transition-transform duration-300 dark:border-white/10 dark:bg-charcoal-900/70 dark:text-zinc-300 ${
                          isOpen ? 'rotate-180 border-wood-400 text-wood-600 dark:text-wood-300' : ''
                        }`}
                      >
                        <ChevronDown className="h-4 w-4" />
                      </span>
                    </button>

                    {/* Expandable details */}
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28 }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-paper-200 px-6 pt-5 pb-6 dark:border-white/10">
                            {/* Business model block */}
                            {item.businessModel && (
                              <div className="mb-5 rounded-2xl border border-wood-300/60 bg-wood-100/50 p-4 dark:border-wood-400/25 dark:bg-wood-500/10">
                                <p className="mb-1.5 flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-wood-700 dark:text-wood-300">
                                  <Building2 className="h-3.5 w-3.5" />
                                  Modelo de negocio y contexto
                                </p>
                                <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                                  {item.businessModel}
                                </p>
                              </div>
                            )}

                            {/* Responsibilities */}
                            {item.responsibilities.length > 0 && (
                              <div className="mb-5">
                                <p className="mb-2.5 flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                                  <Info className="h-3.5 w-3.5" />
                                  Responsabilidades y funciones
                                </p>
                                <ul className="space-y-2">
                                  {item.responsibilities.map((resp, rIdx) => (
                                    <li
                                      key={rIdx}
                                      className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-200"
                                    >
                                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-wood-500 dark:bg-wood-300" />
                                      <span>{resp}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            {/* Sub-experiences */}
                            {item.subExperiences && (
                              <div className="mb-5 grid grid-cols-1 gap-3.5 md:grid-cols-3">
                                {item.subExperiences.map((sub) => (
                                  <div
                                    key={sub.id}
                                    className="rounded-2xl border border-paper-300 bg-paper-100/80 p-4 dark:border-white/10 dark:bg-charcoal-900/60"
                                  >
                                    <p className="font-mono text-[11px] text-wood-600 dark:text-wood-300">
                                      {sub.period}
                                    </p>
                                    <h4 className="mt-1 font-display text-sm font-bold text-zinc-900 dark:text-white">
                                      {sub.title}
                                    </h4>
                                    <ul className="mt-2.5 space-y-1.5">
                                      {sub.bullets.map((bullet, bIdx) => (
                                        <li
                                          key={bIdx}
                                          className="flex items-start gap-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-300"
                                        >
                                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-wood-500 dark:bg-wood-300" />
                                          <span>{bullet}</span>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                ))}
                              </div>
                            )}

                            {/* Tags */}
                            <div className="flex flex-wrap gap-2">
                              {item.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="rounded-lg border border-paper-300 bg-paper-100 px-2.5 py-1 font-mono text-[11px] text-zinc-700 dark:border-white/10 dark:bg-charcoal-900/70 dark:text-zinc-300"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
