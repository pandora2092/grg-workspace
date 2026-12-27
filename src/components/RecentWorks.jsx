import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';

const PROJECTS = [
  {
    id: 1,
    category: 'ВЕБ-ПЛАТФОРМА // SAAS',
    title: 'VORTEX CLOUD',
    description:
      'Высоконагруженный веб-сервис и аналитический дашборд реального времени с ролевой моделью доступа, интеграцией биллинга и мгновенной фильтрацией миллионов событий.',
    tags: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL'],
    image:
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800&auto=format&fit=crop',
    year: '2026',
    metrics: '+42% к скорости отчётов и удержанию клиентов',
  },
  {
    id: 2,
    category: 'TELEGRAM MINI APP // AI-БОТ',
    title: 'PULSEBOT AI',
    description:
      'Умный Telegram-бот и встроенное Mini App для автоматизации приёма заявок, онлайн-записи, приёма оплат и AI-консультаций 24/7 с двусторонней синхронизацией с CRM.',
    tags: ['Python', 'aiogram', 'Telegram Mini App', 'OpenAI API'],
    image:
      'https://images.unsplash.com/photo-1542204165-65bf26472b9b?q=80&w=800&auto=format&fit=crop',
    year: '2026',
    metrics: 'Автоматизировано 85% входящих обращений',
  },
  {
    id: 3,
    category: 'МОБИЛЬНОЕ ПРИЛОЖЕНИЕ // FINTECH',
    title: 'MONOLITH PAY',
    description:
      'Кроссплатформенное мобильное приложение для управления финансами и мгновенных переводов с биометрической авторизацией, push-уведомлениями и плавной нативной анимацией.',
    tags: ['React Native', 'TypeScript', 'REST API', 'Biometrics'],
    image:
      'https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=800&auto=format&fit=crop',
    year: '2025',
    metrics: '4.9 ★ средняя оценка в App Store и Google Play',
  },
  {
    id: 4,
    category: 'КОРПОРАТИВНЫЙ САЙТ // E-COMMERCE',
    title: 'APEX ARCHITECTURE',
    description:
      'Интерактивный сайт под ключ с онлайн-калькулятором стоимости, каталогом объектов, мгновенной загрузкой страниц и удобной панелью управления контентом.',
    tags: ['React.js', 'Tailwind CSS', 'Framer Motion', 'Headless CMS'],
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop',
    year: '2025',
    metrics: '3.1x рост конверсии в заявку с сайта',
  },
];

