import { motion } from 'framer-motion';
import type { CSSProperties, ElementType, ReactNode } from 'react';

const cache = new Map<ElementType, typeof motion.div>();
const getMotion = (as: ElementType): typeof motion.div => {
  let c = cache.get(as);
  if (!c) {
    c = motion.create(as as 'div') as unknown as typeof motion.div;
    cache.set(as, c);
  }
  return c;
};

type Props = {
  as?: ElementType;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  id?: string;
};

export function FadeIn({ as = 'div', delay = 0, duration = 0.7, x = 0, y = 30, className, style, children, id }: Props) {
  const Comp = getMotion(as);
  return (
    <Comp
      id={id}
      className={className}
      style={style}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '50px', amount: 0 }}
      transition={{ duration, delay, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {children}
    </Comp>
  );
}
