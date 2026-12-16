import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useInvitationLanguage } from "./InvitationLanguage";
import PhotoAlbum from "./PhotoAlbum";

const OnlineToRealSection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const { t } = useInvitationLanguage();

  return (
    <section className="flex flex-col items-center justify-center px-6">
      <div ref={ref} className={`w-full max-w-sm text-center scroll-fade-in ${isVisible ? "visible" : ""}`}>
        <h2 className="text-3xl font-serif text-foreground mb-7">{t.meetingTitle}</h2>

        <div className="mb-6">
          <PhotoAlbum photos={[{ src: "/placeholder.svg", caption: t.meetingPhoto }]} />
        </div>
        <p className="text-primary text-sm font-medium mb-2 font-sans-body">{t.meetingCaption}</p>

        <p className="text-muted-foreground text-sm font-serif italic leading-relaxed">
          “{t.meetingQuote}”
        </p>
      </div>
    </section>
  );
};

export default OnlineToRealSection;
