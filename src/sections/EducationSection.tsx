import { motion } from 'framer-motion';
import { BookOpen, CheckCircle2, Clock, GraduationCap } from 'lucide-react';
import { EDUCATION_DATA } from '../data/portfolio';
import { SectionHeader } from '../components/SectionHeader';

export function EducationSection() {
  return (
    <section id="formacion" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="03"
          eyebrow="Formación académica"
          title="Recorrido formativo"
          description="Evolución académica desde el marketing empresarial hasta la especialización actual en ciencia de datos."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {EDUCATION_DATA.map((edu, idx) => {
            const isInProgress = edu.status === 'in_progress';

            return (
              <motion.article
                key={edu.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className={`group relative overflow-hidden rounded-3xl border p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 ${
                  isInProgress
                    ? 'border-wood-400/70 bg-gradient-to-br from-wood-100/70 via-white to-paper-50 shadow-studio dark:border-wood-300/50 dark:from-wood-500/15 dark:via-charcoal-850 dark:to-charcoal-900'
                    : 'border-paper-300 bg-white/90 shadow-sm hover:border-wood-400/50 dark:border-white/10 dark:bg-charcoal-850/75 dark:hover:border-white/20'
                }`}
              >
                {/* Walnut inlay highlight on active degree */}
                {isInProgress && (
                  <div
                    aria-hidden="true"
                    className="wood-grain absolute top-0 left-0 right-0 h-1.5"
                  />
                )}

                {/* Status badge row */}
                <div className="mb-4 flex items-center justify-between gap-3 pt-1">
                  <div
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl ${
                      isInProgress
                        ? 'wood-grain text-white shadow-wood-sm'
                        : 'border border-paper-300 bg-paper-100 text-zinc-700 dark:border-white/10 dark:bg-charcoal-800 dark:text-wood-300'
                    }`}
                  >
                    {isInProgress ? (
                      <GraduationCap className="h-5 w-5" />
                    ) : (
                      <BookOpen className="h-5 w-5" />
                    )}
                  </div>

                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-semibold ${
                      isInProgress
                        ? 'border border-wood-400/40 bg-wood-100 text-wood-700 dark:border-wood-300/35 dark:bg-wood-500/20 dark:text-wood-200'
                        : 'border border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:border-emerald-400/25 dark:bg-emerald-400/10 dark:text-emerald-300'
                    }`}
                  >
                    {isInProgress ? (
                      <>
                        <Clock className="h-3.5 w-3.5 animate-pulse" />
                        <span>{edu.statusLabel}</span>
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span>{edu.statusLabel}</span>
                      </>
                    )}
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-zinc-900 dark:text-white">
                  {edu.degree}
                </h3>
                <p className="mt-1 text-sm font-semibold text-wood-600 dark:text-wood-300">
                  {edu.institution}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                  {edu.detail}
                </p>

                <div className="mt-5 border-t border-paper-200 pt-3.5 dark:border-white/10">
                  <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                    {edu.scheduleOrStage}
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
