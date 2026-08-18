/**
 * Lusoi Gardens — Home page promo popup modal configuration.
 *
 * Edit the values below to change the popup's content, links, or active dates.
 * No other file needs to change to update copy or scheduling.
 *
 * DATE FORMAT: use 'YYYY-MM-DD' (e.g. '2026-12-01'). Dates are evaluated in UTC.
 * startDate becomes active at 00:00 UTC that day; endDate remains active through
 * 23:59:59 UTC that day (i.e. endDate is inclusive — the whole day counts).
 */
export interface PromoModalConfig {
  /** Master kill-switch. Set to false to hide the popup instantly regardless of dates. */
  enabled: boolean;

  /** First day the popup is allowed to show, 'YYYY-MM-DD'. */
  startDate: string;

  /** Last day the popup is allowed to show (inclusive), 'YYYY-MM-DD'. */
  endDate: string;

  /** Small eyebrow/badge label above the title, e.g. "Special Holiday Offer". */
  badge: string;

  /** Main heading. */
  title: string;

  /** One or two sentence description of the offer. */
  body: string;

  /** Headline price, e.g. "Ksh 10,000 / Night (BB)". */
  price: string;

  /** Rate-type / room-type line under the price, e.g. "Bed & Breakfast | Single Room". */
  rateType: string;

  /** Bullet list of amenities/features included. Add/remove lines freely. */
  amenities: string[];

  whatsapp: {
    /** International format, digits only, no +, no spaces, e.g. "254797590865". */
    phone: string;
    /** Prefilled message text sent when the guest taps "WhatsApp to Book". Plain text — do not URL-encode here, the component does that. */
    message: string;
  };

  email: {
    /** Reservations email address. */
    address: string;
    /** Prefilled email subject line. */
    subject: string;
    /** Prefilled email body text. Plain text — do not URL-encode here. */
    body: string;
  };
}

export const promoModalConfig: PromoModalConfig = {
  enabled: true,

  // Placeholder window — replace with the real campaign dates.
  startDate: '2026-08-18',
  endDate: '2026-09-18',

  badge: 'Special Holiday Offer',
  title: 'Cozy Up at Lusoi Gardens',
  body: 'Enjoy a peaceful getaway in our spacious suite featuring a private lounge, fully equipped kitchenette, and fireplace.',
  price: 'Ksh 10,000 / Night (BB)',
  rateType: 'Bed & Breakfast | Single Room',

  amenities: ['Private lounge', 'Fully equipped kitchenette', 'Fireplace'],

  whatsapp: {
    phone: '254797590865',
    message: "Hi Lusoi Gardens, I'd like to book the Ksh 10,000/night Bed & Breakfast special offer.",
  },

  email: {
    address: 'reservations@lusoigardens.com',
    subject: 'Booking Enquiry — Ksh 10,000 BB Special Offer',
    body: "Hi Lusoi Gardens team,\n\nI'd like to enquire about the Ksh 10,000/night Bed & Breakfast special offer.\n\nThank you.",
  },
};
