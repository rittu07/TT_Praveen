"use client";

import { House } from "@phosphor-icons/react";
import { motion, useReducedMotion } from "motion/react";

/**
 * The page's one authored motion moment: houses under the Thanal project
 * take their place one by one when the section comes into view.
 * Filled = foundation laid, outline = still to come.
 */
export function ThanalHouses({ planned, started, label }: { planned: number; started: number; label: string }) {
  const reduce = useReducedMotion();

  return (
    <motion.ul
      role="img"
      aria-label={label}
      className="grid grid-cols-6 gap-2 sm:gap-3"
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.5 }}
      variants={{ shown: { transition: { staggerChildren: reduce ? 0 : 0.06 } } }}
    >
      {Array.from({ length: planned }, (_, i) => {
        const done = i < started;
        return (
          <motion.li
            key={i}
            aria-hidden
            className={`flex aspect-square items-center justify-center rounded-[var(--radius-ui)] ${
              done ? "bg-flag-green text-white" : "border border-dashed border-ink-3/50 bg-white text-ink-3"
            }`}
            variants={
              reduce
                ? undefined
                : {
                    hidden: { opacity: 0.15, transform: "translateY(10px) scale(0.96)" },
                    shown: {
                      opacity: 1,
                      transform: "translateY(0px) scale(1)",
                      transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
                    },
                  }
            }
          >
            <House size={26} weight={done ? "fill" : "regular"} />
          </motion.li>
        );
      })}
    </motion.ul>
  );
}
