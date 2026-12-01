import { motion } from "framer-motion";

export default function WelcomeSection() {
  return (
    <section className="w-full py-space-xl lg:py-24 px-2.5 sm:px-margin-mobile lg:px-margin bg-transparent relative overflow-hidden">
      <div className="max-w-5xl mx-auto flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full max-w-3xl text-center mb-10"
        >
          <span className="font-label-caps text-label-caps uppercase text-secondary tracking-[0.3em] block mb-2">
            A Timeless Biblical Principle
          </span>
          <blockquote className="font-title-editorial text-title-editorial lg:text-[22px] italic text-primary leading-relaxed">
            “Unless Jehovah builds the house,
            <br className="hidden sm:inline" /> it is in vain that its builders
            work hard on it.”
          </blockquote>
          <span className="font-caption text-caption text-outline tracking-widest uppercase block mt-2">
            — Psalm 127:1
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, ease: "easeOut" }}
          className="w-full bg-surface-container-low rounded-lg px-4 py-6 sm:p-8 md:p-14 shadow-2xl border border-primary/15 relative"
        >
          <div className="flex flex-col md:flex-row gap-8 md:gap-10 items-center md:items-start">
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
              className="flex flex-col items-center shrink-0"
            >
              <div className="relative w-40 h-48 md:w-44 md:h-52 rounded-lg overflow-hidden border border-primary/30 shadow-[0_12px_32px_rgba(0,0,0,0.45)] bg-surface-container-high">
                <img
                  src="/images/couple-clems.png"
                  alt="Mr. & Mrs. Candid Clems"
                  className="w-full h-full object-cover object-[center_20%]"
                />
                <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-surface-container-lowest/95 via-surface-container-lowest/45 to-transparent" />
                <span className="absolute bottom-2 inset-x-0 text-center font-label-caps text-[8.5px] uppercase tracking-[0.22em] text-primary font-semibold">
                  16 Years Together
                </span>
              </div>
              <span className="font-title-editorial text-[14px] text-primary italic mt-3 leading-tight">
                Mr. &amp; Mrs. Clems
              </span>
              <span className="font-caption text-[9px] text-outline tracking-[0.2em] uppercase mt-0.5">
                Hosts &amp; Custodians
              </span>
            </motion.div>

            <div className="flex flex-col gap-4 text-left w-full">
              <div className="flex flex-col">
                <span className="font-label-caps text-[9.5px] sm:text-label-caps uppercase text-primary tracking-[0.14em] sm:tracking-[0.25em] whitespace-nowrap">
                  A Personal Message of Gratitude
                </span>
                <h3 className="font-headline-md text-[17px] leading-[24px] sm:text-[24px] sm:leading-[32px] md:text-headline-md text-on-surface whitespace-nowrap">
                  A Warm Welcome from Our Family
                </h3>
              </div>
              <p className="font-body-md sm:font-body-lg text-on-surface-variant leading-relaxed text-justify">
                With heartfelt gratitude to Jehovah, we warmly welcome our
                cherished family, friends, and guests to the opening of our
                newly completed home.
              </p>
              <p className="font-body-sm sm:font-body-md text-on-surface-variant leading-relaxed text-justify">
                What began as a dream has become a beautiful reality,
                thoughtfully built by{" "}
                <strong className="text-primary font-medium">
                  Gideson Concept
                </strong>
                .
              </p>
              <p className="font-title-editorial text-[15px] sm:text-[17px] italic text-primary/95 leading-relaxed">
                This special occasion also marks{" "}
                <strong className="font-semibold text-primary">
                  16 joyful years of marriage
                </strong>
                , filled with love, companionship, and Jehovah&rsquo;s
                blessings.
              </p>
              <p className="font-body-sm sm:font-body-md text-on-surface leading-relaxed">
                We are happy to share this memorable day with you!
              </p>
              <div className="pt-4 flex flex-col border-t border-outline-variant/25">
                <span className="font-title-editorial text-[20px] text-primary italic font-medium">
                  Mr. &amp; Mrs. Candid Clems
                </span>
                <span className="font-caption text-caption text-outline tracking-wider uppercase">
                  Hosts &amp; Proud Custodians
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
