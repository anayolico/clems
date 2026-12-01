import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

function getTargetDate() {
  const now = new Date();
  const year = now.getFullYear();
  let target = new Date(`${year}-01-02T12:00:00+01:00`);
  if (now.getTime() > target.getTime()) {
    target = new Date(`${year + 1}-01-02T12:00:00+01:00`);
  }
  return target.getTime();
}

function getRemainingTime(targetMs) {
  const diff = Math.max(0, targetMs - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

function CountdownTimer() {
  const [targetMs] = useState(() => getTargetDate());
  const [timeLeft, setTimeLeft] = useState(() => getRemainingTime(targetMs));

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(getRemainingTime(targetMs));
    }, 1000);
    return () => clearInterval(interval);
  }, [targetMs]);

  const units = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Mins", value: timeLeft.minutes },
    { label: "Secs", value: timeLeft.seconds },
  ];

  return (
    <div className="w-full pt-2 flex flex-col items-center gap-3.5">
      <span className="font-label-caps text-[10px] uppercase tracking-[0.26em] text-primary">
        Countdown to Celebration
      </span>
      <div className="grid grid-cols-4 gap-2 sm:gap-3.5 w-full max-w-md">
        {units.map((unit) => (
          <div
            key={unit.label}
            className="flex flex-col items-center justify-center py-3 sm:py-4 px-2 rounded-md bg-surface-container-lowest/85 border border-primary/15 shadow-sm"
          >
            <span className="font-headline-sm sm:font-headline-md text-[22px] sm:text-[28px] text-on-surface font-medium leading-none tabular-nums">
              {String(unit.value).padStart(2, "0")}
            </span>
            <span className="font-label-caps text-[8.5px] sm:text-[9.5px] uppercase tracking-[0.18em] text-outline mt-2">
              {unit.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function BrickIcon({ className = "w-3.5 h-3.5" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M3 7.5L12 3L21 7.5V16.5L12 21L3 16.5V7.5Z"
        fill="currentColor"
        fillOpacity="0.9"
        stroke="#fff3d6"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M3 7.5L12 12M12 12L21 7.5M12 12V21"
        stroke="#271900"
        strokeOpacity="0.45"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function HeartIcon({ className = "w-3.5 h-3.5" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 20.5s-7-4.6-9.2-8.8C1.2 8.6 3.1 5 6.8 5c2.1 0 3.7 1.1 5.2 2.8C13.5 6.1 15.1 5 17.2 5c3.7 0 5.6 3.6 4 6.7-2.2 4.2-9.2 8.8-9.2 8.8z" />
    </svg>
  );
}

const REVEALED_MOTIFS = [
  { type: "heart", left: "8%", top: "24%", size: "w-3 h-3", dx: 6, dy: -8, duration: 4.5, delay: 0 },
  { type: "brick", left: "16%", top: "72%", size: "w-3 h-3", dx: -5, dy: -7, duration: 5.2, delay: 0.6 },
  { type: "heart", left: "26%", top: "18%", size: "w-2.5 h-2.5", dx: 5, dy: 6, duration: 4.8, delay: 1.1 },
  { type: "brick", left: "86%", top: "22%", size: "w-3 h-3", dx: -6, dy: -6, duration: 5.0, delay: 0.3 },
  { type: "heart", left: "90%", top: "68%", size: "w-3 h-3", dx: -5, dy: -8, duration: 4.4, delay: 0.9 },
  { type: "brick", left: "76%", top: "78%", size: "w-2.5 h-2.5", dx: 6, dy: -6, duration: 5.5, delay: 1.4 },
  { type: "heart", left: "74%", top: "16%", size: "w-2.5 h-2.5", dx: -4, dy: 6, duration: 4.6, delay: 0.5 },
  { type: "brick", left: "6%", top: "62%", size: "w-2.5 h-2.5", dx: 5, dy: -5, duration: 5.1, delay: 1.7 },
];

function ScratchDateCard({
  cardRef,
  isStreaming,
  onPauseStreamingForScratch,
  onResumeStreamingAfterScratch,
}) {
  const wrapperRef = useRef(null);
  const canvasRef = useRef(null);
  const [isRevealed, setIsRevealed] = useState(false);
  const [sparks, setSparks] = useState([]);
  const isDrawingRef = useRef(false);
  const lastSparkTimeRef = useRef(0);
  const sparkIdRef = useRef(0);
  const isRevealedRef = useRef(false);
  const userInteractedRef = useRef(false);
  const hasTriggeredAutoRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const dpr = window.devicePixelRatio || 1;
    const width = canvas.offsetWidth;
    const height = canvas.offsetHeight;

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    // Satin gold foil gradient (Stitch-inspired)
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, "#d8b46e");
    grad.addColorStop(0.32, "#f3cf90");
    grad.addColorStop(0.68, "#cfa75e");
    grad.addColorStop(1, "#a6803b");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Subtle brushed foil sheen
    ctx.strokeStyle = "rgba(255, 255, 255, 0.12)";
    ctx.lineWidth = 1;
    for (let i = -height; i < width + height; i += 14) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + height * 0.4, height);
      ctx.stroke();
    }

    // Centered single-line foil prompt
    ctx.fillStyle = "#271900";
    const fontSize = width < 300 ? 10 : 11.5;
    ctx.font = `700 ${fontSize}px 'Plus Jakarta Sans', sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("✦  SCRATCH TO REVEAL THE DATE  ✦", width / 2, height / 2);
  }, []);

  const spawnSparks = (x, y, count = 4) => {
    const types = ["brick", "heart", "dot"];
    const newSparks = Array.from({ length: count }, (_, idx) => {
      const angle = Math.random() * Math.PI * 2;
      const distance = 22 + Math.random() * 48;
      sparkIdRef.current += 1;
      return {
        id: sparkIdRef.current,
        x,
        y,
        dx: Math.cos(angle) * distance,
        dy: Math.sin(angle) * distance - 12,
        rotate: (Math.random() - 0.5) * 140,
        scale: 0.75 + Math.random() * 0.65,
        kind: types[(sparkIdRef.current + idx) % types.length],
      };
    });
    setSparks((prev) => [...prev.slice(-28), ...newSparks]);
  };

  const removeSpark = (id) => {
    setSparks((prev) => prev.filter((s) => s.id !== id));
  };

  const checkRevealProgress = () => {
    const canvas = canvasRef.current;
    if (!canvas || isRevealedRef.current) return;
    const ctx = canvas.getContext("2d");
    const { width, height } = canvas;
    const imageData = ctx.getImageData(0, 0, width, height).data;
    let cleared = 0;
    const total = imageData.length / 4;
    for (let i = 3; i < imageData.length; i += 64) {
      if (imageData[i] < 128) cleared++;
    }
    if (cleared / (total / 16) > 0.36) {
      isRevealedRef.current = true;
      setIsRevealed(true);
      spawnSparks(canvas.offsetWidth / 2, canvas.offsetHeight / 2, 12);
    }
  };

  const scratchAtLocal = (x, y, radius = 26) => {
    const canvas = canvasRef.current;
    if (!canvas || isRevealedRef.current) return;

    const ctx = canvas.getContext("2d");
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();

    const now = Date.now();
    if (now - lastSparkTimeRef.current > 45) {
      lastSparkTimeRef.current = now;
      spawnSparks(x, y, 3);
    }

    checkRevealProgress();
  };

  const scratchAt = (clientX, clientY) => {
    const canvas = canvasRef.current;
    if (!canvas || isRevealedRef.current) return;
    const rect = canvas.getBoundingClientRect();
    scratchAtLocal(clientX - rect.left, clientY - rect.top, 26);
  };

  const handlePointerDown = (e) => {
    userInteractedRef.current = true;
    isDrawingRef.current = true;
    scratchAt(e.clientX, e.clientY);
  };

  const handlePointerMove = (e) => {
    if (!isDrawingRef.current) return;
    scratchAt(e.clientX, e.clientY);
  };

  const handlePointerUp = () => {
    isDrawingRef.current = false;
  };

  // Auto-scratch magic when streaming reaches the card
  useEffect(() => {
    if (!isStreaming || isRevealedRef.current || hasTriggeredAutoRef.current) {
      return undefined;
    }

    let graceTimer = null;
    let resumeTimer = null;
    let animRaf = null;

    const runAutoScratch = () => {
      const canvas = canvasRef.current;
      if (!canvas || isRevealedRef.current || userInteractedRef.current) {
        onResumeStreamingAfterScratch?.();
        return;
      }

      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      const duration = 1150;
      const startTime = performance.now();

      const animateSweep = (now) => {
        if (userInteractedRef.current) {
          return;
        }
        const t = Math.min((now - startTime) / duration, 1);

        // Smooth 2.5-pass zigzag sweep across the gold foil
        const passes = 2.5;
        const phase = t * passes;
        const segment = Math.floor(phase);
        const segT = phase - segment;
        const xNorm = segment % 2 === 0 ? 0.14 + segT * 0.72 : 0.86 - segT * 0.72;
        const yNorm = 0.28 + t * 0.44 + Math.sin(t * Math.PI * 6) * 0.08;

        scratchAtLocal(xNorm * w, yNorm * h, 28);

        if (t < 1 && !isRevealedRef.current) {
          animRaf = requestAnimationFrame(animateSweep);
        } else {
          if (!isRevealedRef.current) {
            isRevealedRef.current = true;
            setIsRevealed(true);
            spawnSparks(w / 2, h / 2, 12);
          }
          // Hold 1.5s so guests clearly see "2nd January", then resume streaming
          resumeTimer = setTimeout(() => {
            onResumeStreamingAfterScratch?.();
          }, 1500);
        }
      };

      animRaf = requestAnimationFrame(animateSweep);
    };

    const checkPosition = () => {
      if (hasTriggeredAutoRef.current || isRevealedRef.current) return;
      const el = cardRef?.current || wrapperRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const centerY = rect.top + rect.height / 2;

      // Wait until the entire invitation card (including countdown) is framed on screen
      const isCardCentered =
        rect.height <= vh
          ? centerY <= vh * 0.52 && rect.bottom <= vh - 8 && rect.top >= 0
          : rect.bottom <= vh - 12 && rect.top <= 40;

      if (isCardCentered) {
        hasTriggeredAutoRef.current = true;
        onPauseStreamingForScratch?.();

        // 3.5-second grace window for guests to read & scratch manually
        graceTimer = setTimeout(() => {
          runAutoScratch();
        }, 3500);
      }
    };

    checkPosition();
    window.addEventListener("scroll", checkPosition, { passive: true });

    return () => {
      window.removeEventListener("scroll", checkPosition);
      if (graceTimer) clearTimeout(graceTimer);
      if (resumeTimer) clearTimeout(resumeTimer);
      if (animRaf) cancelAnimationFrame(animRaf);
      onResumeStreamingAfterScratch?.();
    };
  }, [
    isStreaming,
    onPauseStreamingForScratch,
    onResumeStreamingAfterScratch,
  ]);

  return (
    <div
      ref={wrapperRef}
      className="relative w-full max-w-[380px] mx-auto overflow-visible flex flex-col items-center"
    >
      <div className="relative w-full h-24 sm:h-28 rounded-lg overflow-hidden bg-surface-container-lowest border border-primary/40 shadow-[0_8px_30px_rgba(243,207,144,0.18)] flex flex-col items-center justify-center select-none">
        {/* Tiny floating gold blocks & hearts inside the revealed date card */}
        {isRevealed && (
          <div
            className="absolute inset-0 pointer-events-none overflow-hidden"
            aria-hidden="true"
          >
            {REVEALED_MOTIFS.map((m, idx) => (
              <motion.div
                key={idx}
                className="absolute text-primary/45 drop-shadow-[0_0_5px_rgba(243,207,144,0.5)]"
                style={{ left: m.left, top: m.top }}
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{
                  opacity: [0.22, 0.55, 0.22],
                  x: [0, m.dx, 0],
                  y: [0, m.dy, 0],
                  rotate: [0, m.type === "brick" ? 12 : -10, 0],
                  scale: [0.9, 1.1, 0.9],
                }}
                transition={{
                  duration: m.duration,
                  delay: m.delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                {m.type === "heart" ? (
                  <HeartIcon className={m.size} />
                ) : (
                  <BrickIcon className={m.size} />
                )}
              </motion.div>
            ))}
          </div>
        )}

        {/* Revealed Ceremony Date */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={
            isRevealed
              ? { opacity: 1, scale: 1 }
              : { opacity: 0, scale: 0.94 }
          }
          transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 flex flex-col items-center justify-center text-center px-4"
        >
          <span className="font-label-caps text-[10px] uppercase tracking-[0.26em] text-secondary mb-0.5">
            Save The Date
          </span>
          <span className="font-headline-md text-[26px] sm:text-[28px] text-primary font-semibold tracking-wide">
            2nd January
          </span>
        </motion.div>

        <motion.canvas
          ref={canvasRef}
          animate={{ opacity: isRevealed ? 0 : 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          style={{
            touchAction: "none",
            pointerEvents: isRevealed ? "none" : "auto",
          }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="absolute inset-0 w-full h-full cursor-crosshair z-20"
        />
      </div>

      {/* Gold building blocks, hearts & spark particles emitted while scratching */}
      <div className="pointer-events-none absolute inset-0 overflow-visible z-30">
        {sparks.map((spark) => (
          <motion.div
            key={spark.id}
            initial={{
              x: spark.x,
              y: spark.y,
              opacity: 1,
              scale: 0.4,
              rotate: 0,
            }}
            animate={{
              x: spark.x + spark.dx,
              y: spark.y + spark.dy,
              opacity: 0,
              scale: spark.scale,
              rotate: spark.rotate,
            }}
            transition={{ duration: 0.95, ease: "easeOut" }}
            onAnimationComplete={() => removeSpark(spark.id)}
            className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 text-primary drop-shadow-[0_0_6px_rgba(243,207,144,0.85)]"
          >
            {spark.kind === "brick" ? (
              <BrickIcon className="w-3.5 h-3.5 text-primary" />
            ) : spark.kind === "heart" ? (
              <HeartIcon className="w-3.5 h-3.5 text-primary" />
            ) : (
              <span className="block w-1.5 h-1.5 rounded-full bg-[#fff2cc]" />
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default function InvitationSection({
  isStreaming,
  onPauseStreamingForScratch,
  onResumeStreamingAfterScratch,
}) {
  const cardRef = useRef(null);

  return (
    <section className="w-full py-space-xl lg:py-24 px-margin-mobile lg:px-margin bg-surface/55 relative overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <motion.div
          ref={cardRef}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full bg-surface-container-low rounded-lg px-4 py-7 sm:p-10 md:p-14 shadow-2xl border border-primary/15 text-center flex flex-col items-center gap-6 relative overflow-hidden"
        >
          <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_top,rgba(243,207,144,0.11)_0%,transparent_60%)]" />

          <div className="relative z-10 flex flex-col items-center gap-2.5">
            <span className="font-label-caps text-[10px] sm:text-label-caps uppercase text-primary tracking-[0.26em]">
              Formal Invitation
            </span>
            <h2 className="font-headline-md text-[24px] leading-[32px] sm:text-headline-lg text-on-surface whitespace-nowrap">
              Come &amp; Celebrate With Us
            </h2>
            <p className="font-body-sm sm:font-body-md text-on-surface-variant font-light leading-relaxed max-w-md mt-1">
              <strong className="text-primary font-medium">
                Mr. &amp; Mrs. Candid Clems
              </strong>{" "}
              warmly invite you to celebrate their new home and 16 years of
              marriage.
            </p>
          </div>

          {/* Interactive Scratch-Off Date */}
          <div className="relative z-10 w-full py-1">
            <ScratchDateCard
              cardRef={cardRef}
              isStreaming={isStreaming}
              onPauseStreamingForScratch={onPauseStreamingForScratch}
              onResumeStreamingAfterScratch={onResumeStreamingAfterScratch}
            />
          </div>

          {/* Location centered */}
          <div className="relative z-10 w-full flex justify-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface-container border border-primary/20 text-secondary">
              <svg
                className="w-3.5 h-3.5 text-primary shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 21s-6-5.3-6-10a6 6 0 1 1 12 0c0 4.7-6 10-6 10z" />
                <circle cx="12" cy="11" r="2.2" />
              </svg>
              <span className="font-label-caps text-[9.5px] sm:text-[10.5px] uppercase tracking-[0.18em] whitespace-nowrap">
                Ikembra, Ikeduru, Imo State
              </span>
            </div>
          </div>

          {/* Live Countdown at the bottom */}
          <div className="relative z-10 w-full">
            <CountdownTimer />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
