import { motion } from 'framer-motion';
import {
  BarChart3,
  Layers,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { ABOUT_DATA, QualityItem } from '../data/portfolio';
import { SectionHeader } from '../components/SectionHeader';

const iconMap: Record<QualityItem['icon'], typeof BarChart3> = {
  BarChart3,
  Sparkles,
  RefreshCw,
  ShieldCheck,
  Layers,
  TrendingUp,
};

export function AboutSection() {
  return (
    <section id="sobre-mi" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="01"
          eyebrow="Sobre mí"
          title={ABOUT_DATA.heading}
          description="Una visión integrada que une el pensamiento estratégico del marketing con el rigor analítico del Data Science."
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Narrative column with wood spine inlay */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5"
          >
            <div className="relative flex h-full overflow-hidden rounded-3xl border border-paper-300 bg-white/95 p-7 shadow-studio backdrop-blur-md dark:border-white/10 dark:bg-charcoal-850/85">
              {/* Vertical wooden inlay accent */}
              <div
                aria-hidden="true"
                className="wood-grain mr-5 w-1.5 shrink-0 rounded-full opacity-90"
              />

              <div className="flex flex-col justify-between">
                <div className="space-y-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
                  {ABOUT_DATA.paragraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                {/* Personal interests from CV */}
                <div className="mt-7 border-t border-paper-200 pt-5 dark:border-white/10">
                  <p className="mb-3 font-mono text-[11px] font-medium uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                    Aficiones e intereses personales
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {ABOUT_DATA.interests.map((interest) => (
                      <span
                        key={interest}
                        className="rounded-lg border border-paper-300 bg-paper-100 px-3 py-1.5 text-xs font-medium text-zinc-700 dark:border-white/10 dark:bg-charcoal-800 dark:text-zinc-200"
                      >
                        {interest}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* 6 Quality Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {ABOUT_DATA.qualities.map((quality, index) => {
              const Icon = iconMap[quality.icon];
              return (
                <motion.article
                  key={quality.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="group relative overflow-hidden rounded-2xl border border-paper-300 bg-white/90 p-5 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-wood-400/70 hover:shadow-studio dark:border-white/10 dark:bg-charcoal-850/75 dark:hover:border-wood-300/45"
                >
                  {/* Subtle top oak accent line revealed on hover */}
                  <span
                    aria-hidden="true"
                    className="oak-trim absolute top-0 left-0 right-0 h-[2px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />

                  <div className="mb-3.5 flex items-center justify-between">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-paper-300 bg-paper-100 text-wood-600 transition-all group-hover:border-wood-500 group-hover:bg-zinc-900 group-hover:text-white dark:border-white/10 dark:bg-charcoal-800 dark:text-wood-300 dark:group-hover:bg-wood-500 dark:group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-[11px] font-medium text-zinc-400 dark:text-zinc-500">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-zinc-900 dark:text-white">
                    {quality.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                    {quality.description}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
