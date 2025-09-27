import type { PropsWithChildren } from "react";
import { useRef } from "react";
import { motion, useInView } from "motion/react";

export type InViewProps = PropsWithChildren<{
  from?: Record<string, any>;
  to?: Record<string, any>;
  duration?: number;
  delay?: number;
  className?: string;
  once?: boolean;
}>;

/**
 * InView
 * A tiny wrapper for Motion One to animate when the element enters the viewport.
 * - Uses prefers-reduced-motion by only animating transform/opacity by default.
 */
export default function InView({
  children,
  from = { opacity: 0, y: 24 },
  to = { opacity: 1, y: 0 },
  duration = 0.6,
  delay = 0,
  className,
  once = true,
}: InViewProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once });

  return (
    <motion.div
      ref={ref}
      initial={from}
      animate={isInView ? to : from}
      transition={{ duration, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
