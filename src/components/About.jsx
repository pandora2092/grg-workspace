import { motion } from 'framer-motion';

const SKILLS = [
  'React / Next.js',
  'TypeScript',
  'Node.js',
  'Python',
  'Telegram Bots',
  'Mini Apps',
  'React Native',
  'PostgreSQL',
  'Docker',
  'REST / GraphQL',
  'AI & LLM API',
  'Tailwind CSS',
];

export default function About() {
  return (
    <section id="about" className="relative pt-32 pb-8 md:pb-16 px-6 md:px-12 bg-cocoa">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="inline-block text-xs sm:text-sm font-semibold uppercase tracking-widest text-peach mb-4">
            Обо мне
          </span>

          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-tighter leading-[0.95] text-cream mb-8">
            КОД, КОТОРЫЙ РАБОТАЕТ НА БИЗНЕС
            <span className="text-peach">.</span>
          </h2>

          <div className="space-y-6 font-sans text-muted text-base sm:text-lg leading-relaxed mb-12">
            <p>
              Специализируюсь на полном цикле разработки: от высококонверсионных
              сайтов и сложных SaaS-платформ до мобильных приложений,
              Telegram Mini Apps и ботов для автоматизации продаж, платежей и
              поддержки.
            </p>
            <p>
              Объединяю отказоустойчивый бэкенд, отзывчивый фронтенд и
              интеграции с платёжными шлюзами, CRM и AI-моделями — чтобы продукт
              запускался быстро, выдерживал нагрузки и приносил измеримый
              результат.
            </p>
          </div>

          {/* Stats Row */}
          <div className="flex items-stretch gap-8 sm:gap-12 pt-8 border-t border-white/10">
            <div>
              <div className="font-display font-bold text-3xl sm:text-4xl tracking-tighter text-cream">
                10<span className="text-peach">+</span>
              </div>
              <div className="text-xs sm:text-sm uppercase tracking-widest text-muted mt-1">
                Проектов в продакшне
              </div>
            </div>

            <div className="w-px bg-white/10 self-stretch" aria-hidden="true" />

            <div>
              <div className="font-display font-bold text-3xl sm:text-4xl tracking-tighter text-cream">
                100<span className="text-peach">%</span>
              </div>
              <div className="text-xs sm:text-sm uppercase tracking-widest text-muted mt-1">
                Запуск под ключ
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: My Toolkit Glassmorphism Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-3xl bg-white/5 backdrop-blur-md border border-white/10 p-8 sm:p-10 overflow-hidden"
        >
          {/* Decorative corner glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 w-56 h-56 rounded-full bg-peach/10 blur-3xl"
          />

          <div className="relative z-10">
            <div className="flex items-center justify-between mb-8">
              <h3 className="font-display font-bold text-2xl sm:text-3xl tracking-tighter text-cream">
                Технологический стек
              </h3>
              <span className="text-xs uppercase tracking-widest text-muted">
                Web · Apps · Bots
              </span>
            </div>

            <div className="flex flex-wrap gap-3">
              {SKILLS.map((skill, index) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ delay: index * 0.08, duration: 0.5 }}
                  whileHover={{ y: -2 }}
                  className="px-4 py-2.5 rounded-full bg-surface/90 border border-white/10 text-sm font-medium text-sand cursor-default transition-all duration-300 hover:border-peach hover:text-peach hover:shadow-[0_0_15px] hover:shadow-peach/30"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
