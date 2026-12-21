import { useState } from 'react';
import {
  Briefcase,
  Compass,
  Heart,
  HeartHandshake,
  RotateCcw,
  Sparkles,
  Sprout,
  Target,
  Wallet,
} from 'lucide-react';
import { motion } from 'motion/react';
import { GOAL_AREA_OPTIONS, SEVEN_EXPERIENCES } from '../data/logbookData';

const GOAL_ICONS: Record<string, typeof Sprout> = {
  'personal-growth': Sprout,
  finances: Wallet,
  career: Briefcase,
  business: Target,
  'spiritual-life': Sparkles,
  'health-wellbeing': Heart,
  'family-relationships': HeartHandshake,
  'daily-habits': Compass,
};

export function ExperiencesAndSelectorSection() {
  const [selectedGoalId, setSelectedGoalId] = useState<string | null>(null);

  const selectedGoal = GOAL_AREA_OPTIONS.find((item) => item.id === selectedGoalId) ?? null;

  return (
    <>
      {/* PART 8: THE SEVEN PRODUCT EXPERIENCES */}
      <section className="py-16 sm:py-24 bg-[#FAF8FC] border-b border-[#E4D7F0]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-bold tracking-widest uppercase text-[#4A0E78] mb-3">
              Inside the Experience
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#1C1726] leading-tight mb-3">
              Seven Purposeful Spaces for Your Entire Year
            </h2>
            <p className="text-base text-[#534A63] leading-relaxed">
              Every chapter inside <strong className="text-[#1C1726]">MY YEAR IN VIEW LOGBOOK</strong>{' '}
              is built to serve one clear role in your rhythm—without clutter or confusion.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
            {SEVEN_EXPERIENCES.map((exp, idx) => {
              // Give the opening & closing chapters slightly wider bento presence on desktop
              const spanClass =
                idx === 0 || idx === 6
                  ? 'lg:col-span-6'
                  : idx === 1 || idx === 2
                    ? 'lg:col-span-3'
                    : 'lg:col-span-4';

              return (
                <motion.div
                  key={exp.number}
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className={`${spanClass} bg-white rounded-2xl border border-[#E4D7F0] p-6 sm:p-7 flex flex-col justify-between transition-shadow hover:shadow-[0_14px_34px_-12px_rgba(74,14,120,0.16)]`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="text-xs font-bold tracking-widest text-[#4A0E78] tabular-nums">
                        {exp.number}
                      </span>
                      <span className="w-6 h-0.5 bg-[#E8A817] rounded-full" aria-hidden="true" />
                    </div>
                    <h3 className="font-editorial text-xl font-bold text-[#1C1726] mb-2.5">
                      {exp.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#534A63] leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PART 9: INTERACTIVE GOAL-AREA SELECTOR */}
      <section className="py-16 sm:py-24 bg-white border-b border-[#E4D7F0]/60">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-xs font-bold tracking-widest uppercase text-[#4A0E78] mb-3">
              Personalise Your Focus
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#1C1726] leading-tight mb-3">
              What Would You Like to Keep Track Of?
            </h2>
            <p className="text-base text-[#534A63]">
              Choose an area below to see how{' '}
              <strong className="text-[#1C1726]">MY YEAR IN VIEW LOGBOOK</strong> helps you plan,
              document, and reflect on it.
            </p>
          </div>

          {/* 8 Interactive Goal Area Options */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
            {GOAL_AREA_OPTIONS.map((option) => {
              const Icon = GOAL_ICONS[option.id] ?? Compass;
              const isSelected = selectedGoalId === option.id;

              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setSelectedGoalId(isSelected ? null : option.id)}
                  aria-pressed={isSelected}
                  className={`flex items-center gap-3 p-4 rounded-xl border text-left transition-all duration-150 min-h-[56px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A0E78] ${
                    isSelected
                      ? 'bg-[#4A0E78] text-white border-[#4A0E78] shadow-md'
                      : 'bg-[#FAF8FC] text-[#1C1726] border-[#E4D7F0] hover:border-[#4A0E78] hover:bg-[#F4EEF9]'
                  }`}
                >
                  <Icon
                    className={`w-5 h-5 shrink-0 ${
                      isSelected ? 'text-[#F4BD33]' : 'text-[#4A0E78]'
                    }`}
                    aria-hidden="true"
                  />
                  <span className="text-sm font-semibold leading-snug">{option.label}</span>
                </button>
              );
            })}
          </div>

          {/* Dynamic Engagement Response Box */}
          <div className="min-h-[168px]">
            {selectedGoal ? (
              <motion.div
                key={selectedGoal.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="bg-[#F4EEF9] rounded-2xl border border-[#D8C7EB] p-6 sm:p-8"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-3">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#4A0E78] mb-1">
                      Focus Area: {selectedGoal.label}
                    </p>
                    <h3 className="font-editorial text-xl sm:text-2xl font-bold text-[#1C1726]">
                      {selectedGoal.headline}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedGoalId(null)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#4A0E78] bg-white hover:bg-[#FAF8FC] border border-[#D8C7EB] rounded-lg shrink-0 self-start transition-colors min-h-[38px]"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Choose another area</span>
                  </button>
                </div>

                <p className="text-sm sm:text-base text-[#1C1726]/85 leading-relaxed mb-4">
                  {selectedGoal.howItHelps}
                </p>

                <div className="flex flex-wrap items-center gap-2 text-xs text-[#534A63] pt-3 border-t border-[#D8C7EB]">
                  <span className="font-semibold text-[#4A0E78]">Helpful sections:</span>
                  {selectedGoal.logbookSections.map((sec, idx) => (
                    <span key={sec} className="inline-flex items-center gap-2">
                      {idx > 0 && <span aria-hidden="true">·</span>}
                      <span>{sec}</span>
                    </span>
                  ))}
                </div>
              </motion.div>
            ) : (
              <div className="bg-[#FAF8FC] rounded-2xl border border-dashed border-[#D8C7EB] p-6 sm:p-8 text-center flex flex-col items-center justify-center">
                <p className="text-sm sm:text-base font-medium text-[#534A63] max-w-md">
                  Tap any focus area above to explore how you can use the logbook to reflect on and
                  document that part of your life.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
