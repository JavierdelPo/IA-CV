import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Bot,
  Briefcase,
  Cpu,
  Database,
  FileSpreadsheet,
  Globe,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  CREDENTIALS_STRIP,
  SKILL_CATEGORIES,
  SkillCategoryId,
} from '../data/portfolio';
import { SectionHeader } from '../components/SectionHeader';

const categoryIconMap: Record<SkillCategoryId, typeof Database> = {
  'data-analytics': Database,
  'marketing-business': Briefcase,
  'artificial-intelligence': Bot,
  'personal-skills': Users,
};

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<'all' | SkillCategoryId>('all');
  const [activeSkillName, setActiveSkillName] = useState<string>('Microsoft Power BI');

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  const selectedSkillObject = SKILL_CATEGORIES.flatMap((c) =>
    c.items.map((item) => ({ ...item, categoryTitle: c.title }))
  ).find((item) => item.name === activeSkillName);

  return (
    <section id="competencias" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="04"
          eyebrow="Competencias y herramientas"
          title="Panel interactivo de capacidades"
          description="Explora por categoría las herramientas técnicas, áreas de negocio, aplicaciones de inteligencia artificial y competencias personales acreditadas en mi trayectoria."
        />

        {/* Interactive Studio Dashboard Container */}
        <div className="relative overflow-hidden rounded-3xl border border-paper-300 bg-white/95 p-5 shadow-studio backdrop-blur-xl sm:p-7 dark:border-white/10 dark:bg-charcoal-850/90 dark:shadow-black/30">
          {/* Top wooden architectural trim */}
          <div aria-hidden="true" className="oak-trim absolute top-0 left-0 right-0 h-1 opacity-80" />

          {/* Top dashboard control bar */}
          <div className="mb-6 flex flex-col gap-4 border-b border-paper-200 pt-1 pb-5 dark:border-white/10">
            <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
              {/* Category filter tabs */}
              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Categorías de competencias">
                <button
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === 'all'}
                  onClick={() => setSelectedCategory('all')}
                  className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${
                    selectedCategory === 'all'
                      ? 'bg-zinc-900 text-white shadow-sm dark:bg-wood-500 dark:text-white'
                      : 'border border-paper-300 bg-paper-100 text-zinc-600 hover:border-wood-400 hover:text-zinc-900 dark:border-white/10 dark:bg-charcoal-900/70 dark:text-zinc-300 dark:hover:text-white'
                  }`}
                >
                  Todas las áreas
                </button>

                {SKILL_CATEGORIES.map((cat) => {
                  const Icon = categoryIconMap[cat.id];
                  const isSelected = selectedCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${
                        isSelected
                          ? 'bg-zinc-900 text-white shadow-sm dark:bg-wood-500 dark:text-white'
                          : 'border border-paper-300 bg-paper-100 text-zinc-600 hover:border-wood-400 hover:text-zinc-900 dark:border-white/10 dark:bg-charcoal-900/70 dark:text-zinc-300 dark:hover:text-white'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      <span>{cat.title}</span>
                    </button>
                  );
                })}
              </div>

              {/* Verified language & office credentials */}
              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex items-center gap-2 rounded-xl border border-wood-300/70 bg-wood-100/80 px-3 py-1.5 dark:border-wood-400/30 dark:bg-wood-500/15">
                  <Globe className="h-3.5 w-3.5 text-wood-600 dark:text-wood-300" />
                  <span className="text-xs font-semibold text-zinc-800 dark:text-zinc-100">
                    {CREDENTIALS_STRIP.language.name}:{' '}
                    <span className="font-mono text-wood-700 dark:text-wood-300">
                      {CREDENTIALS_STRIP.language.level}
                    </span>
                  </span>
                </div>

                {CREDENTIALS_STRIP.additionalTools.map((tool) => (
                  <div
                    key={tool}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-paper-300 bg-paper-100 px-3 py-1.5 text-xs font-medium text-zinc-700 dark:border-white/10 dark:bg-charcoal-900/70 dark:text-zinc-300"
                  >
                    <FileSpreadsheet className="h-3.5 w-3.5 text-zinc-500 dark:text-zinc-400" />
                    <span>{tool}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Live inspector banner */}
          {selectedSkillObject && (
            <div className="mb-6 flex flex-col justify-between gap-3 rounded-2xl border border-wood-300/60 bg-paper-100/90 px-4 py-3.5 sm:flex-row sm:items-center dark:border-wood-400/25 dark:bg-charcoal-900/75">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-wood-400/20 text-wood-700 dark:text-wood-300">
                  <Cpu className="h-4 w-4" />
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-display text-sm font-bold text-zinc-900 dark:text-white">
                      {selectedSkillObject.name}
                    </span>
                    <span className="rounded-md bg-wood-200/70 px-2 py-0.5 font-mono text-[10px] font-semibold text-wood-700 dark:bg-wood-500/20 dark:text-wood-200">
                      {selectedSkillObject.categoryTitle}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-300">
                    {selectedSkillObject.context}
                  </p>
                </div>
              </div>
              <span className="shrink-0 font-mono text-[11px] text-zinc-500 dark:text-zinc-500">
                Haz clic en cualquier competencia para inspeccionar
              </span>
            </div>
          )}

          {/* Category Cards Grid */}
          <div
            className={`grid grid-cols-1 gap-5 ${
              selectedCategory === 'all' ? 'md:grid-cols-2' : 'md:grid-cols-1'
            }`}
          >
            <AnimatePresence mode="popLayout">
              {visibleCategories.map((category, cIdx) => {
                const CategoryIcon = categoryIconMap[category.id];
                return (
                  <motion.div
                    layout
                    key={category.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.3, delay: cIdx * 0.04 }}
                    className="rounded-2xl border border-paper-300/90 bg-paper-100/70 p-5 dark:border-white/10 dark:bg-charcoal-900/60"
                  >
                    <div className="mb-4 flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-paper-300 bg-white text-wood-600 shadow-sm dark:border-white/10 dark:bg-charcoal-800 dark:text-wood-300">
                          <CategoryIcon className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="font-display text-lg font-bold text-zinc-900 dark:text-white">
                            {category.title}
                          </h3>
                          <p className="text-xs text-zinc-500 dark:text-zinc-400">
                            {category.subtitle}
                          </p>
                        </div>
                      </div>
                      <span className="hidden sm:inline-block rounded-md border border-paper-300 bg-white px-2 py-0.5 font-mono text-[10px] text-zinc-500 dark:border-white/10 dark:bg-charcoal-800 dark:text-zinc-400">
                        {category.accentLabel}
                      </span>
                    </div>

                    <div
                      className={
                        selectedCategory === 'all'
                          ? 'space-y-2.5'
                          : 'grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3'
                      }
                    >
                      {category.items.map((skill) => {
                        const isFocused = activeSkillName === skill.name;
                        return (
                          <button
                            key={skill.name}
                            type="button"
                            onClick={() => setActiveSkillName(skill.name)}
                            onMouseEnter={() => setActiveSkillName(skill.name)}
                            className={`group flex w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-all ${
                              isFocused
                                ? 'border-wood-500/70 bg-white shadow-sm dark:border-wood-300/60 dark:bg-charcoal-800'
                                : 'border-paper-300/80 bg-white/80 hover:border-wood-400/50 dark:border-white/5 dark:bg-charcoal-800/45 dark:hover:border-white/15'
                            }`}
                          >
                            <div className="flex items-center gap-2.5">
                              <Sparkles
                                className={`h-3.5 w-3.5 shrink-0 transition-colors ${
                                  isFocused
                                    ? 'text-wood-600 dark:text-wood-300'
                                    : 'text-zinc-400 group-hover:text-wood-500'
                                }`}
                              />
                              <span className="text-sm font-semibold text-zinc-800 dark:text-zinc-100">
                                {skill.name}
                              </span>
                            </div>

                            <span className="shrink-0 rounded-md bg-paper-100 px-2 py-0.5 font-mono text-[10px] font-medium text-zinc-600 dark:bg-charcoal-900 dark:text-zinc-300">
                              {skill.tag}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
