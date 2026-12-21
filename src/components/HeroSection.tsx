import { useState } from 'react';
import { ArrowDown, ArrowUpRight, BookOpen, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { PRODUCT_IDENTITY, SELAR_CHECKOUT_URL } from '../config/checkout';

export function HeroSection() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section
      id="top"
      className="relative bg-gradient-to-b from-[#F4EEF9]/65 via-white to-white pt-8 pb-16 sm:pt-12 sm:pb-24 lg:pt-16 lg:pb-28 border-b border-[#E4D7F0]/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Direct-Response Conversion Copy */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col items-start text-left"
          >
            {/* Unboxed Metadata Line (Zero-Pill Discipline) */}
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold tracking-wider uppercase text-[#4A0E78] mb-4">
              <span>{PRODUCT_IDENTITY.brand}</span>
              <span aria-hidden="true" className="text-[#E8A817]">
                ·
              </span>
              <span className="text-[#534A63]">Digital Planning &amp; Personal Growth</span>
            </div>

            {/* Hero Headline */}
            <h1 className="font-editorial text-[2.1rem] sm:text-5xl lg:text-[3.35rem] font-bold leading-[1.1] tracking-tight text-[#1C1726] max-w-2xl mb-5">
              How Much of Your Year Will You Remember{' '}
              <span className="text-[#4A0E78] italic font-semibold">
                Without Writing It Down?
              </span>
            </h1>

            {/* Exact Product Title & Complete Subtitle */}
            <div className="w-full max-w-xl py-4 px-5 rounded-xl bg-[#F4EEF9]/80 border border-[#E4D7F0] mb-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5">
                <p className="text-sm sm:text-base font-bold tracking-wide text-[#4A0E78]">
                  {PRODUCT_IDENTITY.name}
                </p>
                <span className="text-sm sm:text-base font-bold text-[#1C1726] tabular-nums">
                  {PRODUCT_IDENTITY.priceLabel}
                </span>
              </div>
              <p className="font-editorial italic text-base sm:text-lg text-[#1C1726] leading-relaxed">
                {PRODUCT_IDENTITY.subtitle}
              </p>
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto mb-5">
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.15 }}
                href={SELAR_CHECKOUT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 text-base font-bold text-[#1C1726] bg-[#F4BD33] hover:bg-[#E8A817] rounded-xl shadow-md shadow-[#E8A817]/20 transition-colors min-h-[52px] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A0E78]"
              >
                <span>GET MY LOGBOOK – {PRODUCT_IDENTITY.priceDisplay}</span>
                <ArrowUpRight className="w-5 h-5 shrink-0" aria-hidden="true" />
              </motion.a>

              <a
                href="#inside-preview"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 text-sm sm:text-base font-semibold text-[#4A0E78] bg-white hover:bg-[#F4EEF9] border border-[#D8C7EB] rounded-xl transition-colors min-h-[52px] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A0E78]"
              >
                <span>TAKE A LOOK INSIDE</span>
                <ArrowDown className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>

            {/* Reassurance Note */}
            <div className="flex items-start gap-2.5 text-xs sm:text-sm text-[#534A63] max-w-md">
              <ShieldCheck
                className="w-4 h-4 text-[#4A0E78] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <p className="leading-snug">
                Secure checkout via Selar. Digital delivery to your email after payment.
              </p>
            </div>
          </motion.div>

          {/* Right Column: Large 3D Product Mockup + Floating Interior Previews */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative flex items-center justify-center pt-4 pb-6 lg:py-6"
          >
            {/* Subtle Royal/Lavender Aura Backdrop */}
            <div
              aria-hidden="true"
              className="absolute inset-4 sm:inset-8 rounded-3xl bg-gradient-to-tr from-[#4A0E78]/10 via-[#F4EEF9] to-[#F4BD33]/15 -z-10"
            />

            <div className="relative w-full max-w-[440px] sm:max-w-[480px] mx-auto px-4 sm:px-8">
              {/* 3D Hardcover Book Presentation */}
              <motion.div
                whileHover={{ y: -4, rotateY: -3 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="relative mx-auto w-[76%] sm:w-[74%] rounded-r-2xl rounded-l-md shadow-[0_28px_60px_-15px_rgba(74,14,120,0.35)] border border-[#E4D7F0] bg-white overflow-hidden"
                style={{ transformPerspective: 1000 }}
              >
                {!imageFailed ? (
                  <img
                    src={PRODUCT_IDENTITY.coverImage}
                    alt="MY YEAR IN VIEW LOGBOOK hardcover design with royal purple band and gold-accented pen"
                    referrerPolicy="no-referrer"
                    onError={() => setImageFailed(true)}
                    className="w-full h-auto block object-cover"
                  />
                ) : (
                  <div className="aspect-[3/4] bg-[#F4EEF9] flex flex-col items-center justify-center p-6 text-center">
                    <BookOpen className="w-10 h-10 text-[#4A0E78] mb-3" />
                    <p className="font-editorial text-xl font-bold text-[#4A0E78]">
                      {PRODUCT_IDENTITY.name}
                    </p>
                    <p className="text-xs text-[#534A63] mt-2">
                      {PRODUCT_IDENTITY.subtitle}
                    </p>
                  </div>
                )}
              </motion.div>

              {/* Tasteful Floating Price Callout */}
              <div className="absolute -top-2 right-2 sm:right-4 bg-[#4A0E78] text-white px-4 py-2.5 rounded-xl shadow-lg border border-[#642198] text-center">
                <p className="text-[11px] font-semibold tracking-wider uppercase text-[#F4BD33]">
                  Digital Edition
                </p>
                <p className="text-xl sm:text-2xl font-bold tabular-nums leading-tight">
                  {PRODUCT_IDENTITY.priceLabel}
                </p>
              </div>

              {/* Floating Interior Preview Card 1: Top Left */}
              <a
                href="#inside-preview"
                className="hidden sm:block absolute top-10 -left-2 lg:-left-6 w-44 bg-white/95 backdrop-blur-sm rounded-xl p-3 border border-[#E4D7F0] shadow-[0_14px_30px_-10px_rgba(28,23,38,0.16)] hover:-translate-y-1 transition-transform duration-200 focus-visible:outline-2 focus-visible:outline-[#4A0E78]"
              >
                <div className="bg-[#4A0E78] text-white text-[10px] font-bold tracking-wider uppercase px-2 py-1 rounded-md mb-2">
                  My Goals
                </div>
                <div className="space-y-1.5 text-[10px] text-[#534A63]">
                  <div className="grid grid-cols-3 gap-1 pb-1 border-b border-[#E4D7F0] font-semibold text-[#1C1726]">
                    <span>Goal</span>
                    <span>Action</span>
                    <span>Status</span>
                  </div>
                  <div className="h-2 bg-[#F4EEF9] rounded w-full" />
                  <div className="h-2 bg-[#F4EEF9] rounded w-5/6" />
                  <div className="h-2 bg-[#F4EEF9] rounded w-4/6" />
                </div>
              </a>

              {/* Floating Interior Preview Card 2: Bottom Left */}
              <a
                href="#inside-preview"
                className="absolute -bottom-3 left-0 sm:-left-4 w-40 sm:w-48 bg-white/95 backdrop-blur-sm rounded-xl p-3 border border-[#E4D7F0] shadow-[0_14px_30px_-10px_rgba(28,23,38,0.16)] hover:-translate-y-1 transition-transform duration-200 focus-visible:outline-2 focus-visible:outline-[#4A0E78]"
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-[10px] font-bold tracking-wider uppercase text-[#4A0E78]">
                    Weekly Execution
                  </span>
                  <span className="text-[10px] font-semibold text-[#534A63]">Mon–Sun</span>
                </div>
                <div className="space-y-1 text-[10px] text-[#534A63]">
                  <div className="flex items-center justify-between border-b border-[#F4EEF9] pb-1">
                    <span className="font-semibold text-[#1C1726]">Mon</span>
                    <span>Top 3 Priorities</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-[#F4EEF9] pb-1">
                    <span className="font-semibold text-[#1C1726]">Wed</span>
                    <span>Mid-Week Check</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-[#1C1726]">Sun</span>
                    <span>Weekly Review</span>
                  </div>
                </div>
              </a>

              {/* Floating Interior Preview Card 3: Bottom Right */}
              <a
                href="#inside-preview"
                className="absolute -bottom-2 right-0 sm:-right-4 w-40 sm:w-44 bg-white/95 backdrop-blur-sm rounded-xl p-3 border border-[#E4D7F0] shadow-[0_14px_30px_-10px_rgba(28,23,38,0.16)] hover:-translate-y-1 transition-transform duration-200 focus-visible:outline-2 focus-visible:outline-[#4A0E78]"
              >
                <p className="text-[10px] font-bold tracking-wider uppercase text-[#4A0E78] mb-1">
                  My Little Wins
                </p>
                <p className="text-[10px] text-[#534A63] italic mb-2">
                  Celebrate your progress.
                </p>
                <div className="h-1.5 w-full bg-[#F4EEF9] rounded mb-1.5" />
                <div className="h-1.5 w-4/5 bg-[#F4EEF9] rounded mb-2" />
                <div className="bg-[#4A0E78] text-white text-[9px] font-semibold text-center py-1 rounded">
                  You&apos;re doing great!
                </div>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
