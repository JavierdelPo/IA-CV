import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  Download,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';
import { SectionHeader } from '../components/SectionHeader';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = PERSONAL_INFO.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    }
  };

  return (
    <section id="contacto" className="relative pt-20 pb-24 sm:pt-24 sm:pb-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="06"
          eyebrow="Contacto"
          title="Conectemos"
          description="Abierto a oportunidades profesionales, proyectos analíticos y colaboraciones en marketing, datos e inteligencia artificial."
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
          className="relative overflow-hidden rounded-3xl border border-paper-300 bg-white p-7 text-zinc-900 shadow-studio sm:p-10 lg:p-12 dark:border-white/10 dark:bg-charcoal-850 dark:text-white"
        >
          {/* Signature horizontal walnut wood-grain inlay */}
          <div
            aria-hidden="true"
            className="wood-grain absolute top-0 left-0 right-0 h-2"
          />

          {/* Subtle warm radial wash */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-wood-300/20 blur-3xl dark:bg-wood-500/15"
          />

          <div className="relative grid grid-cols-1 gap-10 pt-2 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-paper-300 bg-paper-100 px-3 py-1 text-xs font-medium text-wood-700 dark:border-white/15 dark:bg-charcoal-800 dark:text-wood-300">
                <MapPin className="h-3.5 w-3.5 text-wood-600 dark:text-wood-300" />
                <span>{PERSONAL_INFO.location}</span>
              </div>

              <p className="font-display text-2xl font-bold leading-snug text-zinc-900 sm:text-3xl dark:text-white">
                «{PERSONAL_INFO.contactTagline}»
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={PERSONAL_INFO.assets.cvPdf}
                  download="CV_Javier_del_Pozo_Zapirain.pdf"
                  className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-5 py-3 text-sm font-semibold text-white shadow-studio transition-all hover:-translate-y-0.5 hover:bg-wood-600 dark:bg-wood-500 dark:hover:bg-wood-400 dark:hover:text-charcoal-950"
                >
                  <Download className="h-4 w-4" />
                  <span>Descargar CV (PDF)</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-xl border border-paper-300 bg-paper-100 px-5 py-3 text-sm font-semibold text-zinc-800 transition-all hover:-translate-y-0.5 hover:border-wood-400 hover:bg-white dark:border-white/15 dark:bg-charcoal-800 dark:text-white dark:hover:border-wood-300/60"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                      <span className="text-emerald-700 dark:text-emerald-300">¡Correo copiado!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-wood-600 dark:text-wood-300" />
                      <span>Copiar correo</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Direct contact cards */}
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:col-span-6">
              <a
                href={PERSONAL_INFO.emailHref}
                className="group flex items-start gap-3.5 rounded-2xl border border-paper-300 bg-paper-100/80 p-4 transition-all hover:-translate-y-0.5 hover:border-wood-400 hover:bg-white hover:shadow-sm sm:col-span-2 dark:border-white/10 dark:bg-charcoal-900/70 dark:hover:border-wood-300/50 dark:hover:bg-charcoal-800"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-paper-300 bg-white text-wood-600 transition-colors group-hover:border-wood-500 group-hover:bg-zinc-900 group-hover:text-white dark:border-white/10 dark:bg-charcoal-800 dark:text-wood-300 dark:group-hover:bg-wood-500 dark:group-hover:text-white">
                  <Mail className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    Correo electrónico
                  </p>
                  <p className="mt-0.5 truncate text-sm font-semibold text-zinc-900 sm:text-base dark:text-white">
                    {PERSONAL_INFO.email}
                  </p>
                </div>
              </a>

              <a
                href={PERSONAL_INFO.phoneHref}
                className="group flex items-start gap-3.5 rounded-2xl border border-paper-300 bg-paper-100/80 p-4 transition-all hover:-translate-y-0.5 hover:border-wood-400 hover:bg-white hover:shadow-sm dark:border-white/10 dark:bg-charcoal-900/70 dark:hover:border-wood-300/50 dark:hover:bg-charcoal-800"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-paper-300 bg-white text-wood-600 transition-colors group-hover:border-wood-500 group-hover:bg-zinc-900 group-hover:text-white dark:border-white/10 dark:bg-charcoal-800 dark:text-wood-300 dark:group-hover:bg-wood-500 dark:group-hover:text-white">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    Teléfono
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-zinc-900 dark:text-white">
                    {PERSONAL_INFO.phone}
                  </p>
                </div>
              </a>

              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-3.5 rounded-2xl border border-paper-300 bg-paper-100/80 p-4 transition-all hover:-translate-y-0.5 hover:border-wood-400 hover:bg-white hover:shadow-sm dark:border-white/10 dark:bg-charcoal-900/70 dark:hover:border-wood-300/50 dark:hover:bg-charcoal-800"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-paper-300 bg-white text-wood-600 transition-colors group-hover:border-wood-500 group-hover:bg-zinc-900 group-hover:text-white dark:border-white/10 dark:bg-charcoal-800 dark:text-wood-300 dark:group-hover:bg-wood-500 dark:group-hover:text-white">
                  <Linkedin className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    LinkedIn
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-zinc-900 dark:text-white">
                    Perfil profesional
                  </p>
                </div>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
