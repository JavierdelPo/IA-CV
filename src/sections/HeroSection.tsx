import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDownRight,
  ArrowRight,
  Download,
  Linkedin,
  MapPin,
  Terminal,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';
import { VideoPlayer } from '../components/VideoPlayer';

const VALUE_CHAIN = [
  { step: '01', label: 'Mercado & Consumo' },
  { step: '02', label: 'Datos & IA' },
  { step: '03', label: 'Decisión de Valor' },
];

export function HeroSection() {
  const [areaIndex, setAreaIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setAreaIndex((prev) => (prev + 1) % PERSONAL_INFO.rotatingAreas.length);
    }, 2600);
    return () => clearInterval(interval);
  }, []);

  const scrollToTrajectory = () => {
    const target = document.getElementById('sobre-mi');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="inicio"
      className="relative pt-28 pb-20 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Gallery portrait, identity, rotating focus & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7"
          >
            {/* Gallery passe-partout frame + Identity */}
            <div className="mb-7 flex flex-wrap items-center gap-5">
              <div className="relative rounded-2xl border border-paper-300 bg-white p-1.5 shadow-studio dark:border-white/15 dark:bg-charcoal-800">
                <div className="relative h-24 w-24 overflow-hidden rounded-xl border border-wood-400/40 bg-paper-100 sm:h-28 sm:w-28 dark:bg-charcoal-900">
                  <img
                    src={PERSONAL_INFO.assets.photo}
                    alt={`Fotografía profesional de ${PERSONAL_INFO.fullName}`}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <span
                  aria-hidden="true"
                  className="oak-trim absolute -bottom-1 left-4 right-4 h-1 rounded-full"
                />
              </div>

              <div className="min-w-0 flex-1">
                <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-paper-300 bg-white/95 px-3 py-1 text-xs font-medium text-zinc-700 shadow-sm dark:border-white/10 dark:bg-charcoal-800/80 dark:text-zinc-300">
                  <MapPin className="h-3.5 w-3.5 text-wood-500 dark:text-wood-300" />
                  <span>{PERSONAL_INFO.location}</span>
                </div>

                <h1 className="font-display text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl xl:text-5xl dark:text-white">
                  {PERSONAL_INFO.fullName}
                </h1>
                <p className="mt-1.5 font-display text-lg font-bold tracking-tight text-wood-600 sm:text-xl dark:text-wood-300">
                  {PERSONAL_INFO.heroTitle}
                </p>
              </div>
            </div>

            {/* Animated rotating focus areas */}
            <div className="mb-6 flex flex-wrap items-center gap-2.5 rounded-2xl border border-paper-300 bg-white/90 px-4 py-3 shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-charcoal-850/80">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                <Terminal className="h-3.5 w-3.5 text-wood-500 dark:text-wood-300" />
                Enfoque:
              </span>
              <div className="relative h-7 min-w-[210px] overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={PERSONAL_INFO.rotatingAreas[areaIndex]}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 flex items-center font-display text-base font-bold text-zinc-900 sm:text-lg dark:text-white"
                  >
                    {PERSONAL_INFO.rotatingAreas[areaIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            {/* Main value proposition with wood inlay border */}
            <blockquote className="mb-5 border-l-[3px] border-wood-500 pl-4 font-display text-xl font-bold leading-snug text-zinc-800 sm:text-2xl dark:border-wood-300 dark:text-zinc-100">
              «{PERSONAL_INFO.heroTagline}»
            </blockquote>

            <p className="mb-6 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-300">
              {PERSONAL_INFO.heroIntro}
            </p>

            {/* Minimalist architectural 3-node value chain */}
            <div className="mb-8 flex flex-wrap items-center gap-2 sm:gap-3">
              {VALUE_CHAIN.map((node, idx) => (
                <div key={node.step} className="flex items-center gap-2 sm:gap-3">
                  <div className="inline-flex items-center gap-2 rounded-xl border border-paper-300 bg-paper-100/90 px-3 py-1.5 text-xs font-medium text-zinc-700 dark:border-white/10 dark:bg-charcoal-850/90 dark:text-zinc-200">
                    <span className="font-mono text-[10px] font-semibold text-wood-600 dark:text-wood-300">
                      {node.step}
                    </span>
                    <span>{node.label}</span>
                  </div>
                  {idx < VALUE_CHAIN.length - 1 && (
                    <ArrowRight className="h-3.5 w-3.5 text-wood-400 dark:text-wood-300/70" />
                  )}
                </div>
              ))}
            </div>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={scrollToTrajectory}
                className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-5 py-3 text-sm font-semibold text-white shadow-studio transition-all hover:-translate-y-0.5 hover:bg-wood-600 focus:outline-none focus:ring-2 focus:ring-wood-400/60 dark:bg-wood-500 dark:hover:bg-wood-400 dark:hover:text-charcoal-950"
              >
                <span>Descubre mi trayectoria</span>
                <ArrowDownRight className="h-4 w-4" />
              </button>

              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-paper-300 bg-white px-5 py-3 text-sm font-semibold text-zinc-800 shadow-sm transition-all hover:-translate-y-0.5 hover:border-wood-400 hover:text-wood-700 dark:border-white/15 dark:bg-charcoal-800 dark:text-zinc-100 dark:hover:border-wood-300/60 dark:hover:text-wood-200"
              >
                <Linkedin className="h-4 w-4" />
                <span>Ver LinkedIn</span>
              </a>

              <a
                href={PERSONAL_INFO.assets.cvPdf}
                download="CV_Javier_del_Pozo_Zapirain.pdf"
                className="inline-flex items-center gap-2 rounded-xl border border-wood-400/45 bg-wood-100/70 px-5 py-3 text-sm font-semibold text-wood-700 transition-all hover:-translate-y-0.5 hover:bg-wood-200/70 dark:border-wood-400/30 dark:bg-wood-500/15 dark:text-wood-200 dark:hover:bg-wood-500/25"
              >
                <Download className="h-4 w-4" />
                <span>Descargar CV</span>
              </a>
            </div>
          </motion.div>

          {/* Right column: Integrated personal presentation video player (medium-sized) */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="mx-auto w-full max-w-[380px] lg:col-span-5 lg:ml-auto lg:mr-0 lg:max-w-[400px]"
          >
            <VideoPlayer />

            {/* Subtle verified profile strip */}
            <div className="mt-4 grid grid-cols-3 gap-2.5">
              <div className="rounded-xl border border-paper-300 bg-white/90 px-3 py-2.5 text-center shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-charcoal-850/80">
                <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Universidad
                </p>
                <p className="mt-0.5 text-xs font-semibold text-zinc-900 dark:text-white">
                  ESIC University
                </p>
              </div>
              <div className="rounded-xl border border-paper-300 bg-white/90 px-3 py-2.5 text-center shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-charcoal-850/80">
                <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Experiencia actual
                </p>
                <p className="mt-0.5 text-xs font-semibold text-zinc-900 dark:text-white">
                  Pruebing
                </p>
              </div>
              <div className="rounded-xl border border-paper-300 bg-white/90 px-3 py-2.5 text-center shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-charcoal-850/80">
                <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Inglés
                </p>
                <p className="mt-0.5 text-xs font-semibold text-zinc-900 dark:text-white">
                  Nivel B2
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
