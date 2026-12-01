import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const FLOATING_PARTICLES = [
  { left: "12%", top: "22%", size: 4, duration: 9, delay: 0 },
  { left: "28%", top: "68%", size: 3, duration: 11, delay: 1.5 },
  { left: "44%", top: "18%", size: 5, duration: 13, delay: 0.8 },
  { left: "63%", top: "76%", size: 3, duration: 10, delay: 2.1 },
  { left: "78%", top: "28%", size: 4, duration: 12, delay: 0.4 },
  { left: "88%", top: "60%", size: 3, duration: 9.5, delay: 1.9 },
  { left: "18%", top: "82%", size: 4, duration: 14, delay: 2.7 },
  { left: "52%", top: "48%", size: 2.5, duration: 11.5, delay: 1.1 },
];

const BACKGROUND_SLIDES = [
  {
    src: "/images/estate-facade.jpg",
    alt: "The Clems Residence Front Facade",
    objectPosition: "center center",
    fromScale: 1.04,
    toScale: 1.13,
    fromX: "0%",
    toX: "-2%",
    fromY: "0%",
    toY: "-1.2%",
  },
  {
    src: "/images/couple-clems.png",
    alt: "Mr. & Mrs. Candid Clems",
    objectPosition: "center 22%",
    fromScale: 1.03,
    toScale: 1.1,
    fromX: "0%",
    toX: "1%",
    fromY: "0%",
    toY: "-1%",
  },
  {
    src: "/images/estate-lawn.jpg",
    alt: "The Clems Residence Emerald Grounds",
    objectPosition: "center center",
    fromScale: 1.04,
    toScale: 1.14,
    fromX: "1.5%",
    toX: "-1.5%",
    fromY: "-1%",
    toY: "1%",
  },
  {
    src: "/images/couple-clems.png",
    alt: "Mr. & Mrs. Candid Clems",
    objectPosition: "center 22%",
    fromScale: 1.04,
    toScale: 1.11,
    fromX: "0.8%",
    toX: "-0.8%",
    fromY: "0%",
    toY: "-0.8%",
  },
  {
    src: "/images/estate-salon.jpg",
    alt: "The Clems Residence Grand Salon",
    objectPosition: "center center",
    fromScale: 1.05,
    toScale: 1.14,
    fromX: "0%",
    toX: "1.8%",
    fromY: "1%",
    toY: "-1.2%",
  },
  {
    src: "/images/couple-clems.png",
    alt: "Mr. & Mrs. Candid Clems",
    objectPosition: "center 22%",
    fromScale: 1.02,
    toScale: 1.09,
    fromX: "-0.8%",
    toX: "0.8%",
    fromY: "0%",
    toY: "-1%",
  },
];

