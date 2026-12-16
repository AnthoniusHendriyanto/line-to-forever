import { useEffect, useState } from "react";
import { motion, useIsPresent, useReducedMotion } from "framer-motion";
import { useInvitationLanguage } from "./InvitationLanguage";
import AmbientBokeh from "./AmbientBokeh";

interface Props {
  onOpen: () => void;
}

const OpeningSection = ({ onOpen }: Props) => {
  const { t, locale } = useInvitationLanguage();
  const reduceMotion = useReducedMotion();
  const isPresent = useIsPresent();
  const [time, setTime] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <motion.div
      className="invitation-opening fixed inset-0 z-50 mx-auto max-w-lg flex flex-col items-center justify-center lock-screen-bg px-6 overflow-hidden"
      exit={{ opacity: 0, scale: reduceMotion ? 1 : 1.03, y: reduceMotion ? 0 : -16 }}
      transition={{ duration: reduceMotion ? 0 : 0.65, ease: [0.16, 1, 0.3, 1] }}
    >
      <AmbientBokeh className="absolute inset-0 z-0" count={36} baseSize={170} speed={0.28} />

      <div className="relative z-10 flex flex-col items-center w-full">
        <div className="text-white/90 text-[clamp(3.25rem,14vw,4.5rem)] leading-none font-normal tracking-tight mb-2 font-sans-body tabular-nums">
          {time.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false })}
        </div>
        <div className="text-white/75 text-sm mb-14 font-sans-body">
          {time.toLocaleDateString(locale, { weekday: "long", month: "long", day: "numeric" })}
        </div>

        <button
          type="button"
          onClick={onOpen}
          aria-label={t.open}
          className="invitation-notification w-full max-w-sm bg-white/12 backdrop-blur-xl rounded-2xl p-4 border border-white/25 text-left hover:bg-white/18 transition-colors relative"
        >
          <div className="flex items-center gap-3.5">
            <img
              src="/line-brand-icon.png"
              alt=""
              width={44}
              height={44}
              className={`shrink-0 object-contain ${isPresent ? "" : "invisible"}`}
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <span className="text-white font-semibold text-sm tracking-tight">LINE</span>
                <span className="text-white/75 text-xs">{t.now}</span>
              </div>
              <p className="text-white text-sm font-medium mt-0.5">{t.notification}</p>
              <p className="text-white/75 text-xs mt-0.5">{t.from}</p>
            </div>
          </div>
        </button>

        <motion.p
          className="text-white/75 text-xs mt-7 font-sans-body tracking-wide"
          animate={reduceMotion ? undefined : { opacity: [0.65, 1, 0.65] }}
          transition={reduceMotion ? undefined : { duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
        >
          {t.tap}
        </motion.p>
      </div>
    </motion.div>
  );
};

export default OpeningSection;
