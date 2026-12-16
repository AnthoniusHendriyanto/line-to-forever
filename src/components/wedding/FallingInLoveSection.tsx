import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useInvitationLanguage } from "./InvitationLanguage";
import PhotoAlbum from "./PhotoAlbum";

const FallingInLoveSection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const { t } = useInvitationLanguage();

  return (
    <section className="flex flex-col items-center justify-center px-5 bg-secondary/45 border-y border-border/60">
      <div ref={ref} className={`w-full max-w-sm scroll-fade-in ${isVisible ? "visible" : ""}`}>
        <h2 className="text-3xl font-serif text-foreground mb-7 text-center">{t.journeyTitle}</h2>

        <PhotoAlbum photos={t.journeyCaptions.map((caption) => ({ src: "/placeholder.svg", caption }))} />

        <p className="text-muted-foreground text-sm text-center mt-6 font-serif italic leading-relaxed">
          “{t.journeyQuote}”
        </p>
      </div>
    </section>
  );
};

export default FallingInLoveSection;
