import { useEffect, useRef } from 'react';
import { content } from '../data/content';

type Tile = { label: string; src?: string };

const TILE_W = 420;
const GAP = 12;
const RESUME_DELAY = 900;

function TileView({ tile, hue }: { tile: Tile; hue: number }) {
  if (tile.src) {
    return (
      <img
        src={tile.src}
        alt={`${tile.label} website screenshot`}
        loading="lazy"
        draggable={false}
        className="h-[270px] w-[420px] flex-none select-none rounded-2xl object-cover"
      />
    );
  }
  return (
    <div
      className="relative flex h-[270px] w-[420px] flex-none items-end overflow-hidden rounded-2xl border border-[#D7E2EA]/10 p-5"
      style={{
        background: `radial-gradient(120% 120% at 100% 0%, hsl(${hue} 55% 20% / .55), transparent 60%), linear-gradient(160deg, hsl(${hue} 25% 9%), #0c0c0c)`,
      }}
      role="img"
      aria-label={`${tile.label} (placeholder)`}
    >
      <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#646973]">add screenshot</span>
    </div>
  );
}

const hueFor = (i: number, offset: number) => (offset + i * 37) % 360;

/**
 * A row that auto-drifts sideways as the page scrolls, but hands control
 * straight back to the viewer the moment they drag, swipe or trackpad-scroll
 * it themselves - native horizontal scrolling, so it just works.
 */
function MarqueeRow({ tiles, hueOffset, direction }: { tiles: Tile[]; hueOffset: number; direction: 1 | -1 }) {
  const rowRef = useRef<HTMLDivElement>(null);
  const userActive = useRef(false);
  const resumeTimer = useRef<ReturnType<typeof setTimeout>>();
  const setWidth = tiles.length * (TILE_W + GAP);

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;

    row.scrollLeft = setWidth;

    const holdUser = () => {
      userActive.current = true;
      clearTimeout(resumeTimer.current);
      resumeTimer.current = setTimeout(() => {
        userActive.current = false;
      }, RESUME_DELAY);
    };

    const onScroll = () => {
      if (row.scrollLeft < setWidth * 0.5) row.scrollLeft += setWidth;
      else if (row.scrollLeft > setWidth * 1.5) row.scrollLeft -= setWidth;
    };

    // Click-and-drag panning for mouse users (touch/trackpad already scroll natively).
    let dragging = false;
    let dragStartX = 0;
    let dragStartScroll = 0;
    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      dragging = true;
      dragStartX = e.clientX;
      dragStartScroll = row.scrollLeft;
      row.setPointerCapture(e.pointerId);
      row.style.cursor = 'grabbing';
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      row.scrollLeft = dragStartScroll - (e.clientX - dragStartX);
      holdUser();
    };
    const endDrag = () => {
      dragging = false;
      row.style.cursor = 'grab';
    };

    row.addEventListener('pointerdown', holdUser);
    row.addEventListener('pointerdown', onPointerDown);
    row.addEventListener('pointermove', onPointerMove);
    row.addEventListener('pointerup', endDrag);
    row.addEventListener('pointercancel', endDrag);
    row.addEventListener('wheel', holdUser, { passive: true });
    row.addEventListener('touchmove', holdUser, { passive: true });
    row.addEventListener('scroll', onScroll, { passive: true });

    const section = row.closest('section');
    let sectionTop = 0;
    const measure = () => {
      sectionTop = (section?.getBoundingClientRect().top ?? 0) + scrollY;
    };
    const update = () => {
      if (userActive.current) return;
      const offset = (scrollY - sectionTop + innerHeight) * 0.3;
      row.scrollLeft = setWidth + direction * offset;
    };
    measure();
    update();
    const onResize = () => {
      measure();
      update();
    };
    addEventListener('scroll', update, { passive: true });
    addEventListener('resize', onResize);

    return () => {
      row.removeEventListener('pointerdown', holdUser);
      row.removeEventListener('pointerdown', onPointerDown);
      row.removeEventListener('pointermove', onPointerMove);
      row.removeEventListener('pointerup', endDrag);
      row.removeEventListener('pointercancel', endDrag);
      row.removeEventListener('wheel', holdUser);
      row.removeEventListener('touchmove', holdUser);
      row.removeEventListener('scroll', onScroll);
      removeEventListener('scroll', update);
      removeEventListener('resize', onResize);
      clearTimeout(resumeTimer.current);
    };
  }, [direction, setWidth]);

  return (
    <div
      ref={rowRef}
      className="no-scrollbar flex cursor-grab gap-3 overflow-x-auto"
      style={{ touchAction: 'pan-x', willChange: 'scroll-position' }}
    >
      {[...tiles, ...tiles, ...tiles].map((t, i) => (
        <TileView key={i} tile={t} hue={hueFor(i % tiles.length, hueOffset)} />
      ))}
    </div>
  );
}

/** Two rows of website screenshots that drift sideways as the page scrolls, and respond to a direct drag/swipe. */
export function MarqueeSection() {
  const r1 = content.marqueeRow1;
  const r2 = content.marqueeRow2;

  return (
    <section className="overflow-hidden bg-[#0C0C0C] pb-10 pt-24 sm:pt-32 md:pt-40" aria-label="Website screenshots">
      <div className="flex flex-col gap-3">
        <MarqueeRow tiles={r1} hueOffset={200} direction={1} />
        <MarqueeRow tiles={r2} hueOffset={120} direction={-1} />
      </div>
    </section>
  );
}
