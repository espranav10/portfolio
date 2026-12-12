# Pranav ES — Portfolio

**Live Site:** [https://pranav-es.cv/](https://pranav-es.cv/)

Interactive developer portfolio showcasing **9 live web applications** across AI grading, QR restaurant ordering, Cash-on-Delivery e-commerce, fleet rentals, real estate listings, wellness/pet booking engines, and open-source field guides built with **React**, **Next.js**, **TypeScript**, **Python / FastAPI**, and **Supabase / PostgreSQL**.

## Highlights

- **Real Live Previews:** `1280×800` screenshots of all 9 live deployed applications under `assets/previews/`, with whole-card click-through (`Live Preview ↗`) and direct **Admin ↗** links for the 5 projects with admin dashboards.
- **Interactive Explorer:** Filter by category (`AI & EdTech`, `Food & QR Ordering`, `Rentals & Booking`, `Real Estate`, `E-Commerce`, `Contributed`), capability/host (`Live deployed`, `Has Admin Dashboard`, `Public GitHub repo`, `Netlify`, `Vercel`), or live keyword search.
- **Case Study Modal:** Native `<dialog>` inspector with smooth entry/exit transitions, architecture highlights, full dependency tags, and interruptible 2-second auto-scroll.
- **Light-Default Theme:** Opens in light mode by default with a persistent secondary dark mode toggle (`<meta name="color-scheme">` + `light-dark()`).

## Local Preview

Serve the directory with any static HTTP server:

```sh
npx serve .
```

## Structure

- `index.html` — Semantic page layout, hero quick-launch bar, filters, and native `<dialog>` Case Study modal
- `projects.js` — Metadata, live/admin URLs, screenshots, architecture highlights, and stack tags for all 9 projects
- `styles.css` — Light-default / dark-secondary tokens, subgrid cards, stretched-link hover glow, and top-layer modal transitions
- `main.js` — Interactive filtering, search, theme toggle, modal controller, and auto-scroll
- `assets/previews/` — Live screenshots for each showcased project
