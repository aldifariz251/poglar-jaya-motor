"use client";

import { useRef, useState, type ReactNode } from "react";
import { motion, useInView, useMotionValueEvent, useScroll } from "framer-motion";

type RevealDirection = "left" | "right" | "up" | "down" | "auto-vertical";

interface ScrollRevealProps {
  children: ReactNode;
  direction?: RevealDirection;
  delay?: number;
  distance?: number;
  className?: string;
}

const SMOOTH_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function getOffset(direction: Exclude<RevealDirection, "auto-vertical">, distance: number) {
  switch (direction) {
    case "left":
      return { x: -distance, y: 0 };
    case "right":
      return { x: distance, y: 0 };
    case "up":
      return { x: 0, y: distance };
    case "down":
      return { x: 0, y: -distance };
  }
}

export default function ScrollReveal({
  children,
  direction = "up",
  delay = 0,
  distance = 28,
  className = "",
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const prevScrollY = useRef(0);
  const [scrollDirection, setScrollDirection] = useState<"down" | "up">("down");

  const isInView = useInView(ref, {
    amount: "some",
    margin: "-40px 0px -40px 0px",
  });

  useMotionValueEvent(scrollY, "change", (latest) => {
    const diff = latest - prevScrollY.current;
    if (Math.abs(diff) > 4) {
      setScrollDirection(diff > 0 ? "down" : "up");
      prevScrollY.current = latest;
    }
  });

  const resolvedDirection =
    direction === "auto-vertical"
      ? scrollDirection === "down"
        ? "up" // Scroll ke bawah -> muncul dari bawah (+y)
        : "down" // Scroll ke atas -> muncul dari atas (-y)
      : direction;

  const hiddenOffset = getOffset(resolvedDirection, distance);

  return (
    <motion.div
      ref={ref}
      initial={false}
      animate={
        isInView
          ? { opacity: 1, x: 0, y: 0 }
          : { opacity: 0, x: hiddenOffset.x, y: hiddenOffset.y }
      }
      transition={{
        opacity: { duration: 0.45, ease: SMOOTH_EASE, delay: isInView ? delay : 0 },
        x: { duration: 0.6, ease: SMOOTH_EASE, delay: isInView ? delay : 0 },
        y: { duration: 0.6, ease: SMOOTH_EASE, delay: isInView ? delay : 0 },
      }}
      className={className}
      style={{ willChange: "transform, opacity" }}
    >
      {children}
    </motion.div>
  );
}