import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, ArrowUpRight } from 'lucide-react';

const MENU_LINKS = [
  { label: 'Главная', href: '#hero' },
  { label: 'Обо мне', href: '#about' },
  { label: 'Проекты', href: '#work' },
  { label: 'Этапы', href: '#services' },
];

const SOCIAL_LINKS = [
  { label: 'Telegram', href: 'https://t.me/angarag' },
  { label: 'GitHub', href: 'https://github.com/pandora2092' },
];

export default function Footer() {
  useEffect(() => {
    if (window.location.hash === '#contact') {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'instant' });
    }
  }, []);

  const scrollTo = (e, href) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer
      id="contact"
      className="relative pt-32 pb-10 px-6 md:px-12 bg-cocoa border-t border-white/10 overflow-hidden"
    >
      {/* Massive Bottom Watermark Graphic */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 -bottom-6 sm:-bottom-10 flex justify-center overflow-hidden"
      >
        <span className="font-display font-bold text-[23vw] leading-[0.78] tracking-tighter text-cream opacity-[0.05] whitespace-nowrap">
          КОНТАКТ
        </span>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Top Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 pb-20 border-b border-white/10">
          {/* Left Side: Heading, Bio & Email CTA */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7"
          >
            <span className="inline-block text-xs sm:text-sm font-semibold uppercase tracking-widest text-peach mb-4">
              Начнём проект
            </span>
            <h2 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl tracking-tighter leading-[0.9] text-cream mb-6">
              ГОТОВ ОБСУДИТЬ ЗАДАЧУ<span className="text-peach">?</span>
            </h2>
            <p className="font-sans text-muted text-base sm:text-lg leading-relaxed max-w-lg mb-9">
              Разрабатываю сайты, веб- и мобильные приложения, а также
              Telegram-ботов и автоматизации под ключ. Напишите — оценю сроки и
              предложу оптимальную архитектуру.
            </p>

            <motion.a
              href="mailto:angara2092@yandex.ru"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-cream text-espresso font-semibold text-sm sm:text-base shadow-[0_10px_30px_rgba(255,255,255,0.12)] hover:bg-peach transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-peach focus-visible:ring-offset-2 focus-visible:ring-offset-cocoa"
            >
              <Mail className="w-4 h-4" />
              <span>angara2092@yandex.ru</span>
              <ArrowUpRight className="w-4 h-4" />
            </motion.a>
          </motion.div>

          {/* Right Side: Two-Column Grid of Links */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-5 grid grid-cols-2 gap-10"
          >
            {/* Menu Column */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-widest text-subtle mb-6">
                Меню
              </h3>
              <ul className="space-y-4">
                {MENU_LINKS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      onClick={(e) => scrollTo(e, item.href)}
                      className="text-sm sm:text-base font-medium text-sand hover:text-peach transition-colors duration-200"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Socials Column */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-widest text-subtle mb-6">
                Соцсети
              </h3>
              <ul className="space-y-4">
                {SOCIAL_LINKS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm sm:text-base font-medium text-sand hover:text-peach transition-colors duration-200 group"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>

        {/* Bottom Row */}
        <div className="pt-8 flex flex-col lg:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-muted">
          <p>&copy; 2026 Garaga Portfolio. Все права защищены.</p>
          <nav aria-label="Правовая информация" className="flex flex-col sm:flex-row items-center gap-3 sm:gap-6">
            <a
              href="?page=privacy"
              className="hover:text-peach transition-colors"
            >
              Политика конфиденциальности
            </a>
            <a
              href="?page=terms"
              className="hover:text-peach transition-colors"
            >
              Условия использования
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
