import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { useRef, type CSSProperties, type ReactNode } from 'react';

type AnimatedTextProps = {
  text: string;
  className?: string;
  style?: CSSProperties;
};

type CharProps = {
  progress: MotionValue<number>;
  range: [number, number];
  reduced: boolean;
  children: ReactNode;
};

function Char({ progress, range, reduced, children }: CharProps) {
  const opacity = useTransform(progress, range, [0.2, 1]);

  if (reduced) {
    return <span>{children}</span>;
  }

  return (
    <span className="relative inline-block">
      <span className="invisible">{children}</span>
      <motion.span className="absolute left-0 top-0" style={{ opacity }}>
        {children}
      </motion.span>
    </span>
  );
}

export default function AnimatedText({ text, className, style }: AnimatedTextProps) {
  const paragraphRef = useRef<HTMLParagraphElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: paragraphRef,
    offset: ['start 0.8', 'end 0.2'],
  });

  const words = text.split(' ');
  const totalChars = words.reduce((total, word) => total + word.length, 0);

  let charIndex = 0;

  return (
    <p ref={paragraphRef} className={className} style={style}>
      {words.map((word, wordIndex) => {
        const isLastWord = wordIndex === words.length - 1;

        return (
          <span key={`${word}-${wordIndex}`} className="inline-block whitespace-nowrap">
            {word.split('').map((char, index) => {
              const start = charIndex / totalChars;
              const end = (charIndex + 1) / totalChars;
              charIndex += 1;

              return (
                <Char
                  key={`${char}-${wordIndex}-${index}`}
                  progress={scrollYProgress}
                  range={[start, end]}
                  reduced={Boolean(shouldReduceMotion)}
                >
                  {char}
                </Char>
              );
            })}
            {!isLastWord && '\u00A0'}
          </span>
        );
      })}
    </p>
  );
}
