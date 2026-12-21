import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'motion/react';
import { YEAR_TIMELINE_MILESTONES } from '../data/logbookData';

export function StoryTimelineSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [manualOverride, setManualOverride] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start center', 'end center'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (manualOverride) return;
    const clamped = Math.max(0, Math.min(0.999, latest));
    const idx = Math.floor(clamped * YEAR_TIMELINE_MILESTONES.length);
    setActiveIndex(idx);
  });

  useEffect(() => {
    if (!manualOverride) return;
    const timer = window.setTimeout(() => setManualOverride(false), 6000);
    return () => window.clearTimeout(timer);
  }, [manualOverride, activeIndex]);

  const activeMilestone = YEAR_TIMELINE_MILESTONES[activeIndex];

  return (
    <section
      id="the-story"
      ref={sectionRef}
      className="scroll-mt-16 py-16 sm:py-24 bg-white border-b border-[#E4D7F0]/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* PAS Storytelling Narrative */}
          <div className="lg:col-span-5">
            <p className="text-xs font-bold tracking-widest uppercase text-[#4A0E78] mb-3">
              The Reality of a Busy Year
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#1C1726] leading-tight mb-6">
              Does This Sound a Little Too Familiar?
            </h2>

            <div className="space-y-4 text-base text-[#534A63] leading-relaxed">
              <p>
                Every January begins with sincere hope. You sit down with clear plans—you want to
                grow, improve your finances, build your business, become more intentional, and make
                meaningful progress you can look back on with pride.
              </p>
              <p>
                Then real life steps in. Work deadlines, family responsibilities, daily routines,
                and unexpected situations start competing for your focus. Weeks slip by. Months
                fly past.
              </p>
              <p>
                Some goals get finished. Some quietly move to &ldquo;next month.&rdquo; Others are
                forgotten completely. And when December arrives, it feels strangely difficult to
                remember how much you actually did—or how far you grew along the way.
              </p>
            </div>
          </div>

          {/* Interactive Animated Year Timeline */}
          <div className="lg:col-span-7">
            <div className="bg-[#F4EEF9]/65 rounded-2xl border border-[#E4D7F0] p-5 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#4A0E78]">
                  Tap or scroll through the year
                </p>
                <span className="text-xs font-semibold text-[#534A63] tabular-nums">
                  {activeMilestone.month} · Month {activeIndex + 1} of{' '}
                  {YEAR_TIMELINE_MILESTONES.length}
                </span>
              </div>

              {/* Horizontal Month Stepper */}
              <div className="relative mb-7">
                {/* Progress Track */}
                <div
                  aria-hidden="true"
                  className="absolute top-5 left-4 right-4 h-1 bg-[#E4D7F0] rounded-full overflow-hidden"
                >
                  <motion.div
                    className="h-full bg-[#4A0E78] origin-left"
                    animate={{
                      scaleX: (activeIndex + 1) / YEAR_TIMELINE_MILESTONES.length,
                    }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  />
                </div>

                <div className="relative grid grid-cols-5 gap-1.5 sm:gap-3">
                  {YEAR_TIMELINE_MILESTONES.map((item, index) => {
                    const isActive = index === activeIndex;
                    const isPassed = index <= activeIndex;

                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setManualOverride(true);
                          setActiveIndex(index);
                        }}
                        aria-pressed={isActive}
                        className="flex flex-col items-center gap-2 group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A0E78] rounded-lg py-1"
                      >
                        <span
                          className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-xs font-bold tabular-nums transition-all duration-200 border ${
                            isActive
                              ? 'bg-[#4A0E78] text-white border-[#4A0E78] shadow-md scale-105'
                              : isPassed
                                ? 'bg-white text-[#4A0E78] border-[#4A0E78]'
                                : 'bg-white text-[#534A63] border-[#D8C7EB] group-hover:border-[#4A0E78]'
                          }`}
                        >
                          {item.shortMonth}
                        </span>
                        <span
                          className={`hidden sm:block text-xs font-medium transition-colors ${
                            isActive ? 'text-[#4A0E78] font-semibold' : 'text-[#534A63]'
                          }`}
                        >
                          {item.month}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active Month Card */}
              <motion.div
                key={activeMilestone.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="bg-white rounded-xl border border-[#E4D7F0] p-5 sm:p-6 shadow-xs"
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#4A0E78]">
                    {activeMilestone.month}
                  </span>
                  <span className="text-xs font-medium text-[#534A63] tabular-nums">
                    {activeMilestone.progressPercent}% through the year
                  </span>
                </div>

                <p className="font-editorial text-xl sm:text-2xl font-semibold text-[#1C1726] mb-3">
                  {activeMilestone.quote}
                </p>

                <p className="text-sm sm:text-base text-[#534A63] leading-relaxed">
                  {activeMilestone.reality}
                </p>
              </motion.div>

              {/* Quick Prev/Next Controls for effortless mobile tapping */}
              <div className="flex items-center justify-between mt-4 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setManualOverride(true);
                    setActiveIndex((prev) => Math.max(0, prev - 1));
                  }}
                  disabled={activeIndex === 0}
                  className="px-4 py-2 text-xs sm:text-sm font-semibold text-[#4A0E78] bg-white border border-[#D8C7EB] rounded-lg disabled:opacity-40 hover:bg-[#F4EEF9] transition-colors min-h-[40px]"
                >
                  Previous Month
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setManualOverride(true);
                    setActiveIndex((prev) =>
                      prev < YEAR_TIMELINE_MILESTONES.length - 1 ? prev + 1 : 0,
                    );
                  }}
                  className="px-4 py-2 text-xs sm:text-sm font-semibold text-[#1C1726] bg-[#F4BD33] hover:bg-[#E8A817] rounded-lg transition-colors min-h-[40px]"
                >
                  {activeIndex === YEAR_TIMELINE_MILESTONES.length - 1
                    ? 'Replay Year'
                    : 'Next Month'}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Section Closing Question */}
        <div className="mt-14 sm:mt-16 pt-10 border-t border-[#E4D7F0] text-center max-w-3xl mx-auto">
          <p className="font-editorial text-2xl sm:text-3xl font-bold text-[#4A0E78] leading-snug">
            What If You Had a Place to Keep Track of It All This Time?
          </p>
        </div>
      </div>
    </section>
  );
}
