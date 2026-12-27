import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_LINKS = [
  { label: 'ОБО МНЕ', href: '#about' },
  { label: 'РАБОТЫ', href: '#work' },
  { label: 'КОНТАКТЫ', href: '#contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setMobileOpen(false);
  };

  const scrollToSection = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 w-full h-24 z-50 bg-cocoa/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto h-full px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <button
          type="button"
          onClick={scrollToTop}
          className="font-display font-bold text-2xl tracking-tighter text-cream hover:opacity-90 transition-opacity focus:outline-none"
          aria-label="Наверх"
        >
          GARAGA<span className="text-peach">.</span>
        </button>

        {/* Center-Right Navigation + Action Button */}
        <div className="flex items-center gap-6 md:gap-10">
          <nav className="hidden sm:flex items-center gap-8" aria-label="Основная навигация">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className="text-sm font-semibold text-sand uppercase tracking-widest hover:text-peach transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Far Right Circular Action Button */}
          <motion.button
            type="button"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            onClick={(e) => {
              if (window.innerWidth < 640) {
                setMobileOpen((prev) => !prev);
              } else {
                scrollToSection(e, '#contact');
              }
            }}
            aria-label="Связаться или открыть меню"
            title="Открыт к новым проектам"
            className="relative w-11 h-11 rounded-full bg-surface border border-white/10 hover:border-peach/60 flex items-center justify-center transition-colors duration-300 group focus:outline-none"
          >
            <span className="absolute inset-0 rounded-full bg-peach/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-peach opacity-60" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-peach shadow-[0_0_10px] shadow-peach/80" />
            </span>
          </motion.button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="sm:hidden bg-cocoa/95 backdrop-blur-lg border-b border-white/10 px-6 py-6 flex flex-col gap-5"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className="text-sm font-semibold text-sand uppercase tracking-widest hover:text-peach transition-colors"
              >
                {link.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
