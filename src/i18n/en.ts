import type { Dictionary } from './id';

/** Terjemahan Bahasa Inggris (disiapkan untuk pengembangan berikutnya). */
export const en: Dictionary = {
  nav: {
    home: 'Home', services: 'Services', properties: 'Properties', features: 'Features',
    about: 'About Us', contact: 'Contact', getStarted: 'Get Started', openMenu: 'Open menu', closeMenu: 'Close menu',
  },
  common: {
    viewDetails: 'View Details', learnMore: 'Learn More', loading: 'Loading…', loadMore: 'Load more', retry: 'Try again',
    previous: 'Previous', next: 'Next', demo: 'DEMO', listings: 'listings', search: 'Search', reset: 'Reset filters',
  },
  status: { available: 'Available', sold: 'Sold', rented: 'Rented' },
  period: { sale: '', month: '/month', year: '/year' },
  form: {
    fullName: 'Full Name', email: 'Email Address', phone: 'Phone Number', interested: 'Interested Property',
    interestedNone: 'None / general question', message: 'Message', send: 'Send Now', sending: 'Sending…',
    success: 'Thank you! We have received your message and will contact you soon.',
    failed: 'Your message could not be sent. Please try again shortly.',
    backendMissing: 'The form cannot save data yet because the database is not configured.',
  },
  search: { placeholder: 'Search property name or location…', allTypes: 'All types' },
};
