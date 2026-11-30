import { motion, useReducedMotion } from 'framer-motion';
import { useMemo, type ComponentType, type CSSProperties, type ElementType, type ReactNode } from 'react';

type FadeInProps = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  id?: string;
};

export default function FadeIn({
  children,
  as = 'div',
  className,
  style,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  id,
}: FadeInProps) {
  const shouldReduceMotion = useReducedMotion();

  const MotionTag = useMemo(
    () => motion.create(as as string) as ComponentType<Record<string, unknown>>,
    [as],
  );

  if (shouldReduceMotion) {
    const StaticTag = as as ElementType;
    return (
      <StaticTag className={className} style={style} id={id}>
        {children}
      </StaticTag>
    );
  }

  return (
    <MotionTag
      className={className}
      style={style}
      id={id}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '50px', amount: 0 }}
      transition={{ duration, delay, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {children}
    </MotionTag>
  );
}
