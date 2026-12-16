import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CheckCheck } from "lucide-react";
import { useInvitationLanguage } from "./InvitationLanguage";

interface ChatBubbleProps {
  name: string;
  message: string;
  isRight?: boolean;
  avatar?: string;
  delay?: number;
  visible?: boolean;
}

const AVATAR_TONES: Record<string, string> = {
  Anthon: "bg-[#dce7dc] text-[#28422d]",
  Melisa: "bg-[#f0dfd3] text-[#5c3622]",
  Sarah: "bg-[#dde3ea] text-[#2b3b4d]",
  Michael: "bg-[#eae3d2] text-[#4b3e22]",
};

const ChatBubble = ({ name, message, isRight = false, avatar, delay = 0, visible = false }: ChatBubbleProps) => {
  const { t } = useInvitationLanguage();
  const reduceMotion = useReducedMotion();
  const [arrived, setArrived] = useState(false);

  useEffect(() => {
    if (!visible || reduceMotion) return;
    const timer = setTimeout(() => setArrived(true), delay + 320);
    return () => clearTimeout(timer);
  }, [visible, delay, reduceMotion]);

  const ready = reduceMotion || arrived;
  const avatarTone = AVATAR_TONES[name] ?? "bg-muted text-muted-foreground";

  return (
    <div
      className={`chat-bubble flex gap-2.5 mb-3 last:mb-0 ${isRight ? "flex-row-reverse" : ""} ${visible ? "visible" : ""}`}
      style={{ transitionDelay: reduceMotion ? "0ms" : `${delay}ms` }}
    >
      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-semibold ${avatarTone}`}>
        {avatar || name[0]}
      </div>
      <div className={`max-w-[74%] ${isRight ? "items-end" : "items-start"} flex flex-col`}>
        <span className="text-xs text-muted-foreground mb-1 px-1 font-sans-body">{name}</span>
        <motion.div
          animate={ready && !reduceMotion ? { scale: [0.96, 1.01, 1] } : undefined}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className={`relative px-3.5 py-2 rounded-2xl text-sm leading-snug font-sans-body ${
            isRight
              ? "invitation-chat-outgoing rounded-tr-sm"
              : "bg-card border border-border rounded-tl-sm text-foreground"
          }`}
        >
          <span className={`transition-opacity duration-200 ${ready ? "opacity-100" : "opacity-0"}`}>{message}</span>
          {!ready && <span className="invitation-typing" aria-hidden="true"><i /><i /><i /></span>}
        </motion.div>
        {isRight && (
          <small className={`invitation-read transition-opacity duration-300 ${ready ? "opacity-100" : "opacity-0"}`}>
            {t.read}
            <CheckCheck size={12} aria-hidden="true" />
          </small>
        )}
      </div>
    </div>
  );
};

export default ChatBubble;
