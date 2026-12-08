/* ======================= EDIT THESE =======================
   Site settings. Values that change per deployment (backend address, keys, WhatsApp number)
   come from environment variables; see .env.example.
   ========================================================== */
export const CONFIG = {
  brandName: 'Next-generation commerce',
  brandShort: 'NGC',
  tagline: 'Modern multi-vendor marketplace for everyday essentials and standout finds.',

  // Which page "/" shows: 'store' (the shop) or 'coming-soon' (the countdown page)
  mode: process.env.NEXT_PUBLIC_SITE_MODE || 'store',

  // Orders above this amount (INR) ship free; 0 = standard delivery is free on every order.
  freeShippingAbove: 0,

  // Shown in the footer
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'hello@nextgencommerce.com',

  // Launch date & time (IST) for the coming-soon countdown
  launchDate: '2026-12-31T00:00:00+05:30',

  // Where "Notify me" / newsletter posts JSON { email, source, page }. Formspree or your own API.
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT || '',

  // WhatsApp number with country code, no + or spaces, e.g. '919876543210'
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP || '',

  // Instagram handle only
  instagram: process.env.NEXT_PUBLIC_INSTAGRAM || '',

  // The vendor panel (sellers sign up and manage products there)
  vendorPanelUrl: (process.env.NEXT_PUBLIC_VENDOR_PANEL_URL || 'http://localhost:9000/seller').replace(/\/$/, ''),

  // Public address of this site, used for SEO tags and the sitemap
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, ''),

  // Default marketplace pillars / highlights shown when catalog categories are sparse
  defaultCategories: [
    { handle: 'fashion', name: 'Fashion & Apparel', line: 'Clothing, footwear & everyday style' },
    { handle: 'electronics', name: 'Electronics', line: 'Audio, gadgets & smart accessories' },
    { handle: 'home-living', name: 'Home & Living', line: 'Decor, kitchenware & essentials' },
    { handle: 'beauty-care', name: 'Beauty & Care', line: 'Skincare, grooming & wellness' },
    { handle: 'accessories', name: 'Accessories', line: 'Bags, watches & everyday carry' },
  ],
};
/* ========================================================== */

export const formatINR = (n) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(Number(n) || 0);

/* A variant's size/option worth showing in the bag and orders. Generic placeholders are hidden. */
export const sizeLabel = (title) =>
  title && !/^(free size|default( variant| option)?)$/i.test(String(title).trim()) ? title : null;

/* Shown for a product whose vendor has not added a photo yet. */
export const NO_PHOTO = '/assets/no-photo.svg';

export const INDIAN_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa', 'Gujarat', 'Haryana',
  'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
  'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana',
  'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal', 'Andaman and Nicobar Islands', 'Chandigarh',
  'Dadra and Nagar Haveli and Daman and Diu', 'Delhi', 'Jammu and Kashmir', 'Ladakh', 'Lakshadweep', 'Puducherry',
];
