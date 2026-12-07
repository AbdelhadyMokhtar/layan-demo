/* ===== Layan Salon & Spa template: site settings =====
   Change the values below. All visible text lives in content/ar.json and content/en.json. */
window.SALON_CONFIG = {
  defaultLang: "ar",            // "ar" or "en"
  preset: "rose",               // rose | sage | lavender | noir
  showPresetSwitcher: true,     // set false on a live client site
  whatsapp: "201159722749",     // international format, digits only (no + or spaces)
  phone: "+20 115 972 2749",    // shown on the contact page and used for tel: links
  email: "hello@example.com",
  timezone: "Africa/Cairo",     // used for the "open now" badge
  numerals: "latn",             // "latn" = 0123 or "arab" = ٠١٢٣
  slotMinutes: 60,              // length of one booking slot
  // Opening hours by weekday: 0 = Sunday ... 6 = Saturday. [open, close] in 24h, or null for closed.
  hours: { 0: [10, 22], 1: [10, 22], 2: [10, 22], 3: [10, 22], 4: [10, 22], 5: [14, 22], 6: [10, 22] },
  map: { lat: 30.0626, lng: 31.2197 },   // pin for the map and the directions link
  social: { instagram: "https://instagram.com/", facebook: "https://facebook.com/", tiktok: "https://tiktok.com/" }
};
