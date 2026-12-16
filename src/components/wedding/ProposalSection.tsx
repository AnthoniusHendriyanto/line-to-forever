import { motion, useReducedMotion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useInvitationLanguage } from "./InvitationLanguage";
import PhotoAlbum from "./PhotoAlbum";
import { IntertwinedRings } from "./WeddingMotifs";

const ProposalSection = () => {
  const { ref, isVisible } = useScrollAnimation(0.2);
  const { t } = useInvitationLanguage();
  const reduceMotion = useReducedMotion();

  return (
    <section className="flex items-center justify-center px-5 relative overflow-hidden">
      <div className="invitation-proposal-glow" aria-hidden="true" />
      <div ref={ref} className={`w-full max-w-sm relative z-10 scroll-fade-in ${isVisible ? "visible" : ""}`}>
        <IntertwinedRings visible={isVisible} />
        <motion.div
          initial={reduceMotion ? false : { scale: 0.97, opacity: 0.9 }}
          animate={isVisible ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        >
          <PhotoAlbum
            photos={[{ src: "/placeholder.svg", caption: t.proposal }]}
            overlay={
              <>
                <span className="block text-xs tracking-[0.22em] uppercase mb-3 font-sans-body text-white/85">
                  {t.proposal}
                </span>
                <span className="block text-3xl font-serif leading-snug">{t.proposalOne}</span>
                <span className="block text-3xl font-serif italic">{t.proposalTwo}</span>
              </>
            }
          />
        </motion.div>
      </div>
    </section>
  );
};

export default ProposalSection;
