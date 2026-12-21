/**
 * SELAR CHECKOUT CONFIGURATION
 * ----------------------------
 * Update SELAR_CHECKOUT_URL below to point all purchase buttons across
 * the landing page to your live Selar Quick Checkout URL.
 *
 * Initial placeholder format requested: PASTE_MY_SELLAR_QUICK_CHECKOUT_LINK_HERE
 * Supplied live checkout link:
 */
export const SELAR_CHECKOUT_URL =
  'https://selar.com/my-year-in-view?quickcheckout=1';

export const PRODUCT_IDENTITY = {
  name: 'MY YEAR IN VIEW LOGBOOK',
  subtitle:
    "A little space to plan your days, keep track of your goals, and remember how far you've come.",
  brand: 'AUDACITYX COACHING CONSULT',
  positioning: 'A Premier Hub for Radical Total Life Transformation.',
  priceDisplay: '$5',
  priceLabel: 'JUST $5',
  coverImage: `${import.meta.env.BASE_URL}assets/aistudio/file_00000000c67881f481925067d204ff57_eb391ced.png`,
  showcaseImage: `${import.meta.env.BASE_URL}assets/aistudio/file_000000005cbc81f487666d7028b8696f_fd714d2e.png`,
  contactEmail: 'coachingconsult.audacityx@gmail.com',
} as const;
