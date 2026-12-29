import { useEffect, useState } from 'react';
import { content } from '../data/content';
import { PORTRAIT_EXCITE } from '../lib/events';

type Line = { text: string; kind: 'cmd' | 'out' };

const buildLines = (): Line[] =>
  content.terminal.flatMap((t) => [
    { text: t.cmd, kind: 'cmd' as const },
    { text: t.out, kind: 'out' as const },
  ]);

/** Text typed on the CRT screen. It is real text laid over the dots so it stays sharp. */
export function ScreenText() {
  const lines = buildLines();
  const total = lines.reduce((n, l) => n + l.text.length, 0);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [typed, setTyped] = useState(reduced ? total : 0);
  const [excited, setExcited] = useState(false);

  useEffect(() => {
    if (reduced) return;
    let timer = 0;
    const start = window.setTimeout(() => {
      timer = window.setInterval(() => {
        setTyped((n) => {
          if (n >= total) {
            clearInterval(timer);
            return n;
          }
          return n + 1;
        });
      }, 38);
    }, 2300);
    return () => {
      clearTimeout(start);
      clearInterval(timer);
    };
  }, [reduced, total]);

  useEffect(() => {
    const onExcite = (e: Event) => setExcited(Boolean((e as CustomEvent<boolean>).detail));
    addEventListener(PORTRAIT_EXCITE, onExcite);
    return () => removeEventListener(PORTRAIT_EXCITE, onExcite);
  }, []);

  let left = typed;
  const rows = lines.map((l) => {
    const shown = Math.max(0, Math.min(l.text.length, left));
    left -= l.text.length;
    return { ...l, shown: l.text.slice(0, shown), done: shown >= l.text.length };
  });
  const finished = typed >= total;

  return (
    <div className="portrait-screen" aria-hidden="true">
      <div className="portrait-screen-text">
      {rows.map((r, i) =>
        r.shown || (i === 0 && !finished) ? (
          <div key={i} style={{ opacity: r.kind === 'out' ? 0.78 : 1 }}>
            {r.kind === 'cmd' ? <span style={{ opacity: 0.6 }}>$ </span> : null}
            {r.shown}
            {!finished && !r.done ? <span className="portrait-cursor" /> : null}
          </div>
        ) : null,
      )}
      {finished ? (
        <div>
          <span style={{ opacity: 0.6 }}>$ </span>
          {excited ? content.terminalExcited : ''}
          <span className="portrait-cursor" />
        </div>
      ) : null}
      </div>
    </div>
  );
}
