import { useEffect, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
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

export default function App() {
  const [showIntro, setShowIntro] = useState(true);
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return undefined;

    audio.volume = 0.45;

    const tryPlay = () => {
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          // Browser blocked unmuted autoplay before user interaction;
          // will start seamlessly on the first tap/click anywhere.
        });
      }
    };

    tryPlay();

    const unlockAudio = () => {
      if (audio.paused) {
        tryPlay();
      }
    };

    window.addEventListener("pointerdown", unlockAudio, { once: true });
    window.addEventListener("touchstart", unlockAudio, { once: true });
    window.addEventListener("keydown", unlockAudio, { once: true });

    return () => {
      window.removeEventListener("pointerdown", unlockAudio);
      window.removeEventListener("touchstart", unlockAudio);
      window.removeEventListener("keydown", unlockAudio);
    };
  }, []);

  const handleEnterResidence = () => {
    if (audioRef.current && audioRef.current.paused) {
      audioRef.current.play().catch(() => {});
    }
    setShowIntro(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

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
        {showIntro && <IntroCurtain onEnter={handleEnterResidence} />}
      </AnimatePresence>

      {!showIntro && (
        <div className="relative w-full min-h-screen bg-surface-container-lowest overflow-x-hidden">
          <AmbientBackdrop />
          <main className="relative z-10 w-full min-h-screen">
            <div className="flex flex-col w-full">
              <HeroSection />
              <WelcomeSection />
              <PropertyShowcase />
              <InvitationSection />
              <PhotographicMonograph />
              <DestinationSection />
              <RsvpSection />
            </div>
          </main>
          <Footer />
        </div>
      )}
    </>
  );
}
