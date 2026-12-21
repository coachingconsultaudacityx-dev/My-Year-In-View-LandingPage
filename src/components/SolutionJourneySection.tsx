import { useState } from 'react';
import { ArrowDown, ArrowRight, BookOpen } from 'lucide-react';
import { motion } from 'motion/react';
import { PRODUCT_IDENTITY } from '../config/checkout';
import { PLANNING_JOURNEY_STAGES } from '../data/logbookData';

export function SolutionJourneySection() {
  const [activeStageIndex, setActiveStageIndex] = useState(0);
  const [imageError, setImageError] = useState(false);

  const activeStage = PLANNING_JOURNEY_STAGES[activeStageIndex];

  return (
    <section
      id="solution-journey"
      className="scroll-mt-16 py-16 sm:py-24 bg-[#FAF8FC] border-b border-[#E4D7F0]/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Solution Intro + Showcase Image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-16 sm:mb-20">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="rounded-2xl overflow-hidden bg-white border border-[#E4D7F0] shadow-[0_20px_50px_-15px_rgba(74,14,120,0.18)]">
              {!imageError ? (
                <img
                  src={PRODUCT_IDENTITY.showcaseImage}
                  alt="MY YEAR IN VIEW LOGBOOK open interior pages showing My Goals, Monthly Planning, Weekly Planning, Gratitude & Reflection, and My Little Wins"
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
                  <p className="text-sm text-[#534A63] mt-2 max-w-sm">
                    {PRODUCT_IDENTITY.subtitle}
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2">
            <p className="text-xs font-bold tracking-widest uppercase text-[#4A0E78] mb-3">
              Your Practical Companion
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[2.6rem] font-bold text-[#1C1726] leading-tight mb-5">
              Meet MY YEAR IN VIEW LOGBOOK.
            </h2>
            <p className="text-base sm:text-lg text-[#534A63] leading-relaxed mb-5">
              Instead of scattering plans across loose sticky notes, forgotten apps, and half-empty
              notebooks, <strong className="text-[#1C1726]">MY YEAR IN VIEW LOGBOOK</strong> brings
              your planning, daily execution, personal documentation, and quiet reflection into one
              purposeful space.
            </p>
            <p className="text-base text-[#534A63] leading-relaxed mb-6">
              Every section connects naturally to the next—helping your big annual vision turn into
              simple monthly targets, clear weekly priorities, calm daily actions, and a year-end
              record you will be glad you kept.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#E4D7F0]">
              <div>
                <p className="text-sm font-bold text-[#4A0E78]">Structured Clarity</p>
                <p className="text-sm text-[#534A63] mt-1">
                  Connects your big-picture goals directly to daily life.
                </p>
              </div>
              <div>
                <p className="text-sm font-bold text-[#4A0E78]">Zero Overwhelm</p>
                <p className="text-sm text-[#534A63] mt-1">
                  Clean, spacious pages you can use digitally or print out.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Annual-to-Daily Journey Diagram */}
        <div className="bg-white rounded-2xl border border-[#E4D7F0] p-6 sm:p-10 shadow-xs">
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-bold tracking-widest uppercase text-[#4A0E78] mb-2">
              Interactive Planning System
            </p>
            <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-[#1C1726] mb-2">
              How Every Stage of Your Year Connects
            </h3>
            <p className="text-sm sm:text-base text-[#534A63]">
              Select or hover over any stage below to see how the logbook bridges your vision and
              your everyday habits.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Stage Nodes Flow */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {PLANNING_JOURNEY_STAGES.map((stage, index) => {
                const isActive = index === activeStageIndex;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => setActiveStageIndex(index)}
                    onMouseEnter={() => setActiveStageIndex(index)}
                    aria-pressed={isActive}
                    className={`text-left p-4 rounded-xl border transition-all duration-150 flex items-center justify-between gap-3 min-h-[68px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A0E78] ${
                      isActive
                        ? 'bg-[#4A0E78] text-white border-[#4A0E78] shadow-md'
                        : 'bg-[#FAF8FC] text-[#1C1726] border-[#E4D7F0] hover:border-[#4A0E78]/60 hover:bg-[#F4EEF9]/60'
                    }`}
                  >
                    <div className="min-w-0">
                      <span
                        className={`block text-[11px] font-bold tracking-wider tabular-nums mb-0.5 ${
                          isActive ? 'text-[#F4BD33]' : 'text-[#4A0E78]'
                        }`}
                      >
                        STAGE {stage.step}
                      </span>
                      <span className="block text-sm font-bold tracking-wide truncate">
                        {stage.title}
                      </span>
                    </div>

                    {index < PLANNING_JOURNEY_STAGES.length - 1 ? (
                      <ArrowRight
                        className={`w-4 h-4 shrink-0 hidden sm:block ${
                          isActive ? 'text-[#F4BD33]' : 'text-[#534A63]'
                        }`}
                        aria-hidden="true"
                      />
                    ) : null}
                    {index < PLANNING_JOURNEY_STAGES.length - 1 ? (
                      <ArrowDown
                        className={`w-4 h-4 shrink-0 sm:hidden ${
                          isActive ? 'text-[#F4BD33]' : 'text-[#534A63]'
                        }`}
                        aria-hidden="true"
                      />
                    ) : null}
                  </button>
                );
              })}
            </div>

            {/* Active Stage Explanation Panel */}
            <div className="lg:col-span-5">
              <motion.div
                key={activeStage.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="bg-[#F4EEF9] rounded-xl border border-[#D8C7EB] p-6 sm:p-7"
              >
                <div className="flex items-center justify-between gap-2 text-xs font-bold uppercase tracking-wider text-[#4A0E78] mb-3">
                  <span>Stage {activeStage.step} of 06</span>
                  <span className="text-[#534A63]">{activeStage.logbookAction}</span>
                </div>

                <h4 className="font-editorial text-2xl font-bold text-[#1C1726] mb-3">
                  {activeStage.shortTitle}
                </h4>

                <p className="text-base text-[#1C1726]/85 leading-relaxed mb-5">
                  {activeStage.explanation}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-[#D8C7EB]">
                  <span className="text-xs font-medium text-[#534A63]">
                    Part of the 6-step flow
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveStageIndex((prev) => (prev + 1) % PLANNING_JOURNEY_STAGES.length)
                    }
                    className="text-xs font-bold text-[#4A0E78] hover:underline focus-visible:outline-2 focus-visible:outline-[#4A0E78]"
                  >
                    Next stage →
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