export default function RecentWorks() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [modalProject, setModalProject] = useState(null);
  const [showAllModal, setShowAllModal] = useState(false);

  const activeProject = PROJECTS[activeIdx];

  const handleCardClick = (index) => {
    const diff = (index - activeIdx + PROJECTS.length) % PROJECTS.length;
    if (diff === 0) {
      setActiveIdx((prev) => (prev + 1) % PROJECTS.length);
    } else {
      setActiveIdx(index);
    }
  };

  return (
    <section id="work" className="relative scroll-mt-24 pt-8 pb-32 px-6 md:px-12 bg-cocoa">
      <div className="max-w-7xl mx-auto">
        {/* Top Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16 pb-8 border-b border-white/10"
        >
          <div>
            <span className="inline-block text-xs sm:text-sm font-semibold uppercase tracking-widest text-peach mb-3">
              Сайты · Приложения · Боты
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-tighter leading-[0.9] text-cream">
              НЕДАВНИЕ РАБОТЫ<span className="text-peach">.</span>
            </h2>
          </div>

          <motion.button
            type="button"
            onClick={() => setShowAllModal(true)}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="self-start sm:self-auto inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-surface border border-white/10 hover:border-peach text-sm font-semibold text-cream hover:text-peach transition-colors duration-300"
          >
            <span>Все проекты</span>
            <ArrowUpRight className="w-4 h-4" />
          </motion.button>
        </motion.div>

        {/* Main 12-Col Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Side (7 Cols): 3D Stacked Card Interactive Deck */}
          <div className="lg:col-span-7 flex flex-col">
            <div
              className="relative w-full h-[340px] sm:h-[450px] md:h-[480px]"
              style={{ perspective: '1200px' }}
            >
              {PROJECTS.map((project, index) => {
                const diff =
                  (index - activeIdx + PROJECTS.length) % PROJECTS.length;
                const isFront = diff === 0;

                return (
                  <motion.div
                    key={project.id}
                    onClick={() => handleCardClick(index)}
                    initial={false}
                    animate={{
                      y: diff * 35,
                      scale: 1 - diff * 0.05,
                      rotateX: diff * 2,
                      opacity: Math.max(0.35, 1 - diff * 0.2),
                    }}
                    transition={{
                      duration: 0.65,
                      ease: [0.32, 0.72, 0, 1],
                    }}
                    style={{
                      zIndex: PROJECTS.length - diff,
                      transformOrigin: 'top center',
                    }}
                    className={`absolute inset-x-0 top-0 h-[calc(100%-105px)] rounded-3xl overflow-hidden border border-white/10 bg-surface shadow-[0_25px_60px] shadow-espresso/60 cursor-pointer select-none group ${
                      isFront
                        ? 'ring-1 ring-peach/25'
                        : 'hover:border-white/25'
                    }`}
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-cocoa/90 via-cocoa/20 to-transparent" />

                    {/* Subtle Card Badge */}
                    <div className="absolute top-5 left-5 right-5 flex items-center justify-between">
                      <span className="px-3 py-1 rounded-full bg-cocoa/75 backdrop-blur-md border border-white/10 text-[11px] font-semibold uppercase tracking-widest text-sand">
                        0{index + 1} / 0{PROJECTS.length}
                      </span>
                      {isFront && (
                        <span className="px-3 py-1 rounded-full bg-espresso/80 backdrop-blur-md border border-peach/30 text-[11px] font-semibold uppercase tracking-widest text-peach">
                          Нажми для смены
                        </span>
                      )}
                    </div>

                    <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between">
                      <span className="font-display font-bold text-xl sm:text-2xl tracking-tighter text-cream">
                        {project.title}
                      </span>
                      <span className="text-xs uppercase tracking-widest text-muted">
                        {project.year}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Navigation Dot Indicator */}
            <div className="flex items-center justify-center sm:justify-start gap-3 mt-4">
              {PROJECTS.map((project, index) => {
                const isActive = index === activeIdx;
                return (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => setActiveIdx(index)}
                    aria-label={`Выбрать проект ${project.title}`}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      isActive
                        ? 'w-9 bg-peach shadow-[0_0_12px] shadow-peach/60'
                        : 'w-2.5 bg-white/20 hover:bg-white/40'
                    }`}
                  />
                );
              })}
            </div>
          </div>

          {/* Right Side (5 Cols): Raw Text Description Panel */}
          <div className="lg:col-span-5 flex flex-col items-start pt-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
                className="w-full"
              >
                <span className="inline-block text-xs sm:text-sm font-semibold uppercase tracking-widest text-peach mb-4">
                  {activeProject.category}
                </span>

                <h3 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl tracking-tighter leading-[0.95] text-cream mb-6">
                  {activeProject.title}
                </h3>

                <p className="font-sans text-muted text-base sm:text-lg leading-relaxed mb-8">
                  {activeProject.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2.5 mb-10">
                  {activeProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-4 py-1.5 rounded-full bg-surface border border-white/10 text-xs font-medium uppercase tracking-wider text-sand"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Explore Project Button */}
                <motion.button
                  type="button"
                  onClick={() => setModalProject(activeProject)}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="group inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-gradient-to-r from-peach to-coral text-espresso font-semibold text-sm sm:text-base shadow-[0_8px_24px] shadow-peach/20"
                >
                  <span>Открыть кейс</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </motion.button>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Single Project Case Study Modal */}
      <AnimatePresence>
        {modalProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalProject(null)}
            className="fixed inset-0 z-50 bg-espresso/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full rounded-3xl bg-surface border border-white/10 overflow-hidden shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setModalProject(null)}
                aria-label="Закрыть окно"
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-cocoa/80 border border-white/10 flex items-center justify-center text-sand hover:text-peach hover:border-peach transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="h-64 sm:h-72 w-full overflow-hidden">
                <img
                  src={modalProject.image}
                  alt={modalProject.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-8">
                <span className="text-xs font-semibold uppercase tracking-widest text-peach">
                  {modalProject.category} · {modalProject.year}
                </span>
                <h4 className="font-display font-bold text-3xl tracking-tighter text-cream mt-2 mb-4">
                  {modalProject.title}
                </h4>
                <p className="text-muted leading-relaxed mb-6">
                  {modalProject.description}
                </p>
                <div className="p-4 rounded-2xl bg-cocoa border border-white/10 mb-6">
                  <span className="block text-xs uppercase tracking-widest text-muted mb-1">
                    Ключевой результат
                  </span>
                  <span className="text-sm font-semibold text-peach">
                    {modalProject.metrics}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {modalProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs uppercase tracking-wider text-sand"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* All Projects Drawer / Modal */}
      <AnimatePresence>
        {showAllModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowAllModal(false)}
            className="fixed inset-0 z-50 bg-espresso/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full max-h-[85vh] overflow-y-auto rounded-3xl bg-surface border border-white/10 p-6 sm:p-10 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-8">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-widest text-peach">
                    Архив 2025 — 2026
                  </span>
                  <h4 className="font-display font-bold text-3xl tracking-tighter text-cream mt-1">
                    ВСЕ ПРОЕКТЫ
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAllModal(false)}
                  aria-label="Закрыть список проектов"
                  className="w-10 h-10 rounded-full bg-cocoa border border-white/10 flex items-center justify-center text-sand hover:text-peach hover:border-peach transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {PROJECTS.map((project, index) => (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => {
                      setActiveIdx(index);
                      setShowAllModal(false);
                    }}
                    className="group text-left rounded-2xl bg-cocoa border border-white/10 hover:border-peach/60 overflow-hidden transition-all duration-300"
                  >
                    <div className="h-44 w-full overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-5">
                      <span className="text-[11px] font-semibold uppercase tracking-widest text-peach">
                        {project.category}
                      </span>
                      <h5 className="font-display font-bold text-xl tracking-tighter text-cream mt-1 group-hover:text-peach transition-colors">
                        {project.title}
                      </h5>
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
