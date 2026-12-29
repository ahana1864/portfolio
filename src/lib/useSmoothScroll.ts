import Lenis from 'lenis';
import { useEffect } from 'react';

/**
 * Inertia-based smooth scrolling for the whole page. Without this, a mouse
 * wheel's big discrete steps make scroll-linked animations (like the
 * stacking project cards) feel steppy instead of continuous.
 * Skipped entirely under prefers-reduced-motion.
 */
export function useSmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true, anchors: true, respectReducedMotion: true });

    let raf = 0;
    function frame(time: number) {
      lenis.raf(time);
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);
}
