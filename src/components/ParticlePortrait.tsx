import { useEffect, useRef, useState } from 'react';
import computerUrl from '../assets/computer.webp';
import { createParticleEngine } from '../lib/particleEngine';
import { ScreenText } from './ScreenText';

/**
 * The hero portrait: a retro computer drawn from thousands of dots.
 * Dots scatter away from the cursor and spring back. Click to burst them.
 */
export function ParticlePortrait() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let stop: (() => void) | undefined;
    let cancelled = false;

    const image = new Image();
    image.onload = () => {
      if (cancelled) return;
      try {
        stop = createParticleEngine({ wrap, canvas, image, reduced });
      } catch {
        setFailed(true);
      }
    };
    image.onerror = () => setFailed(true);
    image.src = computerUrl;

    return () => {
      cancelled = true;
      stop?.();
    };
  }, []);

  return (
    <div ref={wrapRef} className="relative w-full" style={{ aspectRatio: '3 / 4' }}>
      {failed ? (
        <img src={computerUrl} alt="A retro computer" className="block h-full w-full select-none object-contain" draggable={false} />
      ) : (
        <>
          <canvas ref={canvasRef} className="portrait-canvas" aria-hidden="true" />
          <ScreenText />
        </>
      )}
    </div>
  );
}
