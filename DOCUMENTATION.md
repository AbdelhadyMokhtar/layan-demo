# Layan Salon & Spa Template: Documentation

Arabic-first (RTL) and English (LTR) website template for beauty salons and spas.
Plain HTML, CSS and JavaScript. No build step, no framework, no database.

## What is included

| Page | File |
|---|---|
| Home | `index.html` |
| Services with price list | `services.html` |
| Single service (any service, `service.html?id=keratin`) | `service.html` |
| Team | `team.html` |
| Gallery with lightbox | `gallery.html` |
| Offers | `offers.html` |
| Contact, hours, map, FAQ, booking | `contact.html` |

Other files: `content/ar.json`, `content/en.json` (all text), `assets/js/config.js` (settings), `assets/css/style.css`, `assets/js/app.js`, `assets/js/art.js` (illustrations), `assets/fonts/`, `favicon.svg`, `LICENSE.txt`.

## 1. Preview it locally

The pages load their text from the JSON files, so they must be opened through a web server. Double-clicking `index.html` will not work in most browsers.

- Python: open a terminal in the folder and run `python3 -m http.server 8000`, then open http://localhost:8000
- Node: `npx serve`
- VS Code: the "Live Server" extension.

## 2. Set up your salon (10 minutes)

1. Open `assets/js/config.js` and set:
   - `whatsapp`: your number in international format, digits only. Example for Egypt: `201001234567`.
   - `phone`, `email`, `timezone`.
   - `hours`: opening hours by weekday (0 = Sunday ... 6 = Saturday). Use `null` for a closed day. These hours drive the booking form, the "open now" badge and the hours table on the contact page.
   - `map`: latitude and longitude. Right-click your place in Google Maps and copy the numbers.
   - `social`: your social links.
   - `preset`: `rose`, `sage`, `lavender` or `noir`.
   - `showPresetSwitcher`: set to `false` before going live, so visitors do not see the colour dots in the footer.
2. Edit text in `content/ar.json` and `content/en.json`. Keep both files in the same structure. See section 4.
3. Upload the whole folder to any static host (Netlify, Cloudflare Pages, GitHub Pages, shared hosting).

## 3. Languages and RTL

- Arabic is the default. Change `defaultLang` in `config.js` to `"en"` to start in English.
- Visitors switch language with the button in the header. The choice is remembered. You can also link directly with `?lang=en` or `?lang=ar`.
- The page sets `<html lang>` and `dir` for each language. The CSS uses logical properties (`margin-inline`, `inset-inline-start`, and similar), so one stylesheet serves both directions. Do not add `left` or `right` rules. Use the logical versions.
- Fonts: Tajawal for Arabic and body text, Cormorant Garamond for English headings. Both are self-hosted and subset to Arabic and Latin, so there are no calls to Google Fonts.
- Numbers use Western digits (0123). To show Arabic-Indic digits (٠١٢٣) set `numerals: "arab"` in `config.js`.

## 4. Editing content

Each JSON file has these groups: `brand`, `nav`, `pages` (page title and description for SEO), `home`, `services`, `team`, `gallery`, `offers`, `contact`, `booking`, `footer`, `common`.

**Add or edit a service** (in `services.items`, in both languages):

```json
{ "id": "haircut", "cat": "hair", "name": "Cut & styling", "desc": "Short line for cards",
  "long": "Longer text for the service page", "duration": 60, "price": 250,
  "includes": ["Item one", "Item two"] }
```
- `id` must be the same in both languages and unique. It is used in links and in the team list.
- `cat` must match an id in `services.categories`.
- `duration` is in minutes, `price` is a number. The currency label is `meta.currency`.

**Team members** (`team.members`): each has `services`, a list of service ids. The booking form only offers a stylist for services she does, and the service page lists her. `avatar` picks the illustrated portrait: `style` (`long`, `bob`, `bun`, `short`, `hijab`), `skin` (0 to 4), `hair` (0 to 4), `v` (colour rotation 0 to 3).

**Offers** (`offers.items`): the WhatsApp button sends a message with the offer title.

**Gallery** (`gallery.items`): `art` is one of `arch, bloom, bottles, stones, leaves, mirror, waves, candle, scissors, lotus`. See section 6 to use real photos.

**Opening hours text** on the contact page: `contact.hours` is shown in the floating hours panel. The weekly table is built from `config.js`. Keep both consistent.

## 5. How booking works

The form asks for service, specialist, date, time and name. Only open days and open hours can be chosen, and past slots for today are hidden. Pressing the button opens WhatsApp with a ready message such as:

> Hello Layan Salon & Spa, I would like to book an appointment:
> • Service: Manicure (180 EGP)
> • Specialist: Nour
> • Date: Tuesday, December 1, 2026
> • Time: 11:00 AM
> • Name: Sara

The message text is in `booking.message` in each JSON file. Placeholders are `{brand} {service} {stylist} {date} {time} {name}`.

The site stores nothing. The salon sees the request only in WhatsApp and confirms the slot by replying. The template does not check whether a slot is already taken. If you need real-time availability, you need a booking system on top.

Links that pre-fill the form: `contact.html?service=bridal&stylist=dina#book`.

## 6. Replace the illustrations with photos

The artwork is generated in `assets/js/art.js`. To use photos on the gallery page, change the gallery item markup in `assets/js/app.js` (function `PAGES.gallery`, the `<div class="ph">` line) to an `<img src="assets/img/photo.jpg" alt="..." loading="lazy" width="800" height="600">`. Use WebP or compressed JPG under 150 KB each to keep the speed score high.

## 7. Colours

Four presets are defined at the top of `assets/css/style.css`. To make your own, copy a block such as `[data-preset="rose"]`, rename it, change the variables (`--accent`, `--bg`, `--soft`, `--a1` to `--a4` for the artwork) and set `preset` in `config.js`. Check that text on `--accent` keeps enough contrast (WCAG AA, 4.5:1).

## 8. Performance and SEO

Tested with Lighthouse mobile defaults on a local server: Performance 99-100 on every page, Accessibility 100, Best Practices 100, SEO 100. Tips: serve over HTTPS with gzip or Brotli, add long cache headers for `/assets`, and keep photos small.

Titles and descriptions come from `pages` in the JSON files. Search engines that do not run JavaScript will not see page text, because content is rendered in the browser. Google does run it. If you need static HTML for every page, copy the rendered text into the pages yourself.

## 9. Browser support

Current Chrome, Edge, Safari and Firefox. It uses `<dialog>`, CSS logical properties and `color-mix()`.

## 10. License

See `LICENSE.txt`. Single site or unlimited client sites, depending on what you bought. No resale of the template.
