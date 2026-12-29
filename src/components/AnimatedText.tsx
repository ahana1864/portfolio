import { motion, useScroll, useTransform } from 'framer-motion';
import type { CSSProperties } from 'react';
import { useRef } from 'react';
import type { MotionValue } from 'framer-motion';

type CharProps = { ch: string; progress: MotionValue<number>; from: number; to: number };

function Char({ ch, progress, from, to }: CharProps) {
  const opacity = useTransform(progress, [from, to], [0.2, 1]);
  return (
    <span className="relative inline-block">
      <span className="invisible">{ch}</span>
      <motion.span className="absolute left-0 top-0" style={{ opacity }}>
        {ch}
      </motion.span>
    </span>
  );
}

type Props = { text: string; className?: string; style?: CSSProperties };

/** Each character fades from 20% to full opacity as the paragraph scrolls through the screen. */
export function AnimatedText({ text, className, style }: Props) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.8', 'end 0.2'] });
  const words = text.split(' ');
  const total = text.length;
  let index = 0;

  return (
    <p ref={ref} className={className} style={style}>
      {words.map((word, w) => {
        const chars = word.split('').map((ch) => {
          const from = index / total;
          const to = Math.min(1, (index + 6) / total);
          index++;
          return <Char key={index} ch={ch} progress={scrollYProgress} from={from} to={to} />;
        });
        index++; // the space after the word
        return (
          <span key={w}>
            <span className="inline-block whitespace-nowrap">{chars}</span>
            {w < words.length - 1 ? ' ' : null}
          </span>
        );
      })}
    </p>
  );
}
