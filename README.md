# Ahana portfolio (React + Vite + TypeScript + Tailwind + Framer Motion)

Black, dark-theme portfolio with a **particle-computer portrait** in the hero
(a retro CRT drawn from ~34k dots that scatter from your cursor and re-form).

## Run it
```
npm install
npm run dev      # local dev server
npm run build    # production build in dist/
```

## Edit your content
Everything you will want to change is in **`src/data/content.ts`**:
name, email, hero tagline, terminal lines on the CRT screen, About text,
marquee tiles, skills, and projects (name, category, link, screenshots).
Items marked `TODO` there are placeholders.

- Project screenshots: put images in `public/` and list the paths in `images` (3 per project:
  left-top, left-bottom, right-tall). Empty = styled placeholder.
- Marquee tiles: add `src: '/your-image.png'` to a tile to show an image instead of the placeholder.
- Portrait image: `src/assets/computer.webp`. Swap it for any picture on a dark background.
  The dots follow brightness; the screen area is thinned out so typed text stays readable
  (see `SCREEN` in `src/lib/particleEngine.ts` if you change the image).

## How the portrait behaves
Hover = dots scatter and spring back · Click = burst · Scroll = a little shake ·
Hovering "Contact Me" turns the dots green and the screen types `ssh hello@ahana` ·
Reduced-motion setting = static dots.

## Structure
- `src/lib/particleEngine.ts` — sampling, physics and drawing
- `src/components/` — ParticlePortrait, ScreenText, FadeIn, Magnet, AnimatedText, buttons
- `src/sections/` — Hero, Marquee, About, Skills, Projects, Footer
