import { useState } from 'react';
import { ArrowUpRight, BookOpen, Check, Info, MailCheck, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { PRODUCT_IDENTITY, SELAR_CHECKOUT_URL } from '../config/checkout';
import { DELIVERY_STEPS, SEVEN_EXPERIENCES } from '../data/logbookData';

export function OfferAndDeliverySection() {
  const [imageError, setImageError] = useState(false);

  return (
    <>
      {/* PART 12: THE OFFER */}
      <section className="py-16 sm:py-24 bg-[#F4EEF9]/65 border-b border-[#E4D7F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl border border-[#D8C7EB] shadow-[0_24px_60px_-20px_rgba(74,14,120,0.22)] overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              {/* Left: Product Showcase Mockup */}
              <div className="lg:col-span-6 bg-[#FAF8FC] p-6 sm:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#E4D7F0]">
                <div className="rounded-2xl overflow-hidden border border-[#E4D7F0] bg-white shadow-sm">
                  {!imageError ? (
                    <img
                      src={PRODUCT_IDENTITY.showcaseImage}
                      alt="MY YEAR IN VIEW LOGBOOK complete visual showcase with cover and interior pages"
                      referrerPolicy="no-referrer"
                      onError={() => setImageError(true)}
                      className="w-full h-auto block object-cover"
                    />
                  ) : (
                    <div className="aspect-[4/5] bg-[#F4EEF9] flex flex-col items-center justify-center p-8 text-center">
                      <BookOpen className="w-12 h-12 text-[#4A0E78] mb-3" />
                      <p className="font-editorial text-2xl font-bold text-[#4A0E78]">
                        {PRODUCT_IDENTITY.name}
                      </p>
                    </div>
                  )}
                </div>

                {/* Selected Interior Page Previews Strip */}
                <div className="grid grid-cols-3 gap-2.5 mt-4">
                  <div className="bg-white rounded-xl border border-[#E4D7F0] p-3">
                    <p className="text-[11px] font-bold text-[#4A0E78] uppercase tracking-wide">
                      My Goals
                    </p>
                    <p className="text-[11px] text-[#534A63] mt-0.5">
                      Goal, Action Steps &amp; Target Date
                    </p>
                  </div>
                  <div className="bg-white rounded-xl border border-[#E4D7F0] p-3">
                    <p className="text-[11px] font-bold text-[#4A0E78] uppercase tracking-wide">
                      Monthly Plan
                    </p>
                    <p className="text-[11px] text-[#534A63] mt-0.5">
                      Priorities, Deadlines &amp; Reflection
                    </p>
                  </div>
                  <div className="bg-white rounded-xl border border-[#E4D7F0] p-3">
                    <p className="text-[11px] font-bold text-[#4A0E78] uppercase tracking-wide">
                      Little Wins
                    </p>
                    <p className="text-[11px] text-[#534A63] mt-0.5">
                      Daily Gratitude &amp; Milestones
                    </p>
                  </div>
                </div>
              </div>

              {/* Right: Offer Presentation */}
              <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 flex flex-col justify-center">
                <p className="text-xs font-bold tracking-widest uppercase text-[#4A0E78] mb-3">
                  Complete Digital Edition
                </p>

                <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#1C1726] leading-tight mb-4">
                  Your Year Deserves to Be Documented.
                </h2>

                <p className="text-base text-[#534A63] leading-relaxed mb-6">
                  When you purchase <strong className="text-[#1C1726]">{PRODUCT_IDENTITY.name}</strong>,
                  you receive the complete downloadable digital planning and personal growth
                  logbook—ready to use on your phone, tablet, or computer, or print out as your
                  own personal companion.
                </p>

                {/* What You Receive */}
                <div className="mb-7">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#4A0E78] mb-3">
                    What Is Included Inside
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {SEVEN_EXPERIENCES.map((item) => (
                      <li key={item.number} className="flex items-start gap-2 text-sm text-[#1C1726]">
                        <Check
                          className="w-4 h-4 text-[#4A0E78] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item.title}</span>
                      </li>
                    ))}
                    <li className="flex items-start gap-2 text-sm text-[#1C1726]">
                      <Check
                        className="w-4 h-4 text-[#4A0E78] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>Printable &amp; Digital PDF Format</span>
                    </li>
                  </ul>
                </div>

                {/* Prominent Price Block */}
                <div className="flex items-baseline gap-3 py-4 px-5 rounded-xl bg-[#F4EEF9] border border-[#D8C7EB] mb-6">
                  <span className="font-editorial text-3xl sm:text-4xl font-bold text-[#4A0E78] tabular-nums">
                    {PRODUCT_IDENTITY.priceLabel}
                  </span>
                  <span className="text-sm text-[#534A63]">
                    One-time purchase · Downloadable digital product
                  </span>
                </div>

                {/* Primary Offer CTA */}
                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.15 }}
                  href={SELAR_CHECKOUT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 px-7 py-4 text-base font-bold text-[#1C1726] bg-[#F4BD33] hover:bg-[#E8A817] rounded-xl shadow-md shadow-[#E8A817]/20 transition-colors min-h-[54px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A0E78]"
                >
                  <span>GET MY YEAR IN VIEW LOGBOOK</span>
                  <ArrowUpRight className="w-5 h-5 shrink-0" aria-hidden="true" />
                </motion.a>

                <div className="flex items-start gap-2.5 mt-4 text-xs sm:text-sm text-[#534A63]">
                  <ShieldCheck
                    className="w-4 h-4 text-[#4A0E78] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <p className="leading-snug">
                    Secure checkout via Selar. Your digital files will be delivered to your email
                    after successful payment.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PART 13: HOW PURCHASE AND DELIVERY WORK */}
      <section className="py-16 sm:py-24 bg-white border-b border-[#E4D7F0]/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-bold tracking-widest uppercase text-[#4A0E78] mb-3">
              Simple Checkout &amp; Delivery
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#1C1726] leading-tight mb-3">
              How Purchase and Delivery Work
            </h2>
            <p className="text-base text-[#534A63]">
              Three straightforward steps via Selar—built for customers in Nigeria, across Africa,
              and worldwide.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {DELIVERY_STEPS.map((item) => (
              <div
                key={item.step}
                className="bg-[#FAF8FC] rounded-2xl border border-[#E4D7F0] p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block text-xs font-bold tracking-widest text-[#4A0E78] mb-3">
                    {item.step}
                  </span>
                  <h3 className="font-editorial text-xl font-bold text-[#1C1726] mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#534A63] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Delivery Reminder */}
          <div className="mt-8 max-w-3xl mx-auto bg-[#F4EEF9] rounded-xl border border-[#D8C7EB] p-4 sm:p-5 flex items-start gap-3">
            <MailCheck
              className="w-5 h-5 text-[#4A0E78] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div className="text-sm text-[#1C1726] leading-relaxed">
              <span className="font-semibold">Helpful delivery reminder:</span> Please check your
              inbox and spam/promotions folder if you cannot find your delivery email after
              completing checkout on Selar.
            </div>
            <Info className="w-4 h-4 text-[#534A63] shrink-0 mt-0.5 hidden sm:block" aria-hidden="true" />
          </div>
        </div>
      </section>
    </>
  );
}
