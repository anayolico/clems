import { motion } from "framer-motion";

const FLOATING_MOTIFS = [
  { type: "heart", left: "5%", top: "82%", size: 22, duration: 13, delay: 0, drift: 18, peakOpacity: 0.72 },
  { type: "sparkle", left: "10%", top: "28%", size: 15, duration: 10, delay: 0.4, drift: -10, peakOpacity: 0.78 },
  { type: "heart", left: "14%", top: "58%", size: 17, duration: 14, delay: 1.8, drift: 14, peakOpacity: 0.65 },
  { type: "sparkle", left: "18%", top: "88%", size: 13, duration: 11, delay: 2.5, drift: 12, peakOpacity: 0.72 },
  { type: "heart", left: "22%", top: "36%", size: 19, duration: 15, delay: 0.9, drift: -14, peakOpacity: 0.62 },
  { type: "sparkle", left: "26%", top: "68%", size: 14, duration: 12, delay: 3.2, drift: 10, peakOpacity: 0.7 },
  { type: "heart", left: "31%", top: "22%", size: 15, duration: 13.5, delay: 1.4, drift: 12, peakOpacity: 0.58 },
  { type: "sparkle", left: "35%", top: "86%", size: 12, duration: 10.5, delay: 0.7, drift: -10, peakOpacity: 0.68 },
  { type: "sparkle", left: "46%", top: "14%", size: 13, duration: 9.5, delay: 2.1, drift: 8, peakOpacity: 0.65 },
  { type: "heart", left: "58%", top: "16%", size: 16, duration: 12.5, delay: 1.1, drift: -10, peakOpacity: 0.6 },
  { type: "sparkle", left: "65%", top: "88%", size: 14, duration: 11, delay: 2.8, drift: 12, peakOpacity: 0.7 },
  { type: "heart", left: "70%", top: "24%", size: 18, duration: 14.5, delay: 0.3, drift: -14, peakOpacity: 0.64 },
  { type: "sparkle", left: "74%", top: "64%", size: 15, duration: 10.5, delay: 1.9, drift: -12, peakOpacity: 0.75 },
  { type: "heart", left: "78%", top: "84%", size: 22, duration: 15, delay: 0.6, drift: -18, peakOpacity: 0.72 },
  { type: "sparkle", left: "82%", top: "32%", size: 16, duration: 11.5, delay: 2.4, drift: 12, peakOpacity: 0.78 },
  { type: "heart", left: "86%", top: "56%", size: 19, duration: 13.5, delay: 1.5, drift: -14, peakOpacity: 0.68 },
  { type: "sparkle", left: "90%", top: "20%", size: 13, duration: 10, delay: 0.2, drift: -10, peakOpacity: 0.72 },
  { type: "heart", left: "93%", top: "76%", size: 20, duration: 16, delay: 2.9, drift: -16, peakOpacity: 0.7 },
  { type: "sparkle", left: "8%", top: "48%", size: 12, duration: 9.5, delay: 3.6, drift: 10, peakOpacity: 0.68 },
  { type: "heart", left: "28%", top: "92%", size: 16, duration: 14, delay: 4.1, drift: 14, peakOpacity: 0.62 },
  { type: "sparkle", left: "72%", top: "44%", size: 12, duration: 10.5, delay: 3.4, drift: -10, peakOpacity: 0.66 },
  { type: "heart", left: "95%", top: "42%", size: 15, duration: 13, delay: 2.2, drift: -12, peakOpacity: 0.62 },
];

export default function AmbientBackdrop() {
  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden z-[1]"
      aria-hidden="true"
    >
      {FLOATING_MOTIFS.map((m, idx) => (
        <motion.div
          key={idx}
          className="absolute text-primary drop-shadow-[0_0_8px_rgba(243,207,144,0.55)]"
          style={{ left: m.left, top: m.top }}
          animate={{
            y: [0, -75, -150],
            x: [0, m.drift, m.drift * 0.4],
            opacity: [0.12, m.peakOpacity, m.peakOpacity * 0.85, 0.12],
            scale: [0.9, 1.12, 0.95],
          }}
          transition={{
            duration: m.duration,
            delay: m.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {m.type === "heart" ? (
            <svg
              width={m.size}
              height={m.size}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 20.5s-7-4.6-9.2-8.8C1.2 8.6 3.1 5 6.8 5c2.1 0 3.7 1.1 5.2 2.8C13.5 6.1 15.1 5 17.2 5c3.7 0 5.6 3.6 4 6.7-2.2 4.2-9.2 8.8-9.2 8.8z" />
            </svg>
          ) : (
            <svg
              width={m.size}
              height={m.size}
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 2l2.1 7.9L22 12l-7.9 2.1L12 22l-2.1-7.9L2 12l7.9-2.1L12 2z" />
            </svg>
          )}
        </motion.div>
      ))}
    </div>
  );
}
