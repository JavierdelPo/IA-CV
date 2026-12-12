import { useEffect, useState } from 'react';
import { NAV_ITEMS, NavSectionId, PERSONAL_INFO } from './data/portfolio';
import { Navbar } from './components/Navbar';
import { ScrollProgress } from './components/ScrollProgress';
import { BackToTop } from './components/BackToTop';
import { DataBackground } from './components/DataBackground';
import { HeroSection } from './sections/HeroSection';
import { AboutSection } from './sections/AboutSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { EducationSection } from './sections/EducationSection';
import { SkillsSection } from './sections/SkillsSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { ContactSection } from './sections/ContactSection';

const THEME_STORAGE_KEY = 'jpz-portfolio-theme-v2';

export function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'light' || saved === 'dark') {
        return saved;
      }
    } catch {
      // Ignore storage access errors
    }
    return 'light';
  });

  const [activeSection, setActiveSection] = useState<NavSectionId>('inicio');

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage write errors
    }
  }, [theme]);

  useEffect(() => {
    const sectionElements = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (sectionElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleEntries.length > 0) {
          setActiveSection(visibleEntries[0].target.id as NavSectionId);
        }
      },
      {
        rootMargin: '-28% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sectionElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="relative min-h-screen text-zinc-900 dark:text-zinc-100">
      <DataBackground />
      <ScrollProgress />
      <Navbar
        activeSection={activeSection}
        onSelectSection={setActiveSection}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main>
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <EducationSection />
        <SkillsSection />
        <ProjectsSection />
        <ContactSection />
      </main>

      <footer className="border-t border-paper-300 bg-paper-100/75 py-8 backdrop-blur-md dark:border-white/10 dark:bg-charcoal-950/75">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <div className="flex items-center gap-3">
            <span className="oak-trim inline-block h-3 w-3 rounded-sm" aria-hidden="true" />
            <p className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
              © {new Date().getFullYear()} {PERSONAL_INFO.fullName} · {PERSONAL_INFO.heroTitle}
            </p>
          </div>
          <p className="font-mono text-[11px] text-zinc-500 dark:text-zinc-500">
            {PERSONAL_INFO.location}
          </p>
        </div>
      </footer>

      <BackToTop />
    </div>
  );
}

export default App;
