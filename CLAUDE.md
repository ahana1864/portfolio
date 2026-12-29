# Project notes for Claude Code

Ahana's personal portfolio. React 18 + Vite + TypeScript + Tailwind 3 + Framer Motion + lucide-react.
Dark theme (#0C0C0C), font Kanit (bundled via @fontsource/kanit).

## Commands
- `npm install`, then `npm run dev` (dev server) / `npm run build` (type-check + production build)

## Layout
- `src/data/content.ts` — ALL editable copy: name, email, hero tagline, terminal lines, About text, marquee tiles, skills, projects. Items marked TODO are placeholders.
- `src/sections/` — HeroSection, MarqueeSection, AboutSection, SkillsSection, ProjectsSection, Footer
- `src/components/` — ParticlePortrait (+ ScreenText), FadeIn, Magnet, AnimatedText, ContactButton, LiveProjectButton
- `src/lib/particleEngine.ts` — samples `src/assets/computer.webp` into ~34k dots (11k on phones), spring physics, cursor repel, click burst, 2D canvas drawing
- `src/lib/events.ts` — Contact buttons dispatch `portrait:excite` so the portrait turns green

## Design rules to keep
- Hero heading uses the `.hero-heading` gradient class; huge uppercase Kanit black text.
- Only transform/opacity animations; respect `prefers-reduced-motion`.
- Portrait is decorative (aria-hidden); the terminal text on the CRT screen is real text over the canvas.
- Do not use images/GIFs from other people's sites; use Ahana's own images or placeholders.

## Still to do
- Real email, About wording, project links/categories/3 screenshots each (put images in `public/`)
- Optional: replace marquee placeholder tiles with real images (`src` field)
