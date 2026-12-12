/**
 * Site-wide settings. Everything still to be confirmed is `null`; while it is null
 * the site shows a dashed [placeholder] instead. See README → "Placeholders".
 */
export const site = {
  name: 'Trust Mandate Africa',
  url: 'https://trustmandateafrica.org',
  tagline: 'Making AI trustworthy, one hard conversation at a time.',
  description:
    'Trust Mandate Africa brings regulators, technology companies, researchers and communities into the same room, in person and online, to agree what fair, safe and rights-respecting AI should look like.',
  locale: 'en_GB',

  /** Registered details: fill only once confirmed. Also feeds Organization JSON-LD. */
  legalName: null as string | null,          // e.g. 'Trust Mandate Africa Ltd/Gte'
  registrationNumber: null as string | null, // CAC registration number
  foundingYear: null as string | null,
  copyrightYear: null as string | null,      // footer © [year]
  email: null as string | null,              // general contact
  donationsEmail: null as string | null,     // [donations@domain]
  address: null as string | null,
  sameAs: [] as string[],                    // social profile URLs
};

/** Form endpoints: set a URL (Formspree, Basin, your API…) to connect a form. Empty = "not connected yet". */
export const forms = {
  newsletter: '',
  partner: '',
  contact: '',
};

type Field = { label: string; value: string | null; placeholder: string };
export type BankAccount = { id: string; title: string; code: string; currency: string; fields: Field[] };

/**
 * Donate page. Keep `live: false` until the organisation is registered and has a bank
 * account in its own name. While false, the "Not live yet" notices show.
 * Each Copy button stays disabled until its field has a real `value`.
 */
export const donate = {
  live: false,
  largeGiftThreshold: null as string | null, // [amount]
  accounts: [
    {
      id: 'ngn', title: 'Local account', code: 'NGN', currency: 'Nigerian naira (NGN)',
      fields: [
        { label: 'Account name', value: null, placeholder: '[Registered name of the organisation]' },
        { label: 'Bank', value: null, placeholder: '[Bank name]' },
        { label: 'Account number', value: null, placeholder: '[10-digit NUBAN]' },
        { label: 'Reference', value: null, placeholder: '[Your name] + Gift' },
      ],
    },
    {
      id: 'usd', title: 'International account', code: 'USD', currency: 'US dollars (USD)',
      fields: [
        { label: 'Account name', value: null, placeholder: '[Registered name of the organisation]' },
        { label: 'Bank', value: null, placeholder: '[Bank name]' },
        { label: 'Bank address', value: null, placeholder: '[Bank address]' },
        { label: 'Account number / IBAN', value: null, placeholder: '[Account number or IBAN]' },
        { label: 'SWIFT / BIC', value: null, placeholder: '[SWIFT code]' },
        { label: 'Intermediary bank', value: null, placeholder: '[If your bank requires one]' },
        { label: 'Reference', value: null, placeholder: '[Your name] + Gift' },
      ],
    },
    {
      id: 'gbp-eur', title: 'International account', code: 'GBP / EUR', currency: 'Pounds or euros (add if you open one)',
      fields: [
        { label: 'Account name', value: null, placeholder: '[Registered name of the organisation]' },
        { label: 'Bank', value: null, placeholder: '[Bank name]' },
        { label: 'Account number / IBAN', value: null, placeholder: '[IBAN]' },
        { label: 'SWIFT / BIC', value: null, placeholder: '[SWIFT code]' },
        { label: 'Reference', value: null, placeholder: '[Your name] + Gift' },
      ],
    },
  ] as BankAccount[],
};

export const nav = [
  { href: '/programs', label: 'Programs' },
  { href: '/events', label: 'Events' },
  { href: '/insights', label: 'Insights' },
  { href: '/fellowships', label: 'Fellowships' },
  { href: '/about', label: 'About' },
  { href: '/get-involved', label: 'Get involved' },
];

export const footerNav = [
  { title: 'Programs', links: [
    { href: '/programs#areas', label: 'Areas of work' },
    { href: '/programs#library', label: 'Program library' },
    { href: '/events', label: 'Events' },
    { href: '/insights', label: 'Insights' },
  ] },
  { title: 'Get involved', links: [
    { href: '/partner', label: 'Speak and partner' },
    { href: '/fellowships', label: 'Fellowships' },
    { href: '/get-involved#volunteer', label: 'Volunteer' },
    { href: '/donate', label: 'Donate' },
  ] },
  { title: 'About', links: [
    { href: '/about', label: 'Our story' },
    { href: '/governance', label: 'Governance and transparency' },
    { href: '/contact', label: 'Contact' },
  ] },
];
