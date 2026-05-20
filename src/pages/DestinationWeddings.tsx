import { useState, useEffect, useRef } from "react";
import { Link } from "wouter";
import { motion, useInView } from "framer-motion";
import {
  Sparkles,
  MapPin,
  ArrowRight,
  ArrowUpRight,
  Phone,
  MessageCircle,
  Mail,
  MapPinned,
  Calendar,
  Sun,
  Snowflake,
  Cloud,
  CloudRain,
  ChevronDown,
  Check,
} from "lucide-react";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";

const images = [
  "/images/royal_mandap.webp",
  "/images/coastal_wedding.webp",
  "/images/mughal_garden.webp",
  "/images/floral_stage.webp",
  "/images/bridal_entry.webp",
  "/images/engagement_decor.webp",
  "/images/grand_reception.webp",
  "/images/floral_detail.webp",
];

// ─── DATA ─────────────────────────────────────────────────────────────
const stats = [
  { value: 11, suffix: "+", label: "Years of celebrations" },
  { value: 120, suffix: "+", label: "Destination weddings" },
  { value: 32, suffix: "", label: "Curated palace venues" },
  { value: 8, suffix: "", label: "Countries planned" },
];

const destinations = [
  {
    name: "Udaipur",
    tag: "City of Lakes",
    season: "Oct – Mar",
    vibe: "Royal · Lakefront",
    desc: "Marble palaces reflected in still water. Sunset pheras with Aravalli silhouettes.",
    image: images[0],
  },
  {
    name: "Jaipur",
    tag: "The Pink City",
    season: "Nov – Feb",
    vibe: "Grand · Heritage",
    desc: "Forts, courtyards, Rajput craft. Ceremonies built for scale and grandeur.",
    image: images[2],
  },
  {
    name: "Goa",
    tag: "Coastal Calm",
    season: "Nov – Feb",
    vibe: "Intimate · Beach",
    desc: "Sunset pheras, salt air, and an unhurried Portuguese-inflected luxury.",
    image: images[1],
  },
  {
    name: "Kerala",
    tag: "Backwater Bliss",
    season: "Oct – Mar",
    vibe: "Tropical · Boutique",
    desc: "Houseboat rituals, coconut palms, and a soft, intimate guest scale.",
    image: images[5],
  },
  {
    name: "Coorg",
    tag: "Hilltop Retreat",
    season: "Sep – Apr",
    vibe: "Scenic · Multi-day",
    desc: "Coffee estates, misty mornings, and weather kind to three-day celebrations.",
    image: images[7],
  },
  {
    name: "International",
    tag: "Bali · Phuket · Dubai",
    season: "Year round",
    vibe: "Global · Boutique",
    desc: "Planned from India, executed globally — visas, compliance, partners all handled.",
    image: images[3],
  },
];

const seasonByMonth: Record<string, { picks: string[]; note: string; Icon: typeof Sun }> = {
  Jan: { picks: ["Udaipur", "Goa", "Jaipur"], note: "Peak season. Cool, clear days.", Icon: Snowflake },
  Feb: { picks: ["Jaipur", "Udaipur", "Goa"], note: "Crisp mornings, perfect light.", Icon: Snowflake },
  Mar: { picks: ["Udaipur", "Coorg"], note: "Last of the cool weather.", Icon: Sun },
  Apr: { picks: ["Coorg", "International"], note: "Move to hills or overseas.", Icon: Sun },
  May: { picks: ["Coorg", "International"], note: "Hill stations + island escapes.", Icon: Sun },
  Jun: { picks: ["International"], note: "Monsoon. Best abroad.", Icon: CloudRain },
  Jul: { picks: ["International"], note: "Monsoon. Best abroad.", Icon: CloudRain },
  Aug: { picks: ["International"], note: "Monsoon ends late month.", Icon: CloudRain },
  Sep: { picks: ["Coorg", "International"], note: "Greenery at its peak.", Icon: Cloud },
  Oct: { picks: ["Udaipur", "Kerala", "Goa"], note: "Season opens. Lush + cool.", Icon: Sun },
  Nov: { picks: ["Jaipur", "Udaipur", "Goa", "Kerala"], note: "The sweet spot — book early.", Icon: Sun },
  Dec: { picks: ["Jaipur", "Goa", "Udaipur"], note: "Festive, full bookings.", Icon: Snowflake },
};

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const journey = [
  {
    kicker: "Chapter 01",
    title: "We listen first",
    desc: "Tell us about the two of you. Your families. The wedding you've been picturing — and the one you absolutely don't want. We listen before we propose anything.",
    cta: "Share your vision",
    image: images[4],
  },
  {
    kicker: "Chapter 02",
    title: "A shortlist made for you",
    desc: "Three to five destinations matched to your guest count, season, budget, and the mood you want. We rule things in for a reason — and out for a reason.",
    cta: "See sample shortlists",
    image: images[2],
  },
  {
    kicker: "Chapter 03",
    title: "A transparent budget",
    desc: "No surprises, no inflated line items. You see what's included, what's optional, and what each rupee buys. The honest version.",
    cta: "Get a sample budget",
    image: images[6],
  },
  {
    kicker: "Chapter 04",
    title: "Design that feels like you",
    desc: "Decor, florals, catering, photography — curated by our team, signed off by you. Every detail rooted in the story you told us in Chapter 01.",
    cta: "Browse our design language",
    image: images[3],
  },
  {
    kicker: "Chapter 05",
    title: "You arrive. We run the show.",
    desc: "Guest logistics, transfers, itineraries, on-ground coordination. Our team lives at the venue for the week. You stay present with the people you love.",
    cta: "Meet the on-ground team",
    image: images[0],
  },
];

