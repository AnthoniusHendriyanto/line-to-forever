import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Copy, Check, CreditCard, Wallet, Gift, Mail, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { useInvitationLanguage } from "./InvitationLanguage";
import { isValidEmail } from "@/lib/validation";

interface WishlistItem {
  id: string;
  title: string;
  category: string;
  price: string;
  image_url: string;
  is_claimed: boolean;
}

const accounts = [
  {
    icon: CreditCard,
    title: "BCA Bank",
    account: "1234567890",
    name: "Anthon & Melisa",
  },
  {
    icon: Wallet,
    title: "GoPay",
    account: "081234567890",
    name: "Anthon",
  },
];

const wishlistItems: WishlistItem[] = [
  {
    id: "1",
    title: "Honeymoon in Paris",
    category: "Featured Fund",
    price: "Custom",
    image_url: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&q=80&w=800",
    is_claimed: false,
  },
  {
    id: "2",
    title: "De'Longhi Espresso",
    category: "Kitchen",
    price: "IDR 24.5M",
    image_url: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?auto=format&fit=crop&q=80&w=800",
    is_claimed: false,
  },
  {
    id: "3",
    title: "Marshall Woburn III",
    category: "Audio",
    price: "IDR 8.5M",
    image_url: "https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&q=80&w=800",
    is_claimed: true,
  },
  {
    id: "4",
    title: "Dyson Airwrap",
    category: "Beauty",
    price: "IDR 9.5M",
    image_url: "https://images.unsplash.com/photo-1620331311520-246422ff83cb?auto=format&fit=crop&q=80&w=800",
    is_claimed: false,
  },
  {
    id: "5",
    title: "Roborock S8 Pro",
    category: "Home",
    price: "IDR 16.5M",
    image_url: "https://images.unsplash.com/photo-1589923188900-85dae023342b?auto=format&fit=crop&q=80&w=800",
    is_claimed: false,
  },
];

const GiftSection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const { t, language } = useInvitationLanguage();
  const reduceMotion = useReducedMotion();
  const [copied, setCopied] = useState<number | null>(null);
  const [claimingItem, setClaimingItem] = useState<WishlistItem | null>(null);
  const [claimName, setClaimName] = useState("");
  const [claimEmail, setClaimEmail] = useState("");

  const handleClaim = () => {
    if (!claimingItem || !claimName.trim() || !isValidEmail(claimEmail)) {
      toast.error(t.giftFields);
      return;
    }
    toast.success(t.giftSoon);
    setClaimingItem(null);
    setClaimName("");
    setClaimEmail("");
  };

  const handleCopy = async (text: string, index: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(index);
      setTimeout(() => setCopied(null), 2000);
    } catch {
      toast.error(t.copyError);
    }
  };

  return (
    <section id="gifts" className="px-5">
      <div ref={ref} className={`max-w-sm mx-auto scroll-fade-in ${isVisible ? "visible" : ""}`}>
        <div className="text-center mb-8">
          <h2 className="text-3xl font-serif text-foreground mb-3">{t.giftTitle}</h2>
          <div className="h-px w-10 bg-primary/50 mx-auto mb-4" />
          <p className="text-muted-foreground text-sm font-sans-body leading-relaxed">
            {t.giftIntro}
          </p>
        </div>

        {/* Editorial Registry Grid */}
        <div className="gift-grid grid grid-cols-2 gap-3.5 mb-12">
          {wishlistItems.map((item, idx) => {
            const isHoneymoon = item.id === "1";
            const displayTitle = item.title === "Honeymoon in Paris" ? t.honeymoon : item.title;
            const displayCategory = t.giftCategories[item.category] ?? item.category;
            const displayPrice = item.price === "Custom" ? t.customAmount : item.price;

            return (
              <motion.article
                key={item.id}
                initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                animate={isVisible ? { opacity: 1, y: 0 } : undefined}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1], delay: reduceMotion ? 0 : idx * 0.06 }}
                whileHover={reduceMotion ? undefined : { y: -3 }}
                className={`group bg-card rounded-xl overflow-hidden border border-border flex flex-col shadow-[0_4px_16px_hsl(28_18%_14%/0.04)] transition-shadow hover:shadow-[0_10px_24px_hsl(28_18%_14%/0.08)] ${
                  isHoneymoon ? "col-span-2" : "col-span-1"
                }`}
              >
                <div className={`w-full overflow-hidden bg-muted ${isHoneymoon ? "aspect-[16/10]" : "aspect-[4/3]"}`}>
                  <img
                    src={item.image_url}
                    alt={displayTitle}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="p-3.5 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <p className="text-xs text-muted-foreground font-sans-body mb-0.5">{displayCategory}</p>
                    <h3 className="text-foreground font-serif text-base leading-snug">{displayTitle}</h3>
                    <p className="text-primary text-xs font-sans-body font-medium tabular-nums mt-1">{displayPrice}</p>
                  </div>

                  {!item.is_claimed ? (
                    <Dialog open={claimingItem?.id === item.id} onOpenChange={(open) => !open && setClaimingItem(null)}>
                      <DialogTrigger asChild>
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => setClaimingItem(item)}
                          aria-label={`${t.giftSend}: ${item.title}`}
                          className="w-full min-h-[44px] h-auto py-2 px-3 rounded-lg border-border text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary text-xs font-sans-body font-medium gap-1.5"
                        >
                          <Gift className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true" />
                          <span className="truncate">{t.giftSend}</span>
                        </Button>
                      </DialogTrigger>
                      <DialogContent
                        closeLabel={t.close}
                        lang={language}
                        className="wedding-invitation max-w-[calc(100vw-32px)] sm:max-w-md bg-card border-border p-6 rounded-2xl"
                      >
                        <DialogHeader>
                          <DialogTitle className="font-serif text-2xl text-center">{t.giftSend}</DialogTitle>
                          <DialogDescription className="text-center font-sans-body pt-1">
                            {t.giftClaiming} <span className="font-semibold text-primary">{displayTitle}</span>
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4 py-4">
                          <div className="space-y-1.5">
                            <Label htmlFor="gift-name" className="text-sm font-sans-body text-foreground flex items-center gap-2">
                              <User className="w-3.5 h-3.5 text-muted-foreground" aria-hidden="true" />
                              <span>{t.name}</span>
                            </Label>
                            <Input
                              id="gift-name"
                              value={claimName}
                              onChange={(e) => setClaimName(e.target.value)}
                              placeholder={t.giftNameHint}
                              maxLength={120}
                              className="min-h-[44px] bg-background border-input rounded-lg"
                            />
                          </div>
                          <div className="space-y-1.5">
                            <Label htmlFor="gift-email" className="text-sm font-sans-body text-foreground flex items-center gap-2">
                              <Mail className="w-3.5 h-3.5 text-muted-foreground" aria-hidden="true" />
                              <span>{t.email}</span>
                            </Label>
                            <Input
                              id="gift-email"
                              type="email"
                              value={claimEmail}
                              onChange={(e) => setClaimEmail(e.target.value)}
                              placeholder={t.giftEmailHint}
                              maxLength={254}
                              className="min-h-[44px] bg-background border-input rounded-lg"
                            />
                          </div>
                        </div>
                        <DialogFooter>
                          <Button
                            type="button"
                            onClick={handleClaim}
                            className="w-full min-h-[44px] rounded-lg bg-primary hover:opacity-90 text-primary-foreground font-sans-body font-semibold text-sm"
                          >
                            {t.giftConfirm}
                          </Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                  ) : (
                    <div className="min-h-[44px] px-3 py-2 rounded-lg bg-secondary/70 border border-border/60 flex items-center justify-center gap-1.5 text-xs font-sans-body font-medium text-line-green">
                      <Check className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true" />
                      <span>{t.giftReserved}</span>
                    </div>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Envelope Fund Ledger */}
        <div className="bg-card rounded-xl border border-border overflow-hidden shadow-[0_8px_28px_hsl(28_18%_14%/0.04)]">
          <div className="px-6 pt-6 pb-5 text-center border-b border-border bg-secondary/30">
            <h3 className="text-2xl font-serif text-foreground mb-2">{t.envelope}</h3>
            <p className="text-muted-foreground text-xs font-sans-body leading-relaxed">
              {t.envelopeIntro}
            </p>
          </div>

          <div className="divide-y divide-border">
            {accounts.map((acc, i) => (
              <div key={acc.title} className="px-5 py-4 flex items-center gap-3.5 text-left">
                <div className="w-10 h-10 rounded-lg bg-secondary/60 flex items-center justify-center flex-shrink-0">
                  <acc.icon className="w-4 h-4 text-primary" aria-hidden="true" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-muted-foreground font-sans-body">{acc.title}</p>
                  <p className="text-base font-sans-body font-semibold text-foreground tabular-nums tracking-wide">
                    {acc.account}
                  </p>
                  <p className="text-xs text-muted-foreground font-sans-body">a.n. {acc.name}</p>
                </div>
                <motion.button
                  type="button"
                  whileTap={reduceMotion ? undefined : { scale: 0.92 }}
                  onClick={() => handleCopy(acc.account, i)}
                  aria-label={copied === i ? t.copied : `${t.copy}: ${acc.title}`}
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg border border-border bg-background hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors text-muted-foreground"
                >
                  {copied === i ? <Check className="w-4 h-4" aria-hidden="true" /> : <Copy className="w-4 h-4" aria-hidden="true" />}
                </motion.button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default GiftSection;
