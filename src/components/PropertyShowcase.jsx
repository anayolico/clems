import { motion } from "framer-motion";

const SALON_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAzrsL9aOte6-U4vrxZHh1hIPM37Pnu0cHt8TJozRNU2F7Cn6kWOwEtpKc4XJcEoVgh7GaKVNNSoRToglgJlkDtST19z4Lx4KmTZsiArtKBslolZErHg0adTOCLUbjuE-Kb-tvxjCkTfE01UvvglPPbPki9kka761RDiO5r8RXwbCNqjW2FDKuvScZiPXQNcil3uLtrc6RrX9Hc63pDE9RL-VY5d3r6VEOeuUmyWOSazeKU7hSEsUN3aQ";

const ANNIVERSARY_IMAGE = "/images/couple-clems.png";

export default function PropertyShowcase() {
  return (
    <section
      className="w-full py-space-xl lg:py-24 px-2.5 sm:px-margin-mobile lg:px-margin bg-surface/55"
      id="property-showcase"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-space-xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75 }}
          className="flex flex-col"
        >
          <span className="font-label-caps text-label-caps uppercase text-primary tracking-[0.25em] block mb-2">
            Curated Spatial Experience
          </span>
          <h2 className="font-headline-lg text-[24px] leading-[32px] sm:text-[28px] sm:leading-[36px] lg:text-[36px] lg:leading-[44px] text-on-surface sm:whitespace-nowrap">
            Living Spaces of Poise &amp; Royal Elegance
          </h2>
        </motion.div>

        {/* Feature 1: The Royal Grand Salon */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center"
        >
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.35 }}
            className="lg:col-span-7 rounded-lg overflow-hidden bg-surface-container shadow-xl group"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <img
                alt="Double Height Grand Salon"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                src={SALON_IMAGE}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <span className="font-label-caps text-[10px] text-primary uppercase tracking-[0.25em]">
                  Zone I • Grand Reception
                </span>
                <p className="font-headline-sm text-headline-sm text-on-surface">
                  Cathedral Ceilings &amp; Royal Baroque Salon
                </p>
              </div>
            </div>
          </motion.div>

          <div className="lg:col-span-5 flex flex-col gap-space-md px-0.5 py-2 lg:p-2 lg:pl-6">
            <span className="font-label-caps text-label-caps uppercase text-secondary tracking-[0.2em]">
              Atmospheric Grandeur
            </span>
            <h3 className="font-headline-md text-headline-md text-on-surface leading-snug">
              Double-Height Drapery &amp; Crystal Splendor
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant font-light leading-relaxed">
              Soaring two-story charcoal velvet drapery frames tall casements
              beneath a tiered crystal chandelier, casting warm amber
              reflections across polished Italian marble floors.
            </p>
          </div>
        </motion.div>

        {/* Feature 2: 16th Wedding Anniversary Tribute */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center"
        >
          <div className="lg:col-span-5 order-2 lg:order-1 flex flex-col gap-space-md px-0.5 py-2 lg:p-2 lg:pr-6">
            <span className="font-label-caps text-label-caps uppercase text-secondary tracking-[0.2em]">
              16th Wedding Anniversary
            </span>
            <h3 className="font-headline-md text-headline-md text-on-surface leading-snug">
              Sixteen Years of Love &amp; Partnership
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant font-light leading-relaxed">
              Our true foundation: sixteen joyful years of love, patience, and
              devotion with Jehovah at the center.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5 mt-2">
              <div className="p-4 rounded bg-surface-container-low border border-primary/15">
                <span className="font-label-caps text-[10px] text-primary uppercase tracking-[0.2em] block mb-1.5">
                  Mr. Candid Clems
                </span>
                <p className="font-title-editorial text-[14px] italic text-on-surface/95 leading-relaxed">
                  “Sixteen years with you has been my greatest blessing. Thank
                  you for being my peace, my partner, and the heart of our
                  home.”
                </p>
              </div>
              <div className="p-4 rounded bg-surface-container-low border border-primary/15">
                <span className="font-label-caps text-[10px] text-primary uppercase tracking-[0.2em] block mb-1.5">
                  Mrs. Candid Clems
                </span>
                <p className="font-title-editorial text-[14px] italic text-on-surface/95 leading-relaxed">
                  “Through every season, your love, strength, and care have
                  anchored our family. Here is to sixteen beautiful years — and
                  forever more.”
                </p>
              </div>
            </div>
          </div>

          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.35 }}
            className="lg:col-span-7 order-1 lg:order-2 rounded-lg overflow-hidden bg-surface-container shadow-xl group"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <img
                alt="Mr. & Mrs. Candid Clems — 16th Wedding Anniversary"
                className="w-full h-full object-cover object-[center_20%] group-hover:scale-105 transition-transform duration-700"
                src={ANNIVERSARY_IMAGE}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest/85 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <span className="font-label-caps text-[10px] text-primary uppercase tracking-[0.25em]">
                  16th Wedding Anniversary • 16 Years Strong
                </span>
                <p className="font-headline-sm text-headline-sm text-on-surface">
                  Mr. &amp; Mrs. Candid Clems — A Love Built to Last
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