const spotlights = [
  {
    couple: "Aanya & Vikram",
    where: "Udaipur, Nov 2024",
    quote: "We told them we wanted Lake Pichola at sunset and a mandap built from white lotuses. They built it — exactly that, and somehow more.",
    image: images[0],
  },
  {
    couple: "Riya & Karthik",
    where: "Goa, Jan 2024",
    quote: "Three days. 180 guests. Zero stress on our side. We genuinely danced at our own wedding because Alankaran ran everything else.",
    image: images[1],
  },
  {
    couple: "Mehak & Ishaan",
    where: "Jaipur, Feb 2024",
    quote: "A heritage haveli, a baraat through old city streets, and our wedding felt like a film. The day still feels unreal six months later.",
    image: images[2],
  },
];

const faqs = [
  {
    q: "Is a destination wedding really more expensive than a city one?",
    a: "Not always. Smaller guest counts (often 100–200 instead of 500+) frequently offset travel and stay. We share a transparent budget range based on your destination, season, and style — so you can compare with eyes open.",
  },
  {
    q: "How do you handle guests who can't travel?",
    a: "We design a layered guest experience: a destination ceremony for close family and friends, plus an optional city reception after. Many of our couples do both. We help you plan invites, RSVPs, and logistics for each.",
  },
  {
    q: "What if our families want very different things?",
    a: "This happens in almost every wedding we plan. We mediate. We translate. We propose options that honour both sides without making either feel compromised. It's one of the things our couples say we did best.",
  },
  {
    q: "How early should we start planning?",
    a: "For peak season (November to February), 8 to 12 months is ideal. For off-peak or hill destinations, 4 to 6 months is workable. The earlier you start, the more choice you have over venue and dates.",
  },
  {
    q: "Can we use vendors we already love?",
    a: "Yes. Bring your photographer, your makeup artist, your favourite mehendi designer. We coordinate around them. Your wedding, your team.",
  },
];

// ─── COMPONENTS ───────────────────────────────────────────────────────

function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1400;
    const startTime = performance.now();
    const step = (now: number) => {
      const t = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setN(Math.round(start + (to - start) * eased));
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, to]);

  return <span ref={ref}>{n}{suffix}</span>;
}

// ─── PAGE ─────────────────────────────────────────────────────────────

