import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { NAV_ITEMS, NavSectionId, PERSONAL_INFO } from '../data/portfolio';

interface NavbarProps {
  activeSection: NavSectionId;
  onSelectSection: (id: NavSectionId) => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

export function Navbar({ activeSection, onSelectSection, theme, onToggleTheme }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (id: NavSectionId) => {
    setMobileMenuOpen(false);
    onSelectSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-paper-300/80 bg-paper-50/85 backdrop-blur-xl transition-colors duration-300 dark:border-white/10 dark:bg-charcoal-900/85">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Wooden monogram stamp & identity */}
        <a
          href="#inicio"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('inicio');
          }}
          className="group flex items-center gap-3 focus:outline-none"
        >
          <div className="wood-grain flex h-9 w-9 items-center justify-center rounded-xl border border-wood-600/30 text-xs font-extrabold tracking-wider text-paper-50 shadow-wood-sm transition-transform group-hover:scale-105">
            {PERSONAL_INFO.initials}
          </div>
          <div className="hidden sm:block">
            <span className="block font-display text-sm font-bold tracking-tight text-zinc-900 dark:text-white">
              {PERSONAL_INFO.shortName}
            </span>
            <span className="block font-mono text-[10px] uppercase tracking-widest text-wood-600 dark:text-wood-300">
              Marketing &amp; Data
            </span>
          </div>
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Navegación principal" className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-zinc-950 font-semibold dark:text-white'
                    : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-indicator"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-x-2.5 -bottom-0.5 h-[2.5px] rounded-full bg-wood-500 dark:bg-wood-300"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            title={theme === 'dark' ? 'Modo claro (Blanco · Madera)' : 'Modo oscuro (Grafito · Madera)'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-paper-300 bg-white text-zinc-700 transition-colors hover:border-wood-400 hover:text-wood-600 dark:border-white/10 dark:bg-charcoal-800 dark:text-zinc-200 dark:hover:border-wood-300/50 dark:hover:text-wood-300"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href={PERSONAL_INFO.assets.cvPdf}
            download="CV_Javier_del_Pozo_Zapirain.pdf"
            className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-wood-600 focus:outline-none focus:ring-2 focus:ring-wood-400/60 dark:bg-wood-500 dark:hover:bg-wood-400 dark:hover:text-charcoal-950"
          >
            <Download className="h-4 w-4" />
            <span>Descargar CV</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-paper-300 bg-white text-zinc-700 lg:hidden dark:border-white/10 dark:bg-charcoal-800 dark:text-zinc-200"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-paper-300/80 bg-paper-50/95 backdrop-blur-xl lg:hidden dark:border-white/10 dark:bg-charcoal-900/95"
          >
            <nav aria-label="Menú móvil" className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-wood-400/15 text-wood-700 font-semibold dark:bg-wood-400/15 dark:text-wood-200'
                        : 'text-zinc-700 hover:bg-paper-200/70 dark:text-zinc-300 dark:hover:bg-white/5'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="h-2 w-2 rounded-full bg-wood-500 dark:bg-wood-300" />
                    )}
                  </a>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
