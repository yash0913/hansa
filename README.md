# HANSA BANQUETS — local website

Premium responsive Next.js website for HANSA BANQUETS, Thane, built from the supplied `HANSA.pdf` brochure and all three original venue videos.

## Run locally

```powershell
cd C:\Users\yasha\Downloads\hansa\site
npm.cmd install
npm.cmd run dev
```

Open `http://localhost:3000`.

## Build

```powershell
npm.cmd run build
npm.cmd start
```

## Source audit

- `HANSA.pdf` was read page-by-page (7 pages) and its package prices, hall rentals, timings, menu categories, live-counter charges, booking/cancellation terms and refundable deposit rules were transcribed into the page.
- The supplied `y.mp4` (about 37.9s), `WhatsApp Video 2026-11-28 at 12.37.03 PM.mp4` (about 24.3s) and `WhatsApp Video 2026-11-28 at 12.37.03 PM (1).mp4` (about 37.6s) were inspected and are used directly in the gallery.
- Representative inspected frames are in `public/assets/posters/`; original videos are in `public/assets/videos/`.

## Included interactions

- Responsive navigation with smooth section anchors.
- Package comparison tabs for Silver, Golden, Diamond and Platinum.
- Expandable menu categories with brochure-sourced dishes.
- Gallery filters, image lightbox and video playback.
- Enquiry form validation and personalized WhatsApp message generation.
- Click-to-call links, WhatsApp CTA and Google Maps directions.
- SEO metadata and accessible labels/controls.
