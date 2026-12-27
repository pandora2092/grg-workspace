import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const STAGES = [
  {
    number: '01',
    title: 'БРИФИНГ И ТЗ',
    description:
      'Разбираем задачу бизнеса, подбираем оптимальный формат — сайт, веб-сервис, мобильное приложение или Telegram-бот — и фиксируем архитектуру, стек и сроки.',
  },
  {
    number: '02',
    title: 'АРХИТЕКТУРА',
    description:
      'Проектируем схему базы данных, API-интеграции, пользовательские сценарии и логику работы бота или приложения до написания первой строчки кода.',
  },
  {
    number: '03',
    title: 'ПРОТОТИП И UI',
    description:
      'Собираем интерактивный прототип и продуманный интерфейс с учётом эргономики браузера, мобильных экранов и Telegram Mini Apps.',
  },
  {
    number: '04',
    title: 'РАЗРАБОТКА',
    description:
      'Пишем быстрый фронтенд и надёжный бэкенд, подключаем платёжные шлюзы, CRM, вебхуки, парсеры и AI-модули под конкретные задачи проекта.',
  },
  {
    number: '05',
    title: 'ТЕСТИРОВАНИЕ',
    description:
      'Проверяем производительность, безопасность, корректность работы API, адаптивность на всех устройствах и все сценарии поведения пользователей и ботов.',
  },
  {
    number: '06',
    title: 'ЗАПУСК И ПОДДЕРЖКА',
    description:
      'Разворачиваем продукт на сервере (Docker, CI/CD), настраиваем домен, SSL и мониторинг, передаём исходный код и помогаем с дальнейшим масштабированием.',
  },
];

export default function Services() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleStage = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="services" className="relative py-32 px-6 md:px-12 bg-cocoa">
      <div className="max-w-4xl mx-auto">
        {/* Centered Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16 sm:mb-20"
        >
          <span className="inline-block text-xs sm:text-sm font-semibold uppercase tracking-widest text-peach mb-4">
            От идеи до продакшна
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-tighter leading-[0.95] text-cream">
            ЭТАПЫ СОЗДАНИЯ{' '}
            <span
              className="block sm:inline text-outline-peach"
            >
              ПРОДУКТА
            </span>
          </h2>
        </motion.div>

        {/* Accordion List */}
        <div className="divide-y divide-white/10 border-y border-white/10">
          {STAGES.map((stage, index) => {
            const isOpen = openIndex === index;

            return (
              <motion.div
                key={stage.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="py-6 sm:py-8"
              >
                <button
                  type="button"
                  onClick={() => toggleStage(index)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 text-left group focus:outline-none"
                >
                  <div className="flex items-baseline gap-5 sm:gap-8">
                    <span
                      className={`text-xs sm:text-sm font-semibold tracking-widest transition-colors duration-300 ${
                        isOpen ? 'text-peach' : 'text-subtle group-hover:text-peach'
                      }`}
                    >
                      {stage.number}
                    </span>
                    <span
                      className={`font-display font-bold text-2xl sm:text-3xl md:text-4xl tracking-tighter transition-colors duration-300 ${
                        isOpen ? 'text-peach' : 'text-cream group-hover:text-sand'
                      }`}
                    >
                      {stage.title}
                    </span>
                  </div>

                  <span
                    className={`w-10 h-10 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${
                      isOpen
                        ? 'border-peach bg-peach/10 text-peach'
                        : 'border-white/10 bg-surface text-sand group-hover:border-peach/50 group-hover:text-peach'
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="w-4 h-4" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="font-sans text-muted text-base sm:text-lg leading-relaxed pt-5 pl-9 sm:pl-14 pr-4">
                        {stage.description}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