export default function DestinationWeddings() {
  const [activeMonth, setActiveMonth] = useState("Nov");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [showStickyCta, setShowStickyCta] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "", details: "" });
  const [submitted, setSubmitted] = useState(false);
  const scrollerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setShowStickyCta(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollDestinations = (dir: "left" | "right") => {
    if (!scrollerRef.current) return;
    const w = scrollerRef.current.clientWidth;
    scrollerRef.current.scrollBy({ left: dir === "left" ? -w * 0.7 : w * 0.7, behavior: "smooth" });
  };

  return (
    <div className="bg-background text-foreground overflow-x-hidden">
      <SEO
        title="Destination Weddings in India & Abroad"
        description="Cinematic destination weddings in Udaipur, Jaipur, Goa, Kerala, Coorg, and beyond. Curated by Alankaran — heritage, palaces, beaches, and bespoke planning."
      />

      {/* ─── HERO ─── */}
      <section className="relative min-h-[92vh] flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={images[0]} alt="" className="w-full h-full object-cover" loading="eager" fetchPriority="high" />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(10,31,68,0.3) 0%, rgba(10,31,68,0.1) 40%, rgba(250,246,242,0.6) 80%, rgba(250,246,242,1) 100%)",
            }}
          />
        </div>

        <div className="relative z-10 w-full max-w-screen-xl mx-auto px-6 lg:px-12 pb-20 lg:pb-28 pt-32">
          <motion.div
            className="max-w-3xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 backdrop-blur-md border border-border text-xs font-medium mb-7 shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-gold" />
              </span>
              Free planning consultation · 24-hour response
            </div>

            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl leading-[1.05] text-white mb-6 drop-shadow-md">
              A wedding that <em className="not-italic text-gold-gradient">travels</em> with you.
            </h1>
            <p className="text-base md:text-lg text-white/95 max-w-2xl mb-9 drop-shadow leading-relaxed">
              From the lakes of Udaipur to a beach in Goa to a haveli in Jaipur — Alankaran designs destination weddings that feel like the most beautiful version of the story you've been telling.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Link href="/contact">
                <motion.button
                  className="inline-flex items-center gap-2 px-8 py-4 bg-gold text-white font-medium text-sm rounded-full hover:bg-gold/90 hover:gold-glow transition-all shadow-lg"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  data-testid="btn-hero-plan"
                >
                  Plan My Destination Wedding <ArrowRight size={16} />
                </motion.button>
              </Link>
              <a
                href="#destinations"
                className="inline-flex items-center gap-2 px-7 py-4 bg-white/90 backdrop-blur-md border border-border text-foreground font-medium text-sm rounded-full hover:bg-white transition-colors"
              >
                See destinations
              </a>
              <a
                href="https://api.whatsapp.com/send/?phone=918977611886&text=Hi%21+I+want+to+plan+a+destination+wedding."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-4 bg-green-500 text-white font-medium text-sm rounded-full hover:bg-green-600 transition-colors"
                data-testid="btn-hero-whatsapp"
              >
                <MessageCircle size={16} /> WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── STATS STRIP ─── */}
      <section className="-mt-12 relative z-20 px-6 lg:px-12">
        <div className="max-w-screen-xl mx-auto bg-white rounded-3xl border border-border shadow-xl py-8 lg:py-10 px-6 lg:px-12 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((s) => (
            <div key={s.label} className="text-center lg:text-left">
              <div className="font-serif text-4xl lg:text-5xl text-foreground mb-1">
                <CountUp to={s.value} suffix={s.suffix} />
              </div>
              <p className="text-xs uppercase tracking-widest text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ─── DESTINATIONS HORIZONTAL SCROLLER ─── */}
      <section id="destinations" className="py-24 lg:py-32">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-12 mb-10">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div>
              <p className="section-label mb-3 text-gold">Where to celebrate</p>
              <h2 className="font-serif text-4xl lg:text-5xl text-foreground max-w-2xl">
                Six places we know <em className="not-italic text-gold-gradient">like the back of our hand</em>.
              </h2>
              <p className="text-body text-base mt-4 max-w-xl">
                We don't list every city. We list the ones where we've built weddings, walked the venues, and learned what works.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => scrollDestinations("left")}
                aria-label="Scroll left"
                className="w-11 h-11 rounded-full border border-border bg-white text-foreground hover:bg-secondary transition-colors flex items-center justify-center"
              >
                <ArrowRight size={16} className="rotate-180" />
              </button>
              <button
                onClick={() => scrollDestinations("right")}
                aria-label="Scroll right"
                className="w-11 h-11 rounded-full bg-gold text-white hover:bg-gold/90 transition-colors flex items-center justify-center"
              >
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>

        <div
          ref={scrollerRef}
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-6 px-6 lg:px-12 scrollbar-hide"
          style={{ scrollbarWidth: "none" }}
        >
          {destinations.map((d, i) => (
            <motion.div
              key={d.name}
              className="flex-none snap-start w-[78vw] sm:w-[55vw] lg:w-[400px] bg-white rounded-3xl border border-border overflow-hidden shadow-sm hover:shadow-lg transition-shadow"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: i * 0.06 }}
              data-testid={`destination-card-${i}`}
            >
              <div className="aspect-[4/5] relative overflow-hidden">
                <img src={d.image} alt={d.name} className="w-full h-full object-cover" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-md text-xs font-medium text-foreground">
                  <Calendar size={12} className="text-gold" /> {d.season}
                </div>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <p className="text-xs uppercase tracking-widest opacity-90 mb-1">{d.tag}</p>
                  <h3 className="font-serif text-3xl">{d.name}</h3>
                </div>
              </div>
              <div className="p-6">
                <p className="text-xs uppercase tracking-widest text-gold mb-3">{d.vibe}</p>
                <p className="text-sm text-foreground leading-relaxed mb-5 min-h-[80px]">{d.desc}</p>
                <Link href="/contact">
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground hover:text-gold hover:gap-2.5 transition-all cursor-pointer group">
                    Plan {d.name} with us
                    <ArrowUpRight size={14} className="text-gold" />
                  </span>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ─── SEASON PLANNER ─── */}
      <section className="py-24 lg:py-32 bg-secondary/50">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-10">
            <p className="section-label mb-3 text-gold justify-center">When to celebrate</p>
            <h2 className="font-serif text-4xl lg:text-5xl text-foreground mb-3">
              Pick a month. We'll <em className="not-italic text-gold-gradient">tell you where</em>.
            </h2>
            <p className="text-body text-base max-w-2xl mx-auto">
              Season changes everything — light, weather, pricing, vendor availability. Tap a month to see where we'd send you.
            </p>
          </div>

          <div className="bg-white rounded-3xl border border-border p-6 lg:p-8 shadow-sm">
            <div className="flex flex-wrap justify-center gap-2 mb-8">
              {months.map((m) => {
                const active = m === activeMonth;
                return (
                  <button
                    key={m}
                    onClick={() => setActiveMonth(m)}
                    className={`px-5 py-2.5 rounded-full text-xs uppercase tracking-widest font-medium transition-all ${
                      active
                        ? "bg-gold text-white shadow-md scale-105"
                        : "bg-secondary text-foreground hover:bg-secondary/70"
                    }`}
                    data-testid={`month-${m}`}
                  >
                    {m}
                  </button>
                );
              })}
            </div>

            <motion.div
              key={activeMonth}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid grid-cols-1 md:grid-cols-[auto_1fr_auto] gap-6 items-center bg-secondary/40 rounded-2xl p-6 lg:p-8"
            >
              <div className="flex items-center gap-4">
                {(() => {
                  const Icon = seasonByMonth[activeMonth].Icon;
                  return (
                    <div className="w-14 h-14 rounded-2xl bg-gold/15 flex items-center justify-center text-gold">
                      <Icon size={26} />
                    </div>
                  );
                })()}
                <div>
                  <p className="text-xs uppercase tracking-widest text-muted-foreground mb-0.5">Month</p>
                  <p className="font-serif text-2xl text-foreground">{activeMonth}</p>
                </div>
              </div>

              <div>
                <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2">Best destinations</p>
                <div className="flex flex-wrap gap-2 mb-2">
                  {seasonByMonth[activeMonth].picks.map((p) => (
                    <span
                      key={p}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground bg-white border border-border px-3 py-1.5 rounded-full"
                    >
                      <MapPin size={12} className="text-gold" /> {p}
                    </span>
                  ))}
                </div>
                <p className="text-sm text-muted-foreground italic">{seasonByMonth[activeMonth].note}</p>
              </div>

              <Link href="/contact">
                <motion.button
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gold text-white font-medium text-sm rounded-full hover:bg-gold/90 hover:gold-glow transition-all whitespace-nowrap"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  data-testid="btn-month-cta"
                >
                  Lock {activeMonth} <ArrowRight size={14} />
                </motion.button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── JOURNEY (ZIGZAG) ─── */}
      <section className="py-24 lg:py-32">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16 lg:mb-20">
            <p className="section-label mb-3 text-gold justify-center">How it unfolds</p>
            <h2 className="font-serif text-4xl lg:text-5xl text-foreground max-w-3xl mx-auto">
              A destination wedding, in <em className="not-italic text-gold-gradient">five chapters</em>.
            </h2>
          </div>

          <div className="space-y-20 lg:space-y-28">
            {journey.map((j, i) => {
              const flip = i % 2 === 1;
              return (
                <motion.div
                  key={j.kicker}
                  className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.7 }}
                  data-testid={`chapter-${i}`}
                >
                  <div className={`relative ${flip ? "lg:order-2" : ""}`}>
                    <div className="aspect-[5/4] rounded-3xl overflow-hidden shadow-md">
                      <img src={j.image} alt={j.title} className="w-full h-full object-cover" loading="lazy" />
                    </div>
                    <div className="absolute -top-4 -left-4 lg:-left-6 bg-white border border-border rounded-full px-4 py-2 shadow-sm">
                      <span className="text-[10px] font-medium tracking-widest uppercase text-gold">{j.kicker}</span>
                    </div>
                  </div>

                  <div className={flip ? "lg:order-1 lg:pr-8" : "lg:pl-8"}>
                    <h3 className="font-serif text-3xl lg:text-4xl text-foreground mb-5 leading-tight">
                      {j.title}
                    </h3>
                    <p className="text-body text-base mb-7 max-w-md leading-relaxed">{j.desc}</p>
                    <Link href="/contact">
                      <span className="inline-flex items-center gap-2 text-sm font-medium text-gold border-b-2 border-gold/30 hover:border-gold pb-1 cursor-pointer transition-colors group">
                        {j.cta}
                        <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                      </span>
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── COUPLE SPOTLIGHT ─── */}
      <section className="py-24 lg:py-32 bg-secondary/50">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
            <div>
              <p className="section-label mb-3 text-gold">Couples</p>
              <h2 className="font-serif text-4xl lg:text-5xl text-foreground max-w-2xl">
                The ones who said <em className="not-italic text-gold-gradient">yes</em> to travelling.
              </h2>
            </div>
            <Link href="/wedding-stories">
              <span className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-gold cursor-pointer transition-colors">
                Read all stories <ArrowRight size={14} />
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <motion.div
              className="lg:col-span-2 bg-white rounded-3xl border border-border overflow-hidden grid grid-cols-1 md:grid-cols-2 shadow-sm"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="aspect-square md:aspect-auto md:min-h-[420px]">
                <img src={spotlights[0].image} alt={spotlights[0].couple} className="w-full h-full object-cover" loading="lazy" />
              </div>
              <div className="p-8 lg:p-10 flex flex-col justify-center">
                <p className="text-xs uppercase tracking-widest text-gold mb-3 flex items-center gap-1.5">
                  <MapPin size={12} /> {spotlights[0].where}
                </p>
                <p className="font-serif text-2xl lg:text-3xl text-foreground leading-snug mb-6">
                  &ldquo;{spotlights[0].quote}&rdquo;
                </p>
                <p className="text-sm font-medium text-foreground mb-6">— {spotlights[0].couple}</p>
                <Link href="/wedding-stories">
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-gold hover:gap-2.5 cursor-pointer transition-all">
                    Watch their story <ArrowUpRight size={14} />
                  </span>
                </Link>
              </div>
            </motion.div>

            <div className="space-y-6">
              {spotlights.slice(1).map((s, i) => (
                <motion.div
                  key={s.couple}
                  className="bg-white rounded-3xl border border-border overflow-hidden shadow-sm"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: (i + 1) * 0.1 }}
                >
                  <div className="flex items-center gap-4 p-5">
                    <img src={s.image} alt={s.couple} className="w-20 h-20 rounded-2xl object-cover shrink-0" loading="lazy" />
                    <div className="min-w-0">
                      <p className="text-xs uppercase tracking-widest text-gold mb-1 flex items-center gap-1">
                        <MapPin size={10} /> {s.where}
                      </p>
                      <p className="font-serif text-base text-foreground leading-snug line-clamp-3">
                        &ldquo;{s.quote}&rdquo;
                      </p>
                      <p className="text-xs text-muted-foreground mt-2">— {s.couple}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── MULTI-CHANNEL CTA HUB ─── */}
      <section className="py-24 lg:py-32">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-14">
            <p className="section-label mb-3 text-gold justify-center">Talk to us</p>
            <h2 className="font-serif text-4xl lg:text-5xl text-foreground mb-3">
              Reach us the way <em className="not-italic text-gold-gradient">you like</em>.
            </h2>
            <p className="text-body text-base max-w-2xl mx-auto">
              No forms unless you want them. Call, message, email, or come visit our studio in Hyderabad.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                Icon: Phone,
                label: "Call us",
                value: "+91 89776 11886",
                hint: "Mon–Sat · 10 AM – 7 PM IST",
                href: "tel:+918977611886",
                accent: "bg-blue-50 text-blue-700",
              },
              {
                Icon: MessageCircle,
                label: "WhatsApp",
                value: "Send a message",
                hint: "Fastest. Usually under 30 min.",
                href: "https://api.whatsapp.com/send/?phone=918977611886&text=Hi%21+I+want+to+plan+a+destination+wedding.",
                accent: "bg-green-50 text-green-700",
                external: true,
              },
              {
                Icon: Mail,
                label: "Email",
                value: "chaitanya@alankaran.com",
                hint: "For detailed briefs and shortlists.",
                href: "mailto:chaitanya@alankaran.com",
                accent: "bg-gold/15 text-gold",
              },
              {
                Icon: MapPinned,
                label: "Visit studio",
                value: "Hyderabad",
                hint: "Financial District, Gachibowli.",
                href: "https://maps.google.com/?q=Alankaran+Events,+Plot+no:+78,+TNGO's+Colony+Phase+2,+Financial+District,+Gachibowli,+Hyderabad,+Telangana+500046",
                accent: "bg-rose-50 text-rose-700",
                external: true,
              },
            ].map((c, i) => (
              <motion.a
                key={c.label}
                href={c.href}
                target={c.external ? "_blank" : undefined}
                rel={c.external ? "noopener noreferrer" : undefined}
                className="group bg-white rounded-3xl border border-border p-7 hover:shadow-lg hover:border-gold/40 transition-all relative overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                whileHover={{ y: -4 }}
                data-testid={`channel-${c.label.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-2xl ${c.accent} mb-5`}>
                  <c.Icon size={22} />
                </div>
                <p className="text-xs uppercase tracking-widest text-muted-foreground mb-1">{c.label}</p>
                <p className="font-serif text-xl text-foreground mb-2 truncate">{c.value}</p>
                <p className="text-xs text-muted-foreground leading-relaxed">{c.hint}</p>
                <ArrowUpRight
                  size={18}
                  className="absolute top-6 right-6 text-muted-foreground group-hover:text-gold group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                />
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FAQ (CHAT STYLE) ─── */}
      <section className="py-24 lg:py-32 bg-secondary/50">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.6fr] gap-12">
            <div>
              <p className="section-label mb-3 text-gold">Questions, answered</p>
              <h2 className="font-serif text-4xl lg:text-5xl text-foreground mb-5">
                The honest <em className="not-italic text-gold-gradient">answers</em>.
              </h2>
              <p className="text-body text-base mb-7">
                What couples ask us most often, written the way we'd answer over coffee.
              </p>
              <Link href="/contact">
                <span className="inline-flex items-center gap-2 text-sm font-medium text-gold border-b-2 border-gold/30 hover:border-gold pb-1 cursor-pointer transition-colors">
                  Ask us anything <ArrowRight size={14} />
                </span>
              </Link>
            </div>

            <div className="space-y-3">
              {faqs.map((f, i) => {
                const open = openFaq === i;
                return (
                  <div key={f.q} className="space-y-2.5">
                    {/* Question bubble (right-aligned, like a chat from the user) */}
                    <button
                      onClick={() => setOpenFaq(open ? null : i)}
                      className="ml-auto block max-w-[85%] text-left"
                      data-testid={`faq-${i}`}
                      aria-expanded={open}
                    >
                      <div
                        className={`inline-flex items-start gap-3 px-5 py-3.5 rounded-2xl rounded-tr-sm transition-colors ${
                          open ? "bg-gold text-white" : "bg-white border border-border text-foreground hover:bg-gold/10"
                        }`}
                      >
                        <span className="font-medium text-sm leading-snug">{f.q}</span>
                        <ChevronDown
                          size={16}
                          className={`mt-0.5 shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
                        />
                      </div>
                    </button>
                    {/* Answer bubble (left-aligned, like Alankaran's reply) */}
                    {open && (
                      <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="max-w-[85%] flex items-start gap-3"
                      >
                        <div className="w-9 h-9 rounded-full bg-gold/15 text-gold flex items-center justify-center font-serif text-sm shrink-0">
                          A
                        </div>
                        <div className="bg-white border border-border rounded-2xl rounded-tl-sm px-5 py-3.5">
                          <p className="text-sm text-foreground leading-relaxed">{f.a}</p>
                        </div>
                      </motion.div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ─── FINAL INQUIRY ─── */}
      <section className="py-24 lg:py-32">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-12">
          <div className="bg-white rounded-3xl border border-border overflow-hidden grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] shadow-sm">
            {/* Left: image + pull-quote */}
            <div className="relative min-h-[400px] lg:min-h-full">
              <img src={images[3]} alt="" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
              <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(10,31,68,0.55), rgba(240,128,128,0.35))" }} />
              <div className="relative h-full p-10 lg:p-12 flex flex-col justify-between text-white">
                <p className="text-xs uppercase tracking-[0.3em] opacity-90">Begin here</p>
                <div>
                  <p className="font-serif text-3xl lg:text-4xl leading-tight mb-6">
                    &ldquo;The right destination wedding starts with one honest conversation.&rdquo;
                  </p>
                  <p className="text-sm opacity-90">No commitments. No hard sells. Just clarity.</p>
                </div>
              </div>
            </div>

            {/* Right: form */}
            <div className="p-8 lg:p-12">
              {submitted ? (
                <div className="py-12 text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gold/15 text-gold mb-5">
                    <Check size={28} />
                  </div>
                  <p className="font-serif text-3xl text-foreground mb-2">
                    Thank you{form.name ? `, ${form.name.split(" ")[0]}` : ""}.
                  </p>
                  <p className="text-sm text-muted-foreground max-w-sm mx-auto">
                    We'll be in touch within 24 hours with a few questions and a sample shortlist.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitted(true);
                  }}
                  className="space-y-5"
                  data-testid="form-final-inquiry"
                >
                  <div>
                    <p className="section-label mb-2 text-gold">Inquiry</p>
                    <h3 className="font-serif text-3xl lg:text-4xl text-foreground mb-2">
                      Tell us a little. We'll do the rest.
                    </h3>
                    <p className="text-sm text-muted-foreground mb-6">Four fields, under a minute.</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      required
                      placeholder="Your name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold/60"
                      data-testid="input-name"
                    />
                    <input
                      type="tel"
                      required
                      placeholder="Phone (+91)"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold/60"
                      data-testid="input-phone"
                    />
                  </div>

                  <input
                    type="email"
                    placeholder="Email (optional)"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold/60"
                    data-testid="input-email"
                  />

                  <textarea
                    rows={4}
                    placeholder="Where are you thinking? Roughly how many guests? Any month in mind?"
                    value={form.details}
                    onChange={(e) => setForm({ ...form, details: e.target.value })}
                    className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold/60 resize-none"
                    data-testid="textarea-details"
                  />

                  <motion.button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 py-4 bg-gold text-white font-medium text-sm rounded-full hover:bg-gold/90 hover:gold-glow transition-all"
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    data-testid="btn-final-submit"
                  >
                    Start the conversation <ArrowRight size={16} />
                  </motion.button>

                  <p className="text-xs text-muted-foreground text-center">
                    Or WhatsApp us directly —{" "}
                    <a
                      href="https://api.whatsapp.com/send/?phone=918977611886&text=Hi%21+I+want+to+plan+a+destination+wedding."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-green-600 font-medium hover:underline"
                    >
                      open chat
                    </a>
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ─── STICKY FLOATING CTA (appears after hero) ─── */}
      <motion.div
        className="fixed bottom-6 left-6 z-40 hidden md:block"
        initial={{ opacity: 0, y: 20, scale: 0.9 }}
        animate={
          showStickyCta
            ? { opacity: 1, y: 0, scale: 1 }
            : { opacity: 0, y: 20, scale: 0.9, pointerEvents: "none" }
        }
        transition={{ duration: 0.3 }}
      >
        <Link href="/contact">
          <motion.div
            className="flex items-center gap-3 bg-white rounded-full pl-2 pr-5 py-2 shadow-xl border border-border cursor-pointer hover:shadow-2xl transition-shadow"
            whileHover={{ scale: 1.03 }}
            data-testid="sticky-cta"
          >
            <span className="w-9 h-9 rounded-full bg-gold text-white flex items-center justify-center">
              <Sparkles size={16} />
            </span>
            <div className="leading-tight">
              <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Free planning call</p>
              <p className="text-sm font-medium text-foreground">Plan with us →</p>
            </div>
          </motion.div>
        </Link>
      </motion.div>

      <Footer />
    </div>
  );
}
