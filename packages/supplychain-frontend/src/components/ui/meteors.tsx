"use client";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";
import { useMemo, memo } from "react";

// Seeded random number generator for consistent values
const seededRandom = (seed: number) => {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
};

export const Meteors = memo(({
  number,
  className,
}: {
  number?: number;
  className?: string;
}) => {
  const meteorData = useMemo(() => {
    const meteorCount = number || 20;
    return new Array(meteorCount).fill(0).map((_, idx) => {
      // Use seeded random for consistent animation values
      const animationDelay = seededRandom(idx * 100) * 5;
      const animationDuration = Math.floor(seededRandom(idx * 200) * (30 - 5) + 5);
      
      return {
        leftPercent: meteorCount > 1 ? (idx / (meteorCount - 1)) * 100 : 50,
        rotate: idx % 2 === 0 ? 45 : 35,
        animationDelay,
        animationDuration,
      };
    });
  }, [number]);

  const palette = useMemo(() => [
    { dot: "rgba(255,79,0,0.9)", glow: "rgba(255,144,0,0.35)", trailFrom: "rgba(255,144,0,0.8)" },
    { dot: "rgba(255,144,0,0.9)", glow: "rgba(255,200,87,0.35)", trailFrom: "rgba(255,200,87,0.85)" },
    { dot: "rgba(255,200,87,0.95)", glow: "rgba(255,144,0,0.3)", trailFrom: "rgba(255,144,0,0.8)" },
  ], []);

  return (
    <motion.div
      className={cn(
        "pointer-events-none absolute inset-0 z-0 w-full h-full overflow-hidden",
        className
      )}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {meteorData.map((meteor, idx) => {
        const colors = palette[idx % palette.length];

        return (
          <span
            key={"meteor" + idx}
            className={cn(
              "animate-meteor-effect absolute rounded-full",
              // Size up the meteor dot
              "h-[6px] w-[6px]",
              className
            )}
            style={{
              top: "-60px",
              left: `${meteor.leftPercent}%`,
              transform: `translateX(-50%) rotate(${meteor.rotate}deg)`,
              background: colors.dot,
              boxShadow: `0 0 12px ${colors.glow}`,
              animationDelay: meteor.animationDelay + "s",
              animationDuration: meteor.animationDuration + "s",
            }}
          >
            <i
              aria-hidden
              className="absolute top-1/2 -translate-y-1/2 h-[2px] w-[110px] rounded-full"
              style={{
                background: `linear-gradient(90deg, ${colors.trailFrom}, rgba(0,0,0,0))`,
                filter: "blur(0.2px)",
                opacity: 0.9,
              }}
            />
          </span>
        );
      })}
    </motion.div>
  );
});

Meteors.displayName = "Meteors";
