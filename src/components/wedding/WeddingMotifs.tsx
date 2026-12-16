import { motion, useReducedMotion } from "framer-motion";

export function BotanicalCrest({ visible }: { visible: boolean }) {
  const reduceMotion = useReducedMotion();

  return (
    <svg
      viewBox="0 0 120 44"
      fill="none"
      className="w-28 h-10 mx-auto mb-4 text-primary"
      aria-hidden="true"
    >
      <motion.path
        d="M10 22 H44 M76 22 H110"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeLinecap="round"
        strokeOpacity="0.55"
        initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
        animate={visible ? { pathLength: 1, opacity: 1 } : {}}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
      />
      <motion.path
        d="M60 6 C53 14, 53 30, 60 38 C67 30, 67 14, 60 6 Z"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
        animate={visible ? { pathLength: 1, opacity: 1 } : {}}
        transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
      />
      <motion.path
        d="M48 22 C52 16, 56 16, 60 22 C64 28, 68 28, 72 22"
        stroke="hsl(var(--line-green))"
        strokeWidth="1.2"
        strokeLinecap="round"
        initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
        animate={visible ? { pathLength: 1, opacity: 1 } : {}}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.45 }}
      />
    </svg>
  );
}

export function IntertwinedRings({ visible }: { visible: boolean }) {
  const reduceMotion = useReducedMotion();

  return (
    <svg
      viewBox="0 0 96 56"
      fill="none"
      className="w-24 h-14 mx-auto mb-5"
      aria-hidden="true"
    >
      <motion.circle
        cx="38"
        cy="28"
        r="17"
        stroke="hsl(var(--champagne))"
        strokeWidth="1.5"
        initial={reduceMotion ? false : { pathLength: 0, opacity: 0, rotate: -35 }}
        animate={visible ? { pathLength: 1, opacity: 1, rotate: 0 } : {}}
        transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
      />
      <motion.circle
        cx="58"
        cy="28"
        r="17"
        stroke="hsl(var(--line-green))"
        strokeWidth="1.5"
        initial={reduceMotion ? false : { pathLength: 0, opacity: 0, rotate: 35 }}
        animate={visible ? { pathLength: 1, opacity: 1, rotate: 0 } : {}}
        transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1], delay: 0.28 }}
      />
    </svg>
  );
}

export function BotanicalDivider({ visible = true }: { visible?: boolean }) {
  const reduceMotion = useReducedMotion();

  return (
    <svg
      viewBox="0 0 140 24"
      fill="none"
      className="w-32 h-6 mx-auto text-primary/70"
      aria-hidden="true"
    >
      <motion.path
        d="M8 12 H56 M84 12 H132"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeLinecap="round"
        initial={reduceMotion ? false : { pathLength: 0 }}
        animate={visible ? { pathLength: 1 } : {}}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
      />
      <motion.path
        d="M70 5 L76 12 L70 19 L64 12 Z"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinejoin="round"
        initial={reduceMotion ? false : { pathLength: 0, scale: 0.7 }}
        animate={visible ? { pathLength: 1, scale: 1 } : {}}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
      />
    </svg>
  );
}

export function StoryWaveKnot({ visible }: { visible: boolean }) {
  const reduceMotion = useReducedMotion();

  return (
    <svg
      viewBox="0 0 80 28"
      fill="none"
      className="w-20 h-7 mx-auto mb-5 text-line-green"
      aria-hidden="true"
    >
      <motion.path
        d="M6 14 C18 4, 28 24, 40 14 C52 4, 62 24, 74 14"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
        animate={visible ? { pathLength: 1, opacity: 0.85 } : {}}
        transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
      />
    </svg>
  );
}
