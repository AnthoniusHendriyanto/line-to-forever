import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useInvitationLanguage } from "./InvitationLanguage";
import PhotoAlbum from "./PhotoAlbum";

const GallerySection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const { t } = useInvitationLanguage();

  return (
    <section id="gallery" className="flex flex-col items-center justify-center px-5">
      <div ref={ref} className={`w-full scroll-fade-in ${isVisible ? "visible" : ""}`}>
        <h2 className="text-3xl font-serif text-foreground mb-7 text-center">{t.galleryTitle}</h2>

        <PhotoAlbum
          photos={Array.from({ length: 6 }, (_, index) => ({
            src: "/placeholder.svg",
            caption: `${index < 3 ? t.galleryPhoto : t.prewed} · ${(index % 3) + 1}`,
          }))}
        />
      </div>
    </section>
  );
};

export default GallerySection;
