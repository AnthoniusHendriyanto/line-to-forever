import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Heart } from "lucide-react";
import { useInvitationLanguage } from "./InvitationLanguage";
import AmbientBokeh from "./AmbientBokeh";

const ClosingSection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const { t } = useInvitationLanguage();

  return (
    <section className="invitation-closing flex items-center justify-center px-6 relative overflow-hidden bg-background">
      <AmbientBokeh
        className="absolute inset-0 z-0 opacity-65"
        colors={["#b69766", "#588067", "#d8c6a8"]}
        count={18}
        baseSize={130}
        speed={0.18}
      />

      <div ref={ref} className={`invitation-closing-content text-center max-w-sm ${isVisible ? "visible" : ""} relative z-10`}>
        <Heart className="closing-heart w-7 h-7 text-primary mx-auto mb-7" strokeWidth={1.5} aria-hidden="true" />

        <p className="closing-intro text-muted-foreground text-sm font-sans-body italic mb-4 leading-relaxed">
          {t.closingIntro}
        </p>

        <h2 className="closing-title text-3xl font-serif text-foreground leading-snug mb-6">
          {t.closingOne}
          <br />
          {t.closingTwo}
        </h2>

        <div className="closing-rule w-12 h-px bg-primary/60 mx-auto mb-6" />

        <p className="closing-thanks text-muted-foreground text-sm font-sans-body leading-relaxed mb-2">
          {t.closingThanks}
        </p>
        <p className="closing-signoff font-serif text-xl text-foreground">Anthon &amp; Melisa</p>

        <p className="closing-footer text-muted-foreground text-xs font-sans-body mt-10 tracking-wide">
          {t.closingFooter}
        </p>
      </div>
    </section>
  );
};

export default ClosingSection;
