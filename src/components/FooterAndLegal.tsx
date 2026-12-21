import { useEffect, useState } from 'react';
import { ArrowUpRight, Mail, X } from 'lucide-react';
import { motion, useMotionValueEvent, useScroll } from 'motion/react';
import { PRODUCT_IDENTITY, SELAR_CHECKOUT_URL } from '../config/checkout';

type LegalModalType = 'privacy' | 'terms' | 'support' | null;

export function FooterAndLegal() {
  const [modalType, setModalType] = useState<LegalModalType>(null);
  const [showStickyBar, setShowStickyBar] = useState(false);

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, 'change', (latest) => {
    setShowStickyBar(latest > 560);
  });

  useEffect(() => {
    if (!modalType) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setModalType(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [modalType]);

  return (
    <>
      {/* PART 20: BRAND FOOTER */}
      <footer className="bg-[#1C1726] text-white/85 pt-14 pb-24 md:pb-14 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/10">
            {/* Brand Identity */}
            <div className="md:col-span-6">
              <p className="font-editorial text-xl font-bold text-white mb-2">
                {PRODUCT_IDENTITY.brand}
              </p>
              <p className="text-sm text-[#F4BD33] font-medium mb-3">
                {PRODUCT_IDENTITY.positioning}
              </p>
              <p className="text-sm text-white/70 max-w-md leading-relaxed">
                {PRODUCT_IDENTITY.name} — {PRODUCT_IDENTITY.subtitle}
              </p>
            </div>

            {/* Contact & Support */}
            <div className="md:col-span-3 space-y-2.5 text-sm">
              <p className="text-xs font-bold uppercase tracking-wider text-white/50 mb-3">
                Contact &amp; Support
              </p>
              <a
                href={`mailto:${PRODUCT_IDENTITY.contactEmail}`}
                className="flex items-center gap-2 text-white/85 hover:text-[#F4BD33] transition-colors break-all"
              >
                <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{PRODUCT_IDENTITY.contactEmail}</span>
              </a>
              <button
                type="button"
                onClick={() => setModalType('support')}
                className="block text-left text-white/80 hover:text-[#F4BD33] transition-colors"
              >
                Customer Support
              </button>
            </div>

            {/* Legal & Checkout */}
            <div className="md:col-span-3 space-y-2.5 text-sm">
              <p className="text-xs font-bold uppercase tracking-wider text-white/50 mb-3">
                Information
              </p>
              <button
                type="button"
                onClick={() => setModalType('privacy')}
                className="block text-left text-white/80 hover:text-[#F4BD33] transition-colors"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setModalType('terms')}
                className="block text-left text-white/80 hover:text-[#F4BD33] transition-colors"
              >
                Terms and Conditions
              </button>
              <a
                href={SELAR_CHECKOUT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#F4BD33] hover:underline font-semibold pt-1"
              >
                <span>Selar Quick Checkout</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-white/55">
            <p>
              &copy; {new Date().getFullYear()} {PRODUCT_IDENTITY.brand}. All rights reserved.
            </p>
            <p>Secure payment &amp; digital delivery processed via Selar.</p>
          </div>
        </div>
      </footer>

      {/* STICKY MOBILE PURCHASE CTA (Compact <= 56px to respect 15% mobile sticky cap) */}
      {showStickyBar && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#D8C7EB] px-4 py-2 shadow-[0_-8px_24px_rgba(28,23,38,0.1)]"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs font-bold text-[#4A0E78] truncate">
                {PRODUCT_IDENTITY.name}
              </p>
              <p className="text-xs font-semibold text-[#1C1726] tabular-nums">
                {PRODUCT_IDENTITY.priceLabel} · Digital PDF
              </p>
            </div>
            <a
              href={SELAR_CHECKOUT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-bold text-[#1C1726] bg-[#F4BD33] hover:bg-[#E8A817] rounded-lg shrink-0 whitespace-nowrap min-h-[40px]"
            >
              <span>GET LOGBOOK – {PRODUCT_IDENTITY.priceDisplay}</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </motion.div>
      )}

      {/* Legal / Customer Support Modal */}
      {modalType && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          className="fixed inset-0 z-50 bg-[#1C1726]/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setModalType(null)}
        >
          <div
            className="bg-white text-[#1C1726] rounded-2xl max-w-lg w-full max-h-[85vh] overflow-y-auto p-6 sm:p-7 shadow-2xl border border-[#E4D7F0]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-4 pb-3 border-b border-[#E4D7F0]">
              <h3 id="legal-modal-title" className="font-editorial text-xl font-bold text-[#4A0E78]">
                {modalType === 'privacy' && 'Privacy Policy'}
                {modalType === 'terms' && 'Terms and Conditions'}
                {modalType === 'support' && 'Customer Support'}
              </h3>
              <button
                type="button"
                onClick={() => setModalType(null)}
                aria-label="Close dialog"
                className="w-9 h-9 rounded-lg bg-[#F4EEF9] text-[#4A0E78] flex items-center justify-center shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {modalType === 'support' && (
              <div className="space-y-3 text-sm text-[#534A63] leading-relaxed">
                <p>
                  Need help accessing your digital download or have a question about{' '}
                  <strong className="text-[#1C1726]">{PRODUCT_IDENTITY.name}</strong>?
                </p>
                <p>
                  First, please check the inbox and spam/promotions folders of the email address you
                  entered during checkout on Selar.
                </p>
                <p>
                  For further assistance, contact {PRODUCT_IDENTITY.brand} at{' '}
                  <a
                    href={`mailto:${PRODUCT_IDENTITY.contactEmail}`}
                    className="font-semibold text-[#4A0E78] underline"
                  >
                    {PRODUCT_IDENTITY.contactEmail}
                  </a>
                  .
                </p>
              </div>
            )}

            {modalType === 'privacy' && (
              <div className="space-y-3 text-sm text-[#534A63] leading-relaxed">
                <p>
                  This landing page does not collect payment details, store personal profiles, or
                  save your interactive selections.
                </p>
                <p>
                  All purchases, payment processing, and digital product email deliveries are
                  handled directly by Selar under Selar&apos;s checkout privacy and security
                  standards.
                </p>
                <p>
                  For privacy inquiries regarding {PRODUCT_IDENTITY.brand}, email{' '}
                  <a
                    href={`mailto:${PRODUCT_IDENTITY.contactEmail}`}
                    className="font-semibold text-[#4A0E78] underline"
                  >
                    {PRODUCT_IDENTITY.contactEmail}
                  </a>
                  .
                </p>
              </div>
            )}

            {modalType === 'terms' && (
              <div className="space-y-3 text-sm text-[#534A63] leading-relaxed">
                <p>
                  <strong className="text-[#1C1726]">{PRODUCT_IDENTITY.name}</strong> is a digital
                  downloadable personal planning and reflection product published by{' '}
                  {PRODUCT_IDENTITY.brand}.
                </p>
                <p>
                  Your purchase grants a personal, non-transferable license to download, view, and
                  print copies for your individual personal use. Redistribution, resale, or
                  commercial sharing of the digital files is not permitted.
                </p>
                <p>
                  This product is a planning and reflection tool designed to support personal
                  organisation and self-awareness; individual outcomes depend on personal effort and
                  consistent use.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
