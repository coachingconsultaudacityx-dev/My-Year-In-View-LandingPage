import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, useScroll, useSpring } from 'motion/react';
import { PRODUCT_IDENTITY, SELAR_CHECKOUT_URL } from '../config/checkout';

const NAV_LINKS = [
  { label: 'The Story', href: '#the-story' },
  { label: 'How It Works', href: '#solution-journey' },
  { label: 'Inside', href: '#inside-preview' },
  { label: "Who It's For", href: '#who-its-for' },
  { label: 'FAQ', href: '#faq' },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-[#E4D7F0]">
      {/* Scroll progress indicator */}
      <motion.div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#4A0E78] via-[#642198] to-[#E8A817] origin-left"
        style={{ scaleX }}
      />

      {/* 3-Zone Top Bar Contract */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-12 md:h-16 flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="font-editorial text-sm sm:text-base font-bold tracking-tight text-[#4A0E78] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4A0E78]"
        >
          {PRODUCT_IDENTITY.brand}
        </a>

        {/* Zone 2: Concise single-line nav links (Desktop) */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#534A63]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-[#4A0E78] transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#4A0E78] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4A0E78]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={SELAR_CHECKOUT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-3.5 py-2 md:px-5 md:py-2.5 text-xs md:text-sm font-semibold text-[#1C1726] bg-[#F4BD33] hover:bg-[#E8A817] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A0E78]"
          >
            Get Logbook – {PRODUCT_IDENTITY.priceDisplay}
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#4A0E78] hover:bg-[#F4EEF9] transition-colors focus-visible:outline-2 focus-visible:outline-[#4A0E78]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden bg-white border-t border-[#E4D7F0] px-4 py-3"
        >
          <ul className="flex flex-col divide-y divide-[#F4EEF9]">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={handleNavClick}
                  className="block py-3 text-sm font-medium text-[#1C1726] hover:text-[#4A0E78] transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
