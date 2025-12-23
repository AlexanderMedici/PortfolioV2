# Portfolio Alex

A dark, neon-tinged portfolio inspired by Rogier de Boevé’s “Following Wildfire,” rebuilt in React/Vite with interactive 3D scenes.

## Highlights
- Responsive hero with custom grid, accent pills, and framed R3F scene.
- Three.js models (Bird, Sky, Plane, Dapollon-island) with drag/keyboard rotation and stage cues.
- Modern typography (Space Grotesk / Inter) and glassy surfaces with dashed frames.
- Project/about/contact routes via React Router; CTA and timeline components included.

## Tech Stack
- React 19, Vite 7
- React Router
- Tailwind CSS 4 + PostCSS/Autoprefixer
- React Three Fiber, Drei, React Spring
- EmailJS (contact), React Vertical Timeline
- ESLint

## Getting Started
```bash
npm install
npm run dev
```
Visit the printed localhost URL. For production builds: `npm run build` then `npm run preview`.

## Project Structure (key paths)
- `src/pages` — routes (Home, About, Projects, Contact)
- `src/components` — UI (Navbar, CTA, HomeInfo, Loader, etc.)
- `src/models` — R3F models and controls
- `src/assets` — 3D assets, icons, media

## Customization
- Update theme tokens and utilities in `src/index.css`.
- Adjust hero copy/meta in `src/pages/Home.jsx`.
- Swap or rescale models in `src/models/*` and corresponding asset imports.
