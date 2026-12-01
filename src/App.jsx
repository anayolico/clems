import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import bgMusic from "./assets/Flavour_-_Big_Moves_Only(128k).m4a";
import IntroCurtain from "./components/IntroCurtain";
import AmbientBackdrop from "./components/AmbientBackdrop";
import HeroSection from "./components/HeroSection";
import WelcomeSection from "./components/WelcomeSection";
import PropertyShowcase from "./components/PropertyShowcase";
import InvitationSection from "./components/InvitationSection";
import PhotographicMonograph from "./components/PhotographicMonograph";
import DestinationSection from "./components/DestinationSection";
import RsvpSection from "./components/RsvpSection";
import Footer from "./components/Footer";

const INITIAL_PAUSE_MS = 5000; // Stay 5 seconds on the first hero section before gliding
const SCROLL_SPEED_PX_PER_SEC = 42; // Smooth cinema glide speed

export default function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [isStreaming, setIsStreaming] = useState(true);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const audioRef = useRef(null);
  const userMutedRef = useRef(false);
  const isHoldingRef = useRef(false);
  const scratchHoldRef = useRef(false);
  const resumeTimerRef = useRef(null);
  const touchStartYRef = useRef(null);

  const handlePauseForScratch = useCallback(() => {
    scratchHoldRef.current = true;
  }, []);

  const handleResumeAfterScratch = useCallback(() => {
    scratchHoldRef.current = false;
  }, []);

  const tryPlayAudio = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || userMutedRef.current) return;
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise
        .then(() => {
          setIsMusicPlaying(true);
        })
        .catch(() => {
          // Browser blocked unmuted autoplay before user gesture
          setIsMusicPlaying(false);
        });
    }
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return undefined;

    audio.volume = 0.45;
    tryPlayAudio();

    const handlePlay = () => setIsMusicPlaying(true);
    const handlePause = () => setIsMusicPlaying(false);
    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);

    const unlockAudio = () => {
      if (audio.paused && !userMutedRef.current) {
        tryPlayAudio();
      }
    };

    window.addEventListener("pointerdown", unlockAudio);
    window.addEventListener("touchstart", unlockAudio, { passive: true });
    window.addEventListener("keydown", unlockAudio);

    return () => {
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
      window.removeEventListener("pointerdown", unlockAudio);
      window.removeEventListener("touchstart", unlockAudio);
      window.removeEventListener("keydown", unlockAudio);
    };
  }, [tryPlayAudio]);

  const handleEnterResidence = useCallback(() => {
    tryPlayAudio();
    setShowIntro(false);
    setIsStreaming(true);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [tryPlayAudio]);

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      userMutedRef.current = false;
      tryPlayAudio();
    } else {
      userMutedRef.current = true;
      audio.pause();
      setIsMusicPlaying(false);
    }
  };

  const toggleStreaming = () => {
    if (!isStreaming) {
      // If already near the very bottom, smoothly return to top to replay
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      if (window.scrollY >= maxScroll - 24) {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      isHoldingRef.current = false;
      setIsStreaming(true);
    } else {
      setIsStreaming(false);
    }
  };

  // Smart Guided Auto-Scroll ("Streaming") Engine
  useEffect(() => {
    if (showIntro || !isStreaming) return undefined;

    let rafId = null;
    let lastTime = null;
    let carry = 0;
    let started = false;

    const startTimer = setTimeout(() => {
      started = true;
      lastTime = performance.now();
    }, window.scrollY < 40 ? INITIAL_PAUSE_MS : 350);

    const step = (now) => {
      if (started && !isHoldingRef.current && !scratchHoldRef.current) {
        if (lastTime === null) lastTime = now;
        const dt = Math.min((now - lastTime) / 1000, 0.1);
        lastTime = now;

        const maxScroll =
          document.documentElement.scrollHeight - window.innerHeight;
        if (window.scrollY >= maxScroll - 2) {
          setIsStreaming(false);
          return;
        }

        carry += SCROLL_SPEED_PX_PER_SEC * dt;
        const px = Math.floor(carry);
        if (px >= 1) {
          window.scrollBy(0, px);
          carry -= px;
        }
      } else {
        lastTime = now;
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);

    // Hold-to-pause on touch/pointer; respect manual scroll
    const handlePointerDown = (e) => {
      if (e.target.closest?.("[data-tour-controls]")) return;
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
      isHoldingRef.current = true;
      touchStartYRef.current = e.clientY;
      // Pause streaming if scratching the gold foil card
      if (e.target.tagName === "CANVAS") {
        setIsStreaming(false);
      }
    };

    const handlePointerMove = (e) => {
      if (!isHoldingRef.current || touchStartYRef.current === null) return;
      if (Math.abs(e.clientY - touchStartYRef.current) > 14) {
        // User manually dragged/scrolled — respect their control
        setIsStreaming(false);
      }
    };

    const handlePointerUp = () => {
      if (!isHoldingRef.current) return;
      touchStartYRef.current = null;
      resumeTimerRef.current = setTimeout(() => {
        isHoldingRef.current = false;
      }, 1500);
    };

    const handleWheel = () => {
      setIsStreaming(false);
    };

    const handleKeyDown = (e) => {
      if (
        ["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Space", " "].includes(
          e.key
        )
      ) {
        setIsStreaming(false);
      }
    };

    window.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerUp);
    window.addEventListener("wheel", handleWheel, { passive: true });
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      clearTimeout(startTimer);
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [showIntro, isStreaming]);

  return (
    <>
      <audio
        ref={audioRef}
        src={bgMusic}
        loop
        autoPlay
        playsInline
        preload="auto"
      />
      <AnimatePresence mode="wait">
        {showIntro && (
          <IntroCurtain
            onEnter={handleEnterResidence}
            autoAdvanceMs={10000}
          />
        )}
      </AnimatePresence>

      {!showIntro && (
        <div className="relative w-full min-h-screen bg-surface-container-lowest overflow-x-hidden">
          <AmbientBackdrop />
          <main className="relative z-10 w-full min-h-screen">
            <div className="flex flex-col w-full">
              <HeroSection />
              <WelcomeSection />
              <PropertyShowcase />
              <InvitationSection
                isStreaming={isStreaming}
                onPauseStreamingForScratch={handlePauseForScratch}
                onResumeStreamingAfterScratch={handleResumeAfterScratch}
              />
              <PhotographicMonograph />
              <DestinationSection />
              <RsvpSection />
            </div>
          </main>
          <Footer />

          {/* Discreet Floating Streaming & Music Mini-Controls */}
          <motion.div
            data-tour-controls
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="fixed bottom-4 right-4 z-50 flex items-center gap-1.5 p-1.5 rounded-full bg-surface-container-lowest/90 backdrop-blur-md border border-primary/30 shadow-[0_8px_28px_rgba(0,0,0,0.55)]"
          >
            <button
              type="button"
              onClick={toggleStreaming}
              aria-label={isStreaming ? "Pause auto-tour" : "Resume auto-tour"}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container hover:bg-surface-container-high text-primary font-label-caps text-[9.5px] uppercase tracking-[0.16em] transition-colors cursor-pointer"
            >
              {isStreaming ? (
                <>
                  <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                  <svg
                    className="w-3 h-3"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <rect x="6" y="4" width="4" height="16" rx="1" />
                    <rect x="14" y="4" width="4" height="16" rx="1" />
                  </svg>
                  <span className="hidden sm:inline">Streaming</span>
                </>
              ) : (
                <>
                  <svg
                    className="w-3 h-3"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M8 5.14v14l11-7-11-7z" />
                  </svg>
                  <span>Auto-Tour</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={toggleMusic}
              aria-label={isMusicPlaying ? "Mute music" : "Play music"}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full font-label-caps text-[9.5px] uppercase tracking-[0.14em] transition-all cursor-pointer ${
                isMusicPlaying
                  ? "bg-surface-container text-primary hover:bg-surface-container-high"
                  : "bg-primary text-on-primary shadow-[0_0_16px_rgba(243,207,144,0.45)] animate-pulse"
              }`}
            >
              {isMusicPlaying ? (
                <svg
                  className="w-3.5 h-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M11 5L6 9H2v6h4l5 4V5z" />
                  <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                  <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                </svg>
              ) : (
                <>
                  <svg
                    className="w-3.5 h-3.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M9 18V5l12-2v13" />
                    <circle cx="6" cy="18" r="3" />
                    <circle cx="18" cy="16" r="3" />
                  </svg>
                  <span>Tap for Music</span>
                </>
              )}
            </button>
          </motion.div>
        </div>
      )}
    </>
  );
}
