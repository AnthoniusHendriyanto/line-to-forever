import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useInvitationLanguage } from "./InvitationLanguage";
import { StoryWaveKnot } from "./WeddingMotifs";

const PandemicSection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const { t } = useInvitationLanguage();

  return (
    <section id="our-story" className="flex items-center justify-center px-6 relative bg-secondary/45 border-y border-border/60">
      <div ref={ref} className={`text-center max-w-sm scroll-fade-in ${isVisible ? "visible" : ""}`}>
        <StoryWaveKnot visible={isVisible} />
        <h2 className="text-3xl font-serif text-foreground mb-4">{t.pandemicTitle}</h2>
        <div className="w-10 h-px bg-primary/50 mx-auto mb-5" />
        <p className="text-muted-foreground text-base leading-relaxed font-sans-body">
          {t.pandemicOne}
          <br />
          {t.pandemicTwo}
        </p>
      </div>
    </section>
  );
};

export default PandemicSection;
