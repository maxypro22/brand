# NMJ — Luxury Watches, Perfume & Accessories

A luxury e-commerce storefront for **NMJ**, built with **Next.js (App Router)**, **React**, and **Tailwind CSS**.

Cinematic full-screen video hero, animated product carousels, scroll-reveal sections, and
responsive product listing pages.

## Tech stack

- [Next.js 14](https://nextjs.org/) (App Router)
- React 18
- Tailwind CSS 3
- [Swiper](https://swiperjs.com/) for product carousels
- IntersectionObserver-based scroll reveals
- Inline SVG product renders (watches & perfume packaging)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command         | Description                        |
| --------------- | ---------------------------------- |
| `npm run dev`   | Start the dev server               |
| `npm run build` | Production build                   |
| `npm run start` | Serve the production build locally |

## Project structure

```
app/
  layout.jsx            Root layout, fonts, metadata
  globals.css           Tailwind directives + custom CSS
  page.jsx              Homepage (all sections)
  men-watches/page.jsx  Watches listing page
  perfumes/page.jsx     Perfumes listing page
components/             Navbar, Hero, carousels, sections, Footer, SVG renderers
lib/
  data.js               Product & content data
  svg.js                Inline SVG builders (watch + perfume)
public/
  hero.mp4              Hero background video
```

## Deploy on Vercel

1. Push this repo to GitHub.
2. In [Vercel](https://vercel.com/new), **Import** the repository.
3. Framework preset is auto-detected as **Next.js** — no configuration or environment
   variables required.
4. Click **Deploy**.

## Notes

- Product imagery uses inline SVG placeholders; swap in real photography as needed.
- Fonts (Playfair Display, Jost, Amiri) load from Google Fonts.
"# brand" 
