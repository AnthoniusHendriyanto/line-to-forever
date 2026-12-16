import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import ChatBubble from "./ChatBubble";
import { Heart } from "lucide-react";
import { useInvitationLanguage } from "./InvitationLanguage";

const messages = [
  { name: "Anthon", isRight: false },
  { name: "Melisa", isRight: true },
  { name: "Anthon", isRight: false },
  { name: "Melisa", isRight: true },
  { name: "Anthon", isRight: false },
  { name: "Melisa", isRight: true },
];

const FirstConversationSection = () => {
  const { ref, isVisible } = useScrollAnimation(0.15);
  const { t } = useInvitationLanguage();

  return (
    <section className="flex flex-col items-center justify-center px-5">
      <div ref={ref} className={`w-full max-w-sm scroll-fade-in ${isVisible ? "visible" : ""}`}>
        <h2 className="text-3xl font-serif text-foreground mb-7 text-center">{t.privateTitle}</h2>

        <div className="invitation-chat rounded-2xl p-4 border border-border">
          <div className="invitation-chat-heading">
            <Heart size={17} aria-hidden="true" />
            <span>Anthon &amp; Melisa</span>
            <span className="sr-only">{t.privateChat}</span>
            <span aria-hidden="true">···</span>
          </div>
          {messages.map((msg, i) => (
            <ChatBubble
              key={i}
              name={msg.name}
              isRight={msg.isRight}
              message={t.privateMessages[i]}
              delay={i * 220}
              visible={isVisible}
            />
          ))}
        </div>

        <p className="text-muted-foreground text-sm text-center mt-6 font-serif italic leading-relaxed">
          “{t.privateQuote}”
        </p>
      </div>
    </section>
  );
};

export default FirstConversationSection;
