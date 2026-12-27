import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';

import autopostImage from '../assets/autopost.webp';
import postsImage from '../assets/autopost-posts.webp';
import queueImage from '../assets/autopost-queue.webp';
import notesImage from '../assets/image-to-notes.webp';
import stellaryImage from '../assets/stellary.webp';
import personalImage from '../assets/personal-assistant.svg';
import supportImage from '../assets/support-assistant.svg';
import liniyaImage from '../assets/liniya.webp';

const ALL_PROJECTS = [
  {
    id: 'autopost',
    category: 'ВЕБ-ПАНЕЛЬ // СОЦСЕТИ',
    title: 'АВТОПОСТИНГ',
    description:
      'В одной панели можно запланировать выход Reels, YouTube Shorts и VK Клипов для нескольких аккаунтов. Достаточно выбрать профиль, загрузить видео, добавить подпись и указать время публикации.',
    tags: ['React', 'NestJS', 'SQLite', 'Android VM'],
    image: autopostImage,
    screenshots: [
      { label: 'Публикации', src: postsImage },
      { label: 'Очередь', src: queueImage },
    ],
    url: 'https://github.com/pandora2092/autopost',
    linkLabel: 'Код на GitHub',
    year: '2026',
    benefit:
      'Система сама запускает виртуальные телефоны по очереди. В панели видно, какие ролики уже вышли и где произошла ошибка. Неудачную публикацию можно повторить.',
  },
  {
    id: 'image-to-notes',
    category: 'TELEGRAM-БОТ // MINI APP',
    title: 'IMAGE TO NOTES',
    description:
      'Бот собирает фотографии записей и скриншоты слайдов в один конспект. ИИ выделяет главные мысли, разбивает материал на разделы и добавляет вопросы для самопроверки.',
    tags: ['Распознавание текста', 'Редактор', 'PDF и Markdown'],
    image: notesImage,
    url: 'https://t.me/image_to_notes_bot',
    linkLabel: 'Открыть бота',
    year: '2026',
    benefit:
      'Прямо в Telegram можно поправить текст, выбрать оформление и увидеть, как будет выглядеть PDF. Для дальнейшей работы в текстовом редакторе конспект можно скачать в Markdown.',
  },
  {
    id: 'stellary',
    category: 'ПРОМОСАЙТ // КОСМЕТИКА',
    title: 'STELLARY',
    description:
      'Интерактивная витрина блеска для губ Lip Gloss Idealist. В палитре можно сравнить 12 оттенков, посмотреть, как меняется цвет блеска, и узнать, где купить выбранный оттенок.',
    tags: ['Палитра оттенков', 'Анимация', 'Гид по нанесению'],
    image: stellaryImage,
    url: 'https://stellary-smoky.vercel.app/',
    year: '2026',
    benefit:
      'Сайт запоминает выбор до конца страницы. Перед покупкой можно проверить номер и название оттенка или вернуться к палитре.',
  },
  {
    id: 'liniya',
    category: 'САЙТ КЛИНИКИ // СТОМАТОЛОГИЯ',
    title: 'ЛИНИЯ',
    description:
      'Демосайт московской стоматологии. Виртуальная прогулка ведёт от вывески на улице через ресепшен до кабинета. На сайте можно познакомиться с врачами, изучить цены и попробовать записаться на приём.',
    tags: ['Виртуальный тур', 'Каталог услуг', 'Онлайн-запись'],
    image: liniyaImage,
    url: 'https://dentistry-kappa.vercel.app/',
    year: '2026',
    benefit:
      'В карточке услуги сразу видно, как пройдёт приём, сколько времени он займёт и кто его проведёт. Отсюда же можно перейти к записи.',
  },
  {
    id: 'personal-assistant',
    category: 'TELEGRAM-БОТ // ПЛАНИРОВАНИЕ',
    title: 'ПЕРСОНАЛЬНЫЙ АССИСТЕНТ',
    description:
      'ИИ-ассистент объединяет Gmail, Google Календарь и Google Задачи в одном чате. Ему можно написать или отправить голосовое сообщение, чтобы проверить непрочитанные письма, узнать расписание или добавить задачу.',
    tags: ['n8n', 'OpenAI', 'Gmail', 'Google Calendar', 'Google Tasks'],
    image: personalImage,
    url: 'https://t.me/personal_manag_bot',
    linkLabel: 'Открыть бота',
    benefit:
      'Ассистент помнит контекст разговора. Можно спросить, какие встречи запланированы на завтра, а затем попросить добавить ещё одну в календарь.',
  },
  {
    id: 'support-assistant',
    category: 'TELEGRAM-БОТ // ПОДДЕРЖКА',
    title: 'SUPPORT-АССИСТЕНТ',
    description:
      'Бот отвечает на вопросы об услугах и тарифах агентства веб-разработки. Он принимает текстовые и голосовые сообщения, находит нужные фрагменты в документах агентства и на их основе формулирует ответ.',
    tags: ['RAG', 'Supabase', 'Google Drive', 'OpenAI'],
    image: supportImage,
    url: 'https://t.me/help_agent_rag_bot',
    linkLabel: 'Открыть бота',
    benefit:
      'Когда меняются тарифы, команде достаточно обновить документ на Google Диске. Система автоматически переносит изменения в базу знаний бота.',
  },
  {
    id: 1,
    hidden: true,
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
    hidden: true,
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
    hidden: true,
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
    hidden: true,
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

const PROJECTS = ALL_PROJECTS.filter((project) => !project.hidden);

function ProjectPreview({ project }) {
  const [selected, setSelected] = useState(0);
  const screenshot = project.screenshots?.[selected];

  if (!screenshot) {
    return <img src={project.image} alt={project.title} className="aspect-[9/5] w-full object-cover" />;
  }

  return (
    <div className="bg-espresso">
      <div className="flex flex-wrap gap-2 pl-4 pr-16 py-5">
        {project.screenshots.map(({ label }, index) => (
          <button
            key={label}
            type="button"
            aria-pressed={selected === index}
            onClick={() => setSelected(index)}
            className="rounded-full px-3 py-2 text-xs font-semibold bg-surface text-sand aria-pressed:bg-peach aria-pressed:text-espresso"
          >
            {label}
          </button>
        ))}
      </div>
      <a
        href={screenshot.src}
        target="_blank"
        rel="noopener noreferrer"
        className="block relative"
        aria-label={`Открыть скриншот «${screenshot.label}» в полном размере`}
      >
        <img src={screenshot.src} alt={screenshot.label} className="w-full aspect-[1.85] object-contain" />
        <ArrowUpRight className="absolute right-4 bottom-4 w-8 h-8 p-1.5 rounded-full bg-surface text-peach" />
      </a>
    </div>
  );
}

function ProjectLink({ project }) {
  if (!project.url) return null;

  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 py-3 text-sm sm:text-base font-semibold text-peach hover:text-cream transition-colors"
    >
      {project.linkLabel ?? 'На сайт'}
      <ArrowUpRight className="w-4 h-4" />
    </a>
  );
}

export default function RecentWorks() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [modalProject, setModalProject] = useState(null);
  const [showAllModal, setShowAllModal] = useState(false);

  const activeProject = PROJECTS[activeIdx];

  const touchStart = useRef(null);

  const moveProject = (step) => {
    setActiveIdx((current) => (current + step + PROJECTS.length) % PROJECTS.length);
  };

  const handleTouchEnd = (event) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;

    const touch = event.changedTouches[0];
    const dx = touch.clientX - start.clientX;
    const dy = touch.clientY - start.clientY;
    if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy) * 1.5) return;

    // Suppress the tap that some browsers dispatch after a swipe.
    if (event.cancelable) event.preventDefault();
    moveProject(dx < 0 ? 1 : -1);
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
              className="relative w-full aspect-[9/5] mb-[125px]"
              style={{ perspective: '1200px', touchAction: 'pan-y pinch-zoom' }}
              onTouchStart={({ touches }) => {
                touchStart.current = touches.length === 1 ? touches[0] : null;
              }}
              onTouchEnd={handleTouchEnd}
              onTouchCancel={() => { touchStart.current = null; }}
            >
              {PROJECTS.map((project, index) => {
                const diff =
                  (index - activeIdx + PROJECTS.length) % PROJECTS.length;
                const isFront = diff === 0;

                return (
                  <motion.button
                    type="button"
                    aria-label={isFront ? `${project.title}. Перейти к следующей работе` : `Показать проект ${project.title}`}
                    key={project.id}
                    onClick={() => isFront ? moveProject(1) : setActiveIdx(index)}
                    initial={false}
                    animate={{
                      y: (diff * 105) / (PROJECTS.length - 1),
                      scale: 1 - diff * 0.03,
                      rotateX: diff,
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
                    className={`absolute inset-x-0 top-0 h-[calc(100%+48px)] rounded-3xl overflow-hidden border border-white/10 bg-surface shadow-[0_25px_60px] shadow-espresso/60 cursor-pointer select-none group ${
                      isFront
                        ? 'ring-1 ring-peach/25'
                        : 'hover:border-white/25'
                    }`}
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      className="absolute inset-x-0 top-0 w-full h-[calc(100%-48px)] object-cover"
                      loading="lazy"
                    />
                  </motion.button>
                );
              })}
              <div className="absolute top-full inset-x-0 z-10 h-12 flex items-center justify-between gap-1 px-2 sm:px-4">
                <button
                  type="button"
                  aria-label="Предыдущий проект"
                  onClick={() => moveProject(-1)}
                  className="grid place-items-center shrink-0 size-11 rounded-full text-peach hover:bg-white/10 active:bg-white/15 transition-colors"
                >
                  <ArrowLeft className="size-5" />
                </button>
                <span aria-live="polite" aria-atomic="true" className="flex items-center min-w-0 gap-2 sm:gap-4">
                  <span className="shrink-0 text-[11px] sm:text-xs font-semibold tracking-wider text-peach">
                    0{activeIdx + 1} / 0{PROJECTS.length}
                  </span>
                  <span className="font-display font-bold text-xs sm:text-base text-center leading-tight tracking-tight text-cream">
                    {activeProject.title}
                  </span>
                </span>
                <button
                  type="button"
                  aria-label="Следующий проект"
                  onClick={() => moveProject(1)}
                  className="grid place-items-center shrink-0 size-11 rounded-full text-peach hover:bg-white/10 active:bg-white/15 transition-colors"
                >
                  <ArrowRight className="size-5" />
                </button>
              </div>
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

                <h3 className="font-display font-bold text-[clamp(1.6rem,8vw,3rem)] lg:text-[clamp(2rem,3.55vw,3rem)] tracking-tighter leading-none text-cream mb-6">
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
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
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
                  <ProjectLink project={activeProject} />
                </div>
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
              className="relative max-w-2xl w-full max-h-[90dvh] rounded-3xl bg-surface border border-white/10 project-scroll shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setModalProject(null)}
                aria-label="Закрыть окно"
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-cocoa/80 border border-white/10 flex items-center justify-center text-sand hover:text-peach hover:border-peach transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <ProjectPreview project={modalProject} />

              <div className="p-6 sm:p-8">
                <span className="text-xs font-semibold uppercase tracking-widest text-peach">
                  {modalProject.category}{modalProject.year && ` · ${modalProject.year}`}
                </span>
                <h4 className="font-display font-bold text-[clamp(1.25rem,6.3vw,1.875rem)] leading-tight tracking-tighter text-cream mt-2 mb-4">
                  {modalProject.title}
                </h4>
                <p className="text-muted leading-relaxed mb-6">
                  {modalProject.description}
                </p>
                <div className="p-4 rounded-2xl bg-cocoa border border-white/10 mb-6">
                  <span className="block text-xs uppercase tracking-widest text-muted mb-1">
                    {modalProject.benefit ? 'Преимущество' : 'Ключевой результат'}
                  </span>
                  <span className="text-sm font-semibold text-peach">
                    {modalProject.benefit ?? modalProject.metrics}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2 items-center">
                  {modalProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs uppercase tracking-wider text-sand"
                    >
                      {tag}
                    </span>
                  ))}
                  <ProjectLink project={modalProject} />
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
              className="relative max-w-4xl w-full max-h-[85vh] project-scroll rounded-3xl bg-surface border border-white/10 p-6 sm:p-10 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-8">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-widest text-peach">
                    Архив {Array.from(new Set(PROJECTS.map((project) => project.year).filter(Boolean))).sort().join(' — ')}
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
                    <div className="aspect-[9/5] w-full overflow-hidden">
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
