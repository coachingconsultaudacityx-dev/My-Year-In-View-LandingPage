import { useEffect, useRef, useState } from 'react';
import { BookOpen, ChevronLeft, ChevronRight, Eye, Maximize2, X } from 'lucide-react';
import { motion } from 'motion/react';
import { PRODUCT_IDENTITY } from '../config/checkout';
import { INTERIOR_PAGE_PREVIEWS, type InteriorPagePreview } from '../data/logbookData';

function PlaceholderPageGraphic({
  preview,
  compact = false,
}: {
  preview: InteriorPagePreview;
  compact?: boolean;
}) {
  return (
    <div
      className={`w-full bg-white rounded-xl border border-[#D8C7EB] stationery-grid overflow-hidden flex flex-col justify-between ${
        compact ? 'p-4 sm:p-5 min-h-[270px]' : 'p-6 sm:p-8 min-h-[360px]'
      }`}
    >
      <div>
        {/* Page Header Bar */}
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E4D7F0] mb-4">
          <span className="text-[11px] font-bold tracking-wider uppercase text-[#4A0E78]">
            Page Preview {preview.number}
          </span>
          <span className="text-[10px] font-semibold uppercase tracking-wide text-[#534A63]">
            Visual Placeholder · Replaceable
          </span>
        </div>

        {/* Simulated Stationery Header */}
        <div className="bg-[#4A0E78] text-white px-3.5 py-2 rounded-md mb-2.5 flex items-center justify-between gap-2">
          <span className="font-bold text-xs sm:text-sm tracking-wide">{preview.title}</span>
          <span className="text-[10px] text-[#F4BD33] font-semibold shrink-0">AUDACITYX</span>
        </div>
        <p className="text-xs italic text-[#534A63] mb-4">{preview.tagline}</p>

        {/* Layout Structure Preview */}
        {preview.columns ? (
          <div className="border border-[#D8C7EB] rounded-lg overflow-hidden bg-white">
            <div
              className="grid bg-[#F4EEF9] text-[10px] font-bold text-[#4A0E78] border-b border-[#D8C7EB]"
              style={{
                gridTemplateColumns: `repeat(${preview.columns.length}, minmax(0, 1fr))`,
              }}
            >
              {preview.columns.map((col) => (
                <div key={col} className="px-2 py-1.5 border-r last:border-r-0 border-[#D8C7EB] truncate">
                  {col}
                </div>
              ))}
            </div>
            {[0, 1, 2, 3].map((row) => (
              <div
                key={row}
                className="grid border-b last:border-b-0 border-[#E4D7F0] h-7"
                style={{
                  gridTemplateColumns: `repeat(${preview.columns!.length}, minmax(0, 1fr))`,
                }}
              >
                {preview.columns!.map((col) => (
                  <div key={col} className="border-r last:border-r-0 border-[#E4D7F0]" />
                ))}
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-3 bg-white/90 p-3.5 rounded-lg border border-[#E4D7F0]">
            {preview.promptLines.map((line, i) => (
              <div key={line}>
                <p className="text-[11px] font-semibold text-[#1C1726] mb-1.5">
                  {i + 1}. {line}
                </p>
                <div className="h-px bg-[#D8C7EB] mb-2.5" />
                <div className="h-px bg-[#E4D7F0]" />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Explicit Placeholder Caption */}
      <div className="mt-4 pt-2.5 border-t border-[#E4D7F0] flex items-center justify-between gap-2 text-[11px] text-[#534A63]">
        <span>Visual layout placeholder for official page image</span>
        <span className="font-semibold text-[#4A0E78] inline-flex items-center gap-1 shrink-0">
          <Maximize2 className="w-3 h-3" aria-hidden="true" /> Enlarge
        </span>
      </div>
    </div>
  );
}

export function ProductPreviewGallery() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [selectedPreview, setSelectedPreview] = useState<InteriorPagePreview | null>(null);
  const [showOfficialShowcaseModal, setShowOfficialShowcaseModal] = useState(false);
  const [showcaseModalImageError, setShowcaseModalImageError] = useState(false);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  useEffect(() => {
    if (!selectedPreview && !showOfficialShowcaseModal) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedPreview(null);
        setShowOfficialShowcaseModal(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedPreview, showOfficialShowcaseModal]);

  const scrollToSlide = (index: number) => {
    const clamped = Math.max(0, Math.min(INTERIOR_PAGE_PREVIEWS.length - 1, index));
    setActiveSlideIndex(clamped);
    const container = scrollContainerRef.current;
    if (!container) return;
    const cards = container.querySelectorAll<HTMLElement>('[data-preview-card]');
    const targetCard = cards[clamped];
    if (targetCard) {
      container.scrollTo({
        left: targetCard.offsetLeft - container.offsetLeft,
        behavior: 'smooth',
      });
    }
  };

  const handleCarouselScroll = () => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const cards = container.querySelectorAll<HTMLElement>('[data-preview-card]');
    if (!cards.length) return;
    const scrollLeft = container.scrollLeft;
    let closestIdx = 0;
    let closestDistance = Number.POSITIVE_INFINITY;
    cards.forEach((card, idx) => {
      const distance = Math.abs(card.offsetLeft - container.offsetLeft - scrollLeft);
      if (distance < closestDistance) {
        closestDistance = distance;
        closestIdx = idx;
      }
    });
    setActiveSlideIndex(closestIdx);
  };

  return (
    <section
      id="inside-preview"
      className="scroll-mt-16 py-16 sm:py-24 bg-white border-b border-[#E4D7F0]/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-widest uppercase text-[#4A0E78] mb-3">
              Interactive Interior Preview
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#1C1726] leading-tight mb-3">
              Take a Guided Look Inside the Logbook
            </h2>
            <p className="text-base text-[#534A63] leading-relaxed">
              Swipe or scroll through all seven core sections of{' '}
              <strong className="text-[#1C1726]">MY YEAR IN VIEW LOGBOOK</strong>. Tap any preview
              to enlarge its structure, or inspect the official product showcase spread.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setShowOfficialShowcaseModal(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#4A0E78] bg-[#F4EEF9] hover:bg-[#E4D7F0]/70 border border-[#D8C7EB] rounded-lg transition-colors min-h-[44px]"
            >
              <Eye className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>View Official Interior Spread</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollToSlide(activeSlideIndex - 1)}
                disabled={activeSlideIndex === 0}
                aria-label="Previous interior preview"
                className="w-11 h-11 rounded-lg border border-[#D8C7EB] bg-white hover:bg-[#F4EEF9] disabled:opacity-40 flex items-center justify-center text-[#4A0E78] transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollToSlide(activeSlideIndex + 1)}
                disabled={activeSlideIndex === INTERIOR_PAGE_PREVIEWS.length - 1}
                aria-label="Next interior preview"
                className="w-11 h-11 rounded-lg border border-[#D8C7EB] bg-white hover:bg-[#F4EEF9] disabled:opacity-40 flex items-center justify-center text-[#4A0E78] transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Section Quick-Jump Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6">
          {INTERIOR_PAGE_PREVIEWS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToSlide(idx)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors min-h-[38px] ${
                activeSlideIndex === idx
                  ? 'bg-[#4A0E78] text-white'
                  : 'bg-[#FAF8FC] text-[#534A63] border border-[#E4D7F0] hover:text-[#4A0E78]'
              }`}
            >
              {item.number}. {item.title}
            </button>
          ))}
        </div>

        {/* Horizontal Swipeable Carousel */}
        <div
          ref={scrollContainerRef}
          onScroll={handleCarouselScroll}
          className="relative flex gap-5 sm:gap-6 overflow-x-auto snap-x snap-mandatory pb-4 scroll-smooth"
        >
          {INTERIOR_PAGE_PREVIEWS.map((preview) => (
            <motion.article
              key={preview.id}
              data-preview-card
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2 }}
              className="snap-start shrink-0 w-[86%] sm:w-[46%] lg:w-[32%] bg-[#FAF8FC] rounded-2xl border border-[#E4D7F0] p-4 sm:p-5 flex flex-col justify-between"
            >
              <div>
                <button
                  type="button"
                  onClick={() => setSelectedPreview(preview)}
                  className="w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A0E78] rounded-xl cursor-zoom-in"
                >
                  <PlaceholderPageGraphic preview={preview} compact />
                </button>

                <div className="mt-4">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#534A63] mb-1">
                    <span className="font-bold text-[#4A0E78] tabular-nums">
                      Section {preview.number}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>Click page to enlarge</span>
                  </div>
                  <h3 className="font-editorial text-lg font-bold text-[#1C1726] mb-2">
                    {preview.title}
                  </h3>
                  <p className="text-sm text-[#534A63] leading-relaxed mb-3">
                    {preview.description}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-[#E4D7F0]">
                <p className="text-xs sm:text-sm font-medium text-[#1C1726] leading-snug">
                  {preview.practicalBenefit}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Transparency Note regarding Placeholder Labels */}
        <p className="mt-4 text-xs text-[#534A63]">
          Note: The seven section layouts above are clearly labelled visual placeholders
          illustrating each page&apos;s structure and prompts. Open &ldquo;View Official Interior
          Spread&rdquo; above to see the published showcase preview of the interior pages.
        </p>
      </div>

      {/* Enlarge Page Preview Lightbox Modal */}
      {selectedPreview && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="preview-modal-title"
          className="fixed inset-0 z-50 bg-[#1C1726]/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedPreview(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-5 sm:p-8 shadow-2xl border border-[#E4D7F0]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#4A0E78] mb-1">
                  Interior Preview · {selectedPreview.number} of 07
                </p>
                <h3 id="preview-modal-title" className="font-editorial text-2xl font-bold text-[#1C1726]">
                  {selectedPreview.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPreview(null)}
                aria-label="Close preview modal"
                className="w-10 h-10 rounded-lg bg-[#F4EEF9] text-[#4A0E78] hover:bg-[#E4D7F0] flex items-center justify-center shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <PlaceholderPageGraphic preview={selectedPreview} />

            <div className="mt-5 space-y-2">
              <p className="text-sm sm:text-base text-[#534A63] leading-relaxed">
                {selectedPreview.description}
              </p>
              <p className="text-sm sm:text-base font-semibold text-[#4A0E78]">
                {selectedPreview.practicalBenefit}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Official Uploaded Showcase Image Lightbox Modal */}
      {showOfficialShowcaseModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="official-spread-title"
          className="fixed inset-0 z-50 bg-[#1C1726]/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setShowOfficialShowcaseModal(false)}
        >
          <div
            className="bg-white rounded-2xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-5 sm:p-6 shadow-2xl border border-[#E4D7F0]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#4A0E78]">
                  Published Product Showcase
                </p>
                <h3 id="official-spread-title" className="font-editorial text-xl font-bold text-[#1C1726]">
                  Official Cover &amp; Interior Page Spread
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowOfficialShowcaseModal(false)}
                aria-label="Close official showcase modal"
                className="w-10 h-10 rounded-lg bg-[#F4EEF9] text-[#4A0E78] hover:bg-[#E4D7F0] flex items-center justify-center shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {!showcaseModalImageError ? (
              <img
                src={PRODUCT_IDENTITY.showcaseImage}
                alt="Official MY YEAR IN VIEW LOGBOOK showcase featuring My Goals, Monthly Planning, Weekly Planning, Gratitude & Reflection, and My Little Wins"
                referrerPolicy="no-referrer"
                onError={() => setShowcaseModalImageError(true)}
                className="w-full h-auto rounded-xl border border-[#E4D7F0]"
              />
            ) : (
              <div className="aspect-[4/5] bg-[#F4EEF9] rounded-xl border border-[#E4D7F0] flex flex-col items-center justify-center p-8 text-center">
                <BookOpen className="w-12 h-12 text-[#4A0E78] mb-3" />
                <p className="font-editorial text-xl font-bold text-[#4A0E78]">
                  {PRODUCT_IDENTITY.name}
                </p>
                <p className="text-sm text-[#534A63] mt-2">
                  The showcase preview image could not be loaded.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
