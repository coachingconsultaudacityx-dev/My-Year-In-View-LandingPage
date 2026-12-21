import { CheckCircle2, MinusCircle } from 'lucide-react';
import {
  AUDIENCE_PROFILES,
  TRANSFORMATION_AFTER,
  TRANSFORMATION_BEFORE,
} from '../data/logbookData';

export function TransformationAndAudienceSection() {
  return (
    <>
      {/* PART 10: THE TRANSFORMATION (BAB FRAMEWORK) */}
      <section className="py-16 sm:py-24 bg-[#FAF8FC] border-b border-[#E4D7F0]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-bold tracking-widest uppercase text-[#4A0E78] mb-3">
              The Shift in Practice
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#1C1726] leading-tight mb-3">
              From Scattered Intentions to a Documented Year
            </h2>
            <p className="text-base text-[#534A63]">
              A logbook does not do the work for you—but it gives your effort structure, visibility,
              and a place to honour your own progress.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
            {/* BEFORE */}
            <div className="bg-white rounded-2xl border border-[#E4D7F0] p-6 sm:p-9 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 pb-4 mb-6 border-b border-[#E4D7F0]">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#534A63]">
                    Before
                  </span>
                  <span className="text-xs font-medium text-[#534A63]">
                    Without a dedicated space
                  </span>
                </div>
                <h3 className="font-editorial text-2xl font-bold text-[#1C1726] mb-5">
                  Good Intentions Lost in Busyness
                </h3>
                <ul className="space-y-4">
                  {TRANSFORMATION_BEFORE.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <MinusCircle
                        className="w-5 h-5 text-[#534A63]/70 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span className="text-sm sm:text-base text-[#534A63] leading-relaxed">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* AFTER */}
            <div className="bg-[#4A0E78] text-white rounded-2xl border border-[#642198] p-6 sm:p-9 flex flex-col justify-between shadow-[0_20px_45px_-15px_rgba(74,14,120,0.3)]">
              <div>
                <div className="flex items-center justify-between gap-2 pb-4 mb-6 border-b border-white/15">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#F4BD33]">
                    After
                  </span>
                  <span className="text-xs font-medium text-white/80">
                    With MY YEAR IN VIEW LOGBOOK
                  </span>
                </div>
                <h3 className="font-editorial text-2xl font-bold text-white mb-5">
                  Clarity You Can Actually Look Back On
                </h3>
                <ul className="space-y-4">
                  {TRANSFORMATION_AFTER.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle2
                        className="w-5 h-5 text-[#F4BD33] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span className="text-sm sm:text-base text-white/95 leading-relaxed">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PART 11: WHO NEEDS THIS LOGBOOK? */}
      <section id="who-its-for" className="scroll-mt-16 py-16 sm:py-24 bg-white border-b border-[#E4D7F0]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-bold tracking-widest uppercase text-[#4A0E78] mb-3">
              Built for Real Lives
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#1C1726] leading-tight mb-3">
              Who Needs This Logbook?
            </h2>
            <p className="text-base text-[#534A63] leading-relaxed">
              Designed for ambitious everyday people across Nigeria, Africa, and the wider world
              who want practical structure without rigid complexity.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {AUDIENCE_PROFILES.map((profile, index) => (
              <div
                key={profile.title}
                className="bg-[#FAF8FC] rounded-2xl border border-[#E4D7F0] p-6 flex flex-col justify-between hover:border-[#4A0E78]/50 transition-colors"
              >
                <div>
                  <span className="block text-xs font-bold text-[#4A0E78] tabular-nums mb-3">
                    0{index + 1}
                  </span>
                  <h3 className="font-editorial text-lg font-bold text-[#1C1726] mb-2">
                    {profile.title}
                  </h3>
                  <p className="text-sm text-[#534A63] leading-relaxed">{profile.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
