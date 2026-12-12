import { motion } from 'framer-motion';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  index?: string;
  align?: 'left' | 'center';
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  index,
  align = 'left',
}: SectionHeaderProps) {
  const alignment = align === 'center' ? 'mx-auto text-center items-center' : 'text-left items-start';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45 }}
      className={`mb-12 flex max-w-2xl flex-col ${alignment}`}
    >
      <div className="mb-3 flex items-center gap-3">
        {index && (
          <span className="font-mono text-xs font-semibold tracking-wider text-wood-600 dark:text-wood-300">
            § {index}
          </span>
        )}
        <span className="inline-flex items-center gap-2 rounded-full border border-paper-300 bg-white/90 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-widest text-zinc-700 shadow-sm dark:border-white/10 dark:bg-charcoal-800/80 dark:text-zinc-300">
          <span className="h-1.5 w-1.5 rounded-full bg-wood-500 dark:bg-wood-300" />
          {eyebrow}
        </span>
      </div>

      <h2 className="font-display text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl dark:text-white">
        {title}
      </h2>

      {/* Subtle architectural wood-inlay rule */}
      <div className="mt-3.5 h-[3px] w-12 rounded-full oak-trim" aria-hidden="true" />

      {description && (
        <p className="mt-4 text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-300">
          {description}
        </p>
      )}
    </motion.div>
  );
}
