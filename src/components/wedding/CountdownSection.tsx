import { useState, useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useInvitationLanguage } from "./InvitationLanguage";
import { WEDDING_DATE } from "./weddingConfig";

const CountdownSection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const { t, locale } = useInvitationLanguage();
  const reduceMotion = useReducedMotion();
  const [timeLeft, setTimeLeft] = useState(getTimeLeft());

  function getTimeLeft() {
    const diff = WEDDING_DATE.getTime() - Date.now();
    if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / (1000 * 60)) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    };
  }

  useEffect(() => {
    if (WEDDING_DATE.getTime() <= Date.now()) return;
    const timer = setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, []);

  const units = [
    { label: t.days, value: timeLeft.days },
    { label: t.hours, value: timeLeft.hours },
    { label: t.minutes, value: timeLeft.minutes },
    { label: t.seconds, value: timeLeft.seconds },
  ];

  return (
    <section className="flex items-center justify-center px-5 bg-secondary/45 border-y border-border/60">
      <div ref={ref} className={`w-full max-w-sm text-center scroll-fade-in ${isVisible ? "visible" : ""}`}>
        <h2 className="text-3xl font-serif text-foreground mb-7">
          {WEDDING_DATE.getTime() <= Date.now() ? t.countdownArrived : t.countdownTitle}
        </h2>

        <div className="grid grid-cols-4 divide-x divide-border border-y border-border py-5">
          {units.map((u) => {
            const formatted = new Intl.NumberFormat(locale, {
              minimumIntegerDigits: 2,
              useGrouping: false,
            }).format(u.value);

            return (
              <div key={u.label} className="px-1.5 min-w-0 overflow-hidden">
                <div className="text-[clamp(1.5rem,6vw,2rem)] font-serif text-primary tabular-nums leading-none h-[1.15em] flex items-center justify-center">
                  {reduceMotion ? (
                    <span>{formatted}</span>
                  ) : (
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.span
                        key={formatted}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        className="inline-block"
                      >
                        {formatted}
                      </motion.span>
                    </AnimatePresence>
                  )}
                </div>
                <div className="text-xs text-muted-foreground mt-2 font-sans-body">
                  {u.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CountdownSection;
