"use client";

import { useRef, useState } from "react";
import { motion, useInView, useMotionValueEvent, useScroll } from "framer-motion";

export interface HighlightItem {
  title: string;
  desc: string;
}

interface HighlightCardsProps {
  items: HighlightItem[];
}

const SMOOTH_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function HighlightCards({ items }: HighlightCardsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const prevScrollY = useRef(0);
  const [scrollDirection, setScrollDirection] = useState<"down" | "up">("down");

  const isInView = useInView(containerRef, {
    amount: "some",
    margin: "-30px 0px -30px 0px",
  });

  useMotionValueEvent(scrollY, "change", (latest) => {
    const diff = latest - prevScrollY.current;
    if (Math.abs(diff) > 4) {
      setScrollDirection(diff > 0 ? "down" : "up");
      prevScrollY.current = latest;
    }
  });

  return (
    <div ref={containerRef} className="flex flex-col gap-3">
      {items.map((item, idx) => {
        const orderIndex =
          scrollDirection === "down" ? idx : items.length - 1 - idx;
        const delay = isInView ? orderIndex * 0.11 : 0;

        return (
          <motion.div
            key={item.title}
            initial={false}
            animate={
              isInView
                ? { opacity: 1, x: 0 }
                : { opacity: 0, x: 34 }
            }
            transition={{
              opacity: { duration: 0.45, ease: SMOOTH_EASE, delay },
              x: { duration: 0.58, ease: SMOOTH_EASE, delay },
            }}
            style={{ willChange: "transform, opacity" }}
            className="rounded-[10px] border border-[#e2e8f0] border-l-4 border-l-[#ea580c] bg-white px-4 py-[13px] shadow-[0_1px_2px_rgba(15,23,42,0.05)]"
          >
            <h3 className="mb-[3px] text-[0.9rem] font-bold text-[#0f172a]">
              {item.title}
            </h3>
            <p className="text-[0.78rem] leading-[1.5] text-[#64748b]">
              {item.desc}
            </p>
          </motion.div>
        );
      })}
    </div>
  );
}