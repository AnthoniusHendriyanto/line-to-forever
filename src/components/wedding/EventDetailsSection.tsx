import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { MapPin, Clock, Calendar } from "lucide-react";
import { useInvitationLanguage } from "./InvitationLanguage";
import { CEREMONY_DATE, RECEPTION_DATE, WEDDING_VENUE, formatWeddingDate, formatWeddingTime } from "./weddingConfig";
import { BotanicalDivider } from "./WeddingMotifs";

const EventDetailsSection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const { t, locale } = useInvitationLanguage();

  const schedule = [
    { title: t.ceremony, time: formatWeddingTime(CEREMONY_DATE) },
    { title: t.reception, time: formatWeddingTime(RECEPTION_DATE) },
  ];

  return (
    <section id="event-details" className="flex flex-col items-center justify-center px-5">
      <div ref={ref} className={`w-full max-w-sm scroll-fade-in ${isVisible ? "visible" : ""}`}>
        <div className="text-center mb-7">
          <h2 className="text-3xl font-serif text-foreground mb-2">{t.eventTitle}</h2>
          <BotanicalDivider visible={isVisible} />
        </div>

        <div className="bg-card rounded-xl border border-border overflow-hidden shadow-[0_8px_28px_hsl(28_18%_14%/0.05)]">
          <div className="px-6 py-5 border-b border-border text-center bg-secondary/35">
            <div className="inline-flex items-center justify-center gap-2 text-foreground text-sm font-medium font-sans-body">
              <Calendar className="w-4 h-4 text-primary" aria-hidden="true" />
              <span>{formatWeddingDate(locale)}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-border">
            {schedule.map((item) => (
              <div key={item.title} className="px-5 py-6 text-center">
                <h3 className="font-serif text-lg text-foreground mb-2">{item.title}</h3>
                <div className="inline-flex items-center justify-center gap-1.5 text-primary text-base font-medium font-sans-body tabular-nums">
                  <Clock className="w-4 h-4" aria-hidden="true" />
                  <span>{item.time}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="px-6 py-6 border-t border-border text-center">
            <div className="flex items-start justify-center gap-2 text-muted-foreground text-sm font-sans-body mb-5">
              <MapPin className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" aria-hidden="true" />
              <div className="text-left">
                <p className="font-medium text-foreground">{WEDDING_VENUE.name}</p>
                <p className="text-xs text-muted-foreground">{WEDDING_VENUE.address}</p>
              </div>
            </div>
            <a
              href={WEDDING_VENUE.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] bg-primary text-primary-foreground px-6 py-2.5 rounded-full text-sm font-sans-body font-medium hover:opacity-90 transition-opacity"
            >
              <MapPin className="w-4 h-4" aria-hidden="true" />
              <span>{t.map}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EventDetailsSection;
