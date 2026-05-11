import { Link } from "wouter";
import { motion } from "framer-motion";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";

const destinations = [
  { name: "Rajasthan", sub: "Desert palaces, golden forts, regal ceremonies under open skies.", detail: "Udaipur, Jaipur, Jodhpur, Jaisalmer" },
  { name: "Goa", sub: "Coastline ceremonies, colonial elegance, and the eternal rhythm of the sea.", detail: "North & South Goa" },
  { name: "Kerala Backwaters", sub: "Tropical lushness, houseboat rituals, and intimate waterside gatherings.", detail: "Alleppey, Kumarakom, Munnar" },
  { name: "Udaipur Lakes", sub: "The City of Lakes — ceremonies reflected in still water, dusk light on white marble.", detail: "Lake Pichola, Fateh Sagar" },
  { name: "International", sub: "From European châteaus to island escapes — we design weddings wherever love leads.", detail: "Maldives, Italy, France, Dubai, UK" },
];

const timeline = [
  { step: "01", title: "Vision", desc: "We meet, we listen, we understand. Your vision becomes our creative canvas." },
  { step: "02", title: "Design", desc: "Mood boards, material palettes, floral direction — the aesthetic language of your celebration." },
  { step: "03", title: "Venue", desc: "Location scouting, venue negotiations, site visits — the perfect setting is non-negotiable." },
  { step: "04", title: "Execution", desc: "Our team arrives days ahead. Every element is built, refined, and perfected." },
  { step: "05", title: "Celebration", desc: "You arrive. You breathe. You celebrate. Everything else is ours to manage." },
];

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

export default function DestinationWeddings() {
  return (
    <div className="bg-background text-foreground">
      <SEO 
        title="Destination Weddings" 
        description="Experience love beyond borders with our destination wedding planning services in Rajasthan, Goa, Kerala, and international locales."
      />
      {/* Hero */}
      <section className="relative h-[70vh] flex items-end pb-20 overflow-hidden">
        <div className="absolute inset-0" style={{ background: "linear-gradient(160deg, hsl(45 30% 85%) 0%, hsl(10 30% 80%) 50%, hsl(350 25% 75%) 100%)" }} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to top, hsl(var(--background)) 0%, transparent 60%)" }} />
        <div className="relative max-w-screen-xl mx-auto px-6 lg:px-12">
          <motion.p className="section-label mb-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>Destination Weddings</motion.p>
          <motion.h1 className="font-serif text-5xl lg:text-8xl leading-[0.9]" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 1 }}>
            Love Beyond<br /><em className="not-italic" style={{ color: "hsl(350 25% 38%)" }}>Borders</em>
          </motion.h1>
        </div>
      </section>

      <div className="max-w-screen-xl mx-auto px-6 lg:px-12">
        {/* Intro */}
        <section className="py-16 border-b border-border/40">
          <p className="font-serif text-xl lg:text-2xl italic text-muted-foreground max-w-3xl leading-relaxed">
            &ldquo;We craft unforgettable wedding experiences in India&rsquo;s most iconic destinations and beyond — wherever the world calls, we follow.&rdquo;
          </p>
        </section>

        {/* Destinations */}
        <section className="py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {destinations.map((d, i) => (
              <motion.div
                key={d.name}
                className="border border-gold/40 overflow-hidden"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.7 }}
                whileHover={{ y: -6 }}
                data-testid={`card-destination-${i}`}
              >
                <div className="aspect-[4/3]" style={{ backgroundImage: `url(${images[i % images.length]})`, backgroundSize: "cover", backgroundPosition: "center" }} />
                <div className="p-6">
                  <h3 className="font-serif text-2xl mb-2">{d.name}</h3>
                  <p className="font-sans text-xs font-light text-muted-foreground leading-relaxed mb-3">{d.sub}</p>
                  <p className="section-label">{d.detail}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Timeline */}
        <section className="py-24 border-t border-border/40">
          <p className="section-label mb-4 text-center">Our Process</p>
          <h2 className="font-serif text-4xl lg:text-5xl text-center mb-16">Planning Your Destination Wedding</h2>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {timeline.map((t, i) => (
              <motion.div
                key={t.step}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                data-testid={`timeline-step-${i}`}
              >
                <div className="font-serif text-4xl mb-3" style={{ color: "hsl(45 30% 65%)" }}>{t.step}</div>
                <div className="h-px mb-4" style={{ background: "hsl(45 30% 75%)" }} />
                <h3 className="font-serif text-lg mb-2">{t.title}</h3>
                <p className="font-sans text-xs font-light text-muted-foreground leading-relaxed">{t.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Venue showcase */}
        <section className="py-16 border-t border-border/40">
          <p className="section-label mb-4">Venue Styling</p>
          <h2 className="font-serif text-3xl lg:text-5xl mb-10">Every Venue Becomes a Canvas</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className={`${i === 0 ? "col-span-2 row-span-2 aspect-square" : "aspect-square"}`} style={{ backgroundImage: `url(${images[i % images.length]})`, backgroundSize: "cover", backgroundPosition: "center" }} />
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 text-center border-t border-border/40">
          <p className="section-label mb-4">Start Planning</p>
          <h2 className="font-serif text-4xl lg:text-5xl mb-6">Plan Your Destination Wedding</h2>
          <p className="font-sans font-light text-muted-foreground text-sm mb-10 max-w-md mx-auto">
            Tell us your dream destination and we&rsquo;ll take care of everything from concept to celebration.
          </p>
          <Link href="/contact">
            <motion.button
              className="px-10 py-4 bg-primary text-primary-foreground section-label"
              whileHover={{ scale: 1.03 }}
              data-testid="btn-destination-inquire"
            >
              Begin the Journey
            </motion.button>
          </Link>
        </section>
      </div>

      <Footer />
    </div>
  );
}
