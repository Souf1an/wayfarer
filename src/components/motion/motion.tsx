"use client";

import { MotionConfig, motion, useScroll, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

const ease = [0.2, 0.7, 0.2, 1] as const;

export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      className={cn("reveal", className)}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.8, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

/** Uncovers its content from the top. The wrapper is observed, because a fully clipped element never intersects. */
export function ImageReveal({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div className={cn("overflow-hidden bg-surface", className)} initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.15 }}>
      <motion.div
        className="reveal-img absolute inset-0"
        variants={{ hidden: { clipPath: "inset(0% 0% 100% 0%)" }, shown: { clipPath: "inset(0% 0% 0% 0%)" } }}
        transition={{ duration: 1.1, ease }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

export function Parallax({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <div ref={ref} className={cn("overflow-hidden", className)}>
      <motion.div className="parallax absolute inset-x-0 -inset-y-[8%]" style={{ y }}>
        {children}
      </motion.div>
    </div>
  );
}