export default function IntroCurtain({ onEnter, autoAdvanceMs = 10000 }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const hasMountedRef = useRef(false);

  useEffect(() => {
    hasMountedRef.current = true;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % BACKGROUND_SLIDES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  // Automatically enter the main showcase if the guest doesn't tap within 10s
  useEffect(() => {
    if (!autoAdvanceMs) return undefined;
    const autoTimer = setTimeout(() => {
      onEnter?.();
    }, autoAdvanceMs);
    return () => clearTimeout(autoTimer);
  }, [autoAdvanceMs, onEnter]);

  const currentSlide = BACKGROUND_SLIDES[activeIndex];

  return (
    <motion.div
      key="intro-curtain"
      initial={{ opacity: 1 }}
      exit={{
        y: "-100%",
        opacity: 0.9,
        transition: { duration: 0.95, ease: [0.76, 0, 0.24, 1] },
      }}
      className="fixed inset-0 z-[120] overflow-hidden bg-surface-container-lowest flex flex-col justify-between"
    >
      {/* Continuous Moving & Crossfading Full-Screen Estate Backdrop */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <AnimatePresence>
          <motion.img
            key={`${currentSlide.src}-${activeIndex}`}
            src={currentSlide.src}
            alt={currentSlide.alt}
            style={{ objectPosition: currentSlide.objectPosition }}
            className="absolute inset-0 w-full h-full object-cover will-change-transform"
            initial={{
              opacity: hasMountedRef.current ? 0 : 1,
              scale: currentSlide.fromScale,
              x: currentSlide.fromX,
              y: currentSlide.fromY,
            }}
            animate={{
              opacity: 1,
              scale: currentSlide.toScale,
              x: currentSlide.toX,
              y: currentSlide.toY,
            }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1, ease: "easeInOut" },
              scale: { duration: 5, ease: "easeOut" },
              x: { duration: 5, ease: "easeOut" },
              y: { duration: 5, ease: "easeOut" },
            }}
          />
        </AnimatePresence>

        {/* Luxury Obsidian & Warm Gold Vignette Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-surface-container-lowest/80 via-surface/50 to-surface-container-lowest/90" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(243,207,144,0.12)_0%,transparent_62%)]" />
      </div>

      {/* Continuous Floating Gold Dust Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {FLOATING_PARTICLES.map((p, idx) => (
          <motion.span
            key={idx}
            className="absolute rounded-full bg-primary/60 shadow-[0_0_10px_rgba(243,207,144,0.7)]"
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
            }}
            animate={{
              y: [0, -28, 10, -18, 0],
              x: [0, 12, -10, 6, 0],
              opacity: [0.2, 0.75, 0.35, 0.85, 0.2],
              scale: [1, 1.35, 0.9, 1.2, 1],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

    

      {/* Centerpiece Editorial Copy & Small Luxury Enter Button */}
      <div className="relative z-10 max-w-4xl mx-auto px-margin-mobile text-center flex flex-col items-center my-auto py-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="relative mb-4 flex items-center justify-center"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="w-24 h-24 md:w-28 md:h-28 rounded-full border border-dashed border-primary/45 flex items-center justify-center p-1.5 shadow-[0_0_32px_rgba(243,207,144,0.2)]"
          >
            <div className="w-full h-full rounded-full border border-primary/25" />
          </motion.div>
          <div className="absolute inset-2.5 rounded-full bg-surface-container-lowest/85 backdrop-blur-md flex flex-col items-center justify-center border border-primary/30 px-1">
            <div className="flex items-center justify-center gap-1.5 mb-1">
              <span className="w-1 h-1 rotate-45 bg-primary/70" />
              <span className="font-label-caps text-[8px] md:text-[8.5px] text-primary/90 tracking-[0.24em] uppercase font-semibold leading-none">
                16 YRS
              </span>
              <span className="w-1 h-1 rotate-45 bg-primary/70" />
            </div>
            <span className="font-title-editorial text-[22px] md:text-[24px] text-primary tracking-widest font-semibold leading-none">
              C&amp;C
            </span>
            <span className="w-8 h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent my-1" />
            <span className="font-caption text-[8.5px] text-secondary tracking-[0.26em] uppercase leading-none">
              RESIDENCE
            </span>
          </div>
        </motion.div>

        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-label-caps text-[10.5px] md:text-[11.5px] uppercase tracking-[0.26em] text-primary font-semibold mb-1.5"
        >
          House Opening Ceremony &amp; 16th Wedding Anniversary
        </motion.span>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.28 }}
          className="font-title-editorial text-sm md:text-[15px] italic text-on-surface-variant tracking-wide mb-2.5"
        >
          The Private Residence &amp; 16-Year Love Story of Mr. &amp; Mrs. Candid Clems
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35 }}
          className="font-display-hero whitespace-nowrap text-[clamp(26px,7.6vw,36px)] sm:text-[44px] md:text-[52px] leading-[1.1] text-on-surface font-medium tracking-tight mb-3 drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)]"
        >
          The Clems Residence
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.48 }}
          className="font-title-editorial text-[16px] md:text-[20px] text-primary italic mb-2.5 max-w-2xl"
        >
          “A Masterpiece of Architectural Elegance &amp; Sixteen Years of Devotion.”
        </motion.p>

        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 1, delay: 0.55 }}
          className="w-24 h-[1px] bg-gradient-to-r from-transparent via-primary to-transparent my-2.5"
        />

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.62 }}
          className="font-body-sm md:font-body-md text-on-surface-variant max-w-xl font-light leading-relaxed mb-6 drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]"
        >
          Welcome to our newly completed home and the joyful celebration of our
          16th wedding anniversary.
        </motion.p>

        {/* Small Luxury Button to Enter Full Page */}
        <motion.button
          type="button"
          onClick={onEnter}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.75 }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          className="group relative inline-flex items-center justify-center whitespace-nowrap gap-2 sm:gap-2.5 px-4 sm:px-6 py-2.5 rounded-full bg-primary text-on-primary font-label-caps text-[9.5px] sm:text-[11px] uppercase font-semibold tracking-[0.14em] sm:tracking-[0.22em] shadow-[0_0_28px_rgba(243,207,144,0.4)] hover:shadow-[0_0_38px_rgba(243,207,144,0.65)] transition-shadow duration-300 cursor-pointer overflow-hidden max-w-full"
        >
          <motion.span
            aria-hidden="true"
            animate={{ x: ["-120%", "220%"] }}
            transition={{
              duration: 3.2,
              repeat: Infinity,
              repeatDelay: 1.8,
              ease: "easeInOut",
            }}
            className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-[-20deg] pointer-events-none"
          />
          <span className="relative z-10">Enter Residence &amp; Celebration</span>
          <motion.span
            animate={{ x: [0, 4, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="inline-flex items-center relative z-10"
            aria-hidden="true"
          >
            <svg
              className="w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14" />
              <path d="M13 6l6 6-6 6" />
            </svg>
          </motion.span>
        </motion.button>
      </div>

      {/* Whisper-thin Gold Auto-Advance Progress Line */}
      <div
        className="absolute bottom-0 inset-x-0 h-[2px] bg-primary/15 pointer-events-none z-20"
        aria-hidden="true"
      >
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: autoAdvanceMs / 1000, ease: "linear" }}
          className="h-full origin-left bg-gradient-to-r from-primary/60 via-primary to-primary-fixed"
        />
      </div>
    </motion.div>
  );
}
