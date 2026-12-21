import { useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { motion } from 'motion/react';
import { PRODUCT_IDENTITY, SELAR_CHECKOUT_URL } from '../config/checkout';
import { FAQ_ITEMS } from '../data/logbookData';

export function FaqAndFinalSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <>
      {/* PART 14: CUSTOMER QUESTIONS (FAQ ACCORDION) */}
      <section id="faq" className="scroll-mt-16 py-16 sm:py-24 bg-[#FAF8FC] border-b border-[#E4D7F0]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-bold tracking-widest uppercase text-[#4A0E78] mb-3">
              Clear Answers
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#1C1726] leading-tight mb-3">
              Frequently Asked Questions
            </h2>
            <p className="text-base text-[#534A63]">
              Everything you need to know before getting your copy of{' '}
              <strong className="text-[#1C1726]">{PRODUCT_IDENTITY.name}</strong>.
            </p>
          </div>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.question}
                  className="bg-white rounded-xl border border-[#E4D7F0] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-left hover:bg-[#FAF8FC] transition-colors min-h-[56px] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#4A0E78]"
                  >
                    <span className="text-sm sm:text-base font-bold text-[#1C1726]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#4A0E78] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-1 border-t border-[#F4EEF9]">
                      <p className="text-sm sm:text-base text-[#534A63] leading-relaxed">
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PART 15: FINAL CONVERSION SECTION */}
      <section className="py-20 sm:py-28 bg-gradient-to-br from-[#360859] via-[#4A0E78] to-[#360859] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-bold tracking-widest uppercase text-[#F4BD33] mb-4">
            {PRODUCT_IDENTITY.brand}
          </p>

          <h2 className="font-editorial text-3xl sm:text-5xl font-bold leading-tight text-white mb-6">
            Don&apos;t Just Let Another Year Pass.{' '}
            <span className="text-[#F4BD33] italic font-semibold">
              Keep Track of the Things That Matter.
            </span>
          </h2>

          <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-2xl mx-auto mb-8">
            Your plans, your quiet progress, your hard-earned lessons, and your little wins deserve
            more than passing memory. Give yourself a dedicated place to stay intentional and
            remember how far you have come.
          </p>

          <div className="inline-flex flex-col items-center bg-white/10 backdrop-blur-xs border border-white/15 rounded-2xl px-7 py-6 sm:px-10 sm:py-8 mb-6">
            <p className="text-sm font-bold tracking-wider uppercase text-white mb-1">
              {PRODUCT_IDENTITY.name}
            </p>
            <p className="font-editorial text-4xl font-bold text-[#F4BD33] tabular-nums mb-5">
              {PRODUCT_IDENTITY.priceLabel}
            </p>

            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.15 }}
              href={SELAR_CHECKOUT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 text-base font-bold text-[#1C1726] bg-[#F4BD33] hover:bg-[#E8A817] rounded-xl shadow-lg transition-colors min-h-[54px] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>GET MY LOGBOOK NOW</span>
              <ArrowUpRight className="w-5 h-5 shrink-0" aria-hidden="true" />
            </motion.a>
          </div>

          <p className="text-xs sm:text-sm text-white/75">
            Secure checkout via Selar. Digital delivery to your email after payment.
          </p>
        </div>
      </section>
    </>
  );
}
