import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, MessageCircle } from "lucide-react";
import { useInvitationLanguage } from "./InvitationLanguage";
import { WEDDING_VENUE, formatWeddingDate } from "./weddingConfig";
import { BotanicalCrest } from "./WeddingMotifs";

const HeroSection = () => {
  const { t, locale } = useInvitationLanguage();
  const reduceMotion = useReducedMotion();
  const [stage, setStage] = useState<"group" | "private" | "card">("group");
  const card = Boolean(reduceMotion) || stage === "card";
  const heading = useRef<HTMLHeadingElement>(null);
  const skip = useRef<HTMLButtonElement>(null);
  const focusCard = useRef(false);
  useEffect(() => {
    if (card) {
      if (focusCard.current) heading.current?.focus({ preventScroll: true });
      return;
    }
    const timer = window.setTimeout(() => {
      focusCard.current = skip.current === document.activeElement;
      setStage(stage === "group" ? "private" : "card");
    }, stage === "group" ? 2400 : 3200);
    return () => window.clearTimeout(timer);
  }, [stage, card]);

  return (
    <section className="flex flex-col items-center justify-center px-6 text-center relative bg-background">
      <div className="line-reveal">
        {!card && <div className="line-excerpt" key={stage}>
          <div className="line-excerpt-title"><MessageCircle size={17} aria-hidden="true" />
            {stage === "group" ? t.groupChat : t.from}
          </div>
          <small>Anthon</small>
          <p>{stage === "group" ? t.groupMessages[0] : t.privateMessages[0]}</p>
        </div>}
        <motion.div layout={!reduceMotion} initial={false}
          className={`line-paper ${card ? "line-paper-open" : ""}`}
          transition={{ layout: { duration: 0.65, ease: [0.16, 1, 0.3, 1] } }}>
        {!card ? <p className="text-sm">{stage === "group" ? t.groupMessages[1] : t.privateMessages[1]}</p> :
        <div className="invitation-hero-content visible">
        <p className="invitation-hero-intro text-muted-foreground text-sm font-sans-body mb-1">
          {t.heroIntro}
        </p>
        <p className="invitation-hero-message text-foreground text-base font-serif italic mb-8">
          {t.heroMessage}
        </p>

        <BotanicalCrest visible />

        <p className="invitation-hero-label text-muted-foreground text-xs tracking-[0.22em] uppercase mb-5 font-sans-body">
          {t.weddingOf}
        </p>

        <div className="invitation-name-frame flex flex-col items-center justify-center mb-7">
          <h1 ref={heading} tabIndex={-1} className="sr-only">Anthon &amp; Melisa</h1>
          <p aria-hidden="true" className="invitation-hero-name invitation-hero-name-first text-[clamp(2.5rem,10vw,3.5rem)] font-serif text-foreground leading-[1.05]">
            Anthon
          </p>
          <p aria-hidden="true" className="invitation-hero-ampersand text-primary text-2xl font-serif italic my-1.5">
            &amp;
          </p>
          <p aria-hidden="true" className="invitation-hero-name invitation-hero-name-second text-[clamp(2.5rem,10vw,3.5rem)] font-serif text-foreground leading-[1.05]">
            Melisa
          </p>
        </div>

        <p className="invitation-hero-date text-foreground/85 font-sans-body text-sm font-medium tracking-wide">
          <span>{formatWeddingDate(locale)}</span>
          <span aria-hidden="true"> · </span>
          <span>{WEDDING_VENUE.address}</span>
        </p>
        <p className="invitation-hero-note">{t.heroNote}</p>

        <a href="#our-story" className="invitation-story-link">
          <span>{t.scroll}</span>
          <ArrowDown size={14} className="invitation-story-arrow" aria-hidden="true" />
        </a>
        </div>}
        </motion.div>
        {!card && <button ref={skip} className="line-skip" onClick={() => {
          focusCard.current = true;
          setStage("card");
        }}>{t.skipIntro}</button>}
      </div>
    </section>
  );
};

export default HeroSection;
