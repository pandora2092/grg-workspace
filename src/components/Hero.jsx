import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import portraitImg from '../assets/hero-portrait-cocoa.webp';

export default function Hero() {
  const dragAreaRef = useRef(null);

  const scrollTo = (id) => {
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex items-center overflow-hidden bg-cocoa bg-hero-grid pt-28 pb-16"
    >
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 w-[600px] h-[600px] rounded-full bg-peach/5 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-32 w-[500px] h-[500px] rounded-full bg-peach/[0.03] blur-[120px]"
      />

      {/* Massive Background Watermark Typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 flex items-center justify-center overflow-hidden"
      >
        <span className="font-display font-bold text-[14vw] leading-none tracking-tighter text-cream opacity-[0.02] whitespace-nowrap">
          РАЗРАБОТКА
        </span>
      </div>

      {/* Main Two-Column Grid */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-12 items-center">
        {/* Left Column: Text Content */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-start"
        >
          {/* Subheading */}
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-surface border border-white/10 mb-8">
            <span className="w-2 h-2 rounded-full bg-peach shadow-[0_0_8px] shadow-peach/80" />
            <span className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-sand">
              FULL-STACK РАЗРАБОТЧИК
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="font-display font-bold text-3xl sm:text-5xl lg:text-[2.75rem] xl:text-[3.6rem] tracking-tighter leading-[0.95] mb-8">
            <span className="block text-cream">САЙТЫ, ПРИЛОЖЕНИЯ</span>
            <span className="block mt-2">
              <span className="text-outline-peach">
                И УМНЫЕ БОТЫ
              </span>
              <span className="text-peach">.</span>
            </span>
          </h1>

          {/* Body Paragraph */}
          <p className="font-sans text-muted text-base sm:text-lg leading-relaxed max-w-xl mb-10">
            Проектирую и разрабатываю быстрые сайты, веб- и мобильные
            приложения, а также Telegram- и AI-ботов под ключ. Надёжная
            архитектура, бесшовные интеграции и интерфейсы, которые решают
            бизнес-задачи.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4">
            <motion.button
              type="button"
              onClick={() => scrollTo('#work')}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="group inline-flex items-center gap-3 pl-7 pr-3 py-3 rounded-full bg-gradient-to-r from-peach to-coral text-espresso font-semibold text-sm sm:text-base shadow-[0_10px_30px] shadow-peach/20 transition-shadow hover:shadow-[0_14px_40px] hover:shadow-peach/30"
            >
              <span>Смотреть проекты</span>
              <span className="w-9 h-9 rounded-full bg-espresso/90 flex items-center justify-center transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight className="w-4 h-4 text-cream" />
              </span>
            </motion.button>

            <motion.button
              type="button"
              onClick={() => scrollTo('#contact')}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center gap-3 px-7 py-4 rounded-full bg-surface border border-white/10 hover:border-peach/60 text-cream font-semibold text-sm sm:text-base transition-colors duration-300"
            >
              <span className="w-2 h-2 rounded-full bg-peach shadow-[0_0_8px] shadow-peach/80" />
              <span>Обсудить задачу</span>
            </motion.button>
          </div>
        </motion.div>

        {/* Right Column: Interactive Draggable ID Card */}
        <div
          ref={dragAreaRef}
          className="relative flex items-center justify-center lg:justify-end min-h-[460px] sm:min-h-[520px]"
        >
          {/* Floating Loop Container */}
          <motion.div
            animate={{ y: [0, -15, 0], rotateZ: [-1, 1, -1] }}
            transition={{
              duration: 5.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="relative flex flex-col items-center"
          >
            {/* Draggable Badge with Lanyard */}
            <motion.div
              drag
              dragConstraints={dragAreaRef}
              dragElastic={0.2}
              dragTransition={{ bounceStiffness: 600, bounceDamping: 20 }}
              whileHover={{ scale: 1.02 }}
              whileDrag={{ scale: 1.04, cursor: 'grabbing' }}
              className="relative cursor-grab select-none touch-none"
            >
              {/* Short mobile strap; full-height lanyard on desktop */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 -translate-x-1/2 -top-14 h-[70px] lg:-top-[520px] lg:h-[534px] w-9 flex flex-col items-center"
              >
                {/* Fabric Strap */}
                <div className="w-7 flex-1 bg-gradient-to-b from-cocoa via-surface to-strap border-x border-white/10 flex flex-col items-center justify-end pb-4 overflow-hidden">
                  <span className="text-[9px] font-bold tracking-[0.35em] text-cream/25 uppercase -rotate-90 whitespace-nowrap mb-12">
                    GARAGA DEV
                  </span>
                </div>
                {/* Metallic Clasp */}
                <div className="w-9 h-6 rounded-t-md bg-gradient-to-b from-stone-500 to-espresso border border-white/20 shadow-md flex items-center justify-center">
                  <div className="w-4 h-1 rounded-full bg-peach/80" />
                </div>
              </div>

              {/* Physical ID Card */}
              <div className="relative w-[290px] sm:w-[325px] h-[410px] sm:h-[450px] rounded-[28px] bg-surface border border-white/10 p-3 shadow-[0_28px_70px] shadow-espresso/60">
                {/* Inner Border Frame */}
                <div className="relative w-full h-full rounded-[20px] overflow-hidden border border-white/10 bg-cocoa flex flex-col">
                  {/* Top Badge Slot & Status */}
                  <div className="relative z-20 flex items-center justify-between px-4 pt-4 pb-2">
                    <span className="text-[10px] font-semibold uppercase tracking-widest text-muted">
                      DEV // 001
                    </span>
                    <div className="w-12 h-2 rounded-full bg-surface border border-white/15" />
                    <span className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-widest text-peach">
                      <span className="w-1.5 h-1.5 rounded-full bg-peach" />
                      ONLINE
                    </span>
                  </div>

                  {/* Centered Portrait Image */}
                  <div className="relative min-h-0 flex-1 w-full overflow-hidden bg-cocoa">
                    <img
                      src={portraitImg}
                      alt="Garaga — Разработчик сайтов, приложений и ботов"
                      width={941}
                      height={1672}
                      fetchPriority="high"
                      draggable={false}
                      className="absolute inset-0 w-full h-full object-cover object-[center_24%] sm:object-[center_28%]"
                    />
                    <div className="pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-cocoa to-transparent" />
                    {/* Bottom Dark Gradient Overlay */}
                    <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-espresso via-espresso/85 to-transparent flex flex-col justify-end p-5">
                      <div className="flex items-end justify-between gap-2">
                        <div>
                          <h2 className="font-display font-bold text-3xl tracking-tighter text-cream leading-none">
                            Garaga<span className="text-peach">.</span>
                          </h2>
                          <p className="text-xs text-muted font-medium mt-1.5 tracking-wide">
                            Web, App &amp; Bot Developer
                          </p>
                        </div>
                        <div className="shrink-0 px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] uppercase tracking-widest text-sand">
                          Потяни
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
