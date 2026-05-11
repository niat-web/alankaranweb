import { Link } from "wouter";
import { motion } from "framer-motion";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";

const services = [
  {
    name: "Wedding Planning",
    desc: "From the first conversation to the final bow, we orchestrate every element of your celebration with meticulous care. Our planning process is thorough, personal, and designed around your unique vision — timelines, vendor relationships, logistics, and creative direction, all held in a single, trusted pair of hands.",
    tag: "Full Service",
  },
  {
    name: "Luxury Wedding Decor",
    desc: "We transform venues into environments. Our decor installations are conceived as architectural experiences — bespoke structures of floral, fabric, metal, and light that create an atmosphere unlike any other. Each element is sourced, crafted, or commissioned to our exact specifications.",
    tag: "Installation",
  },
  {
    name: "Floral Styling",
    desc: "Our floristry is sculptural. We work with rare and seasonal blooms, creating living compositions that define the mood of your celebration. From ceremony arches to tablescapes, each arrangement is designed as an integral part of the room's visual language.",
    tag: "Botanical Art",
  },
  {
    name: "Mandap Design",
    desc: "The mandap is the sacred heart of an Indian wedding ceremony. We approach its design with deep reverence and extraordinary creativity — bespoke structures that honor ritual while creating a visual centerpiece of rare beauty.",
    tag: "Ceremonial",
  },
  {
    name: "Engagement Decor",
    desc: "An engagement is the first chapter of your wedding story. We design intimate, warmly elegant celebrations that set the tone for everything that follows — personal, soft, and suffused with quiet luxury.",
    tag: "Celebration",
  },
  {
    name: "Reception Styling",
    desc: "The reception is where grandeur meets joy. We design luminous evenings where spectacular decor, ambient lighting, and thoughtful detail combine into an experience that feels both epic and deeply personal.",
    tag: "Grand Celebration",
  },
  {
    name: "Royal Theme Weddings",
    desc: "Drawing from the courts of Rajputana and the gardens of Mughal emperors, our royal theme weddings are immersive journeys into India's most opulent aesthetic traditions — reimagined with contemporary editorial precision.",
    tag: "Heritage",
  },
  {
    name: "Wedding Stage Design",
    desc: "Your stage is the frame for the most photographed moments of your life. We design stages that command presence — architectural statements of beauty that make every photograph extraordinary.",
    tag: "Architecture",
  },
  {
    name: "Bridal Entry Concepts",
    desc: "A bridal entry is a moment of theater. We design arrivals of breathtaking drama and beauty — whether through veils of floral, cascades of light, or passages of smoke and silk — crafted to stop every breath in the room.",
    tag: "Theatrical",
  },
  {
    name: "Custom Event Styling",
    desc: "Beyond weddings, we apply our design philosophy to anniversary celebrations, milestone events, and private occasions. Whatever the celebration, our approach is the same: singular creative vision, executed with unwavering precision.",
    tag: "Bespoke",
  },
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

export default function Services() {
  return (
    <div className="bg-background text-foreground">
      <SEO 
        title="Signature Services" 
        description="Explore our bespoke wedding planning, luxury floral styling, and mandap design services, crafted for your unique celebration."
      />
      {/* Hero */}
      <section className="relative h-[65vh] flex items-end pb-20 overflow-hidden">
        <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, hsl(43 25% 90%) 0%, hsl(10 30% 82%) 100%)" }} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to top, hsl(var(--background)) 0%, transparent 60%)" }} />
        <div className="relative max-w-screen-xl mx-auto px-6 lg:px-12">
          <motion.p className="section-label mb-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
            What We Offer
          </motion.p>
          <motion.h1 className="font-serif text-5xl lg:text-8xl leading-[0.9]" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.2 }}>
            Signature Services
          </motion.h1>
        </div>
      </section>

      <div className="max-w-screen-xl mx-auto px-6 lg:px-12">
        {/* Intro */}
        <section className="py-16 border-b border-border/40">
          <p className="font-serif text-xl lg:text-2xl italic text-muted-foreground max-w-3xl leading-relaxed">
            &ldquo;From the first conversation to the final flourish — every service is delivered with the same unwavering standard of excellence.&rdquo;
          </p>
        </section>

        {/* Services Grid */}
        <section className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={s.name}
              className="border border-gold/40 overflow-hidden"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 3) * 0.1, duration: 0.7 }}
              whileHover={{ y: -6, boxShadow: "0 16px 48px hsl(350 25% 30% / 0.12)" }}
              data-testid={`service-card-${i}`}
            >
              <div className="aspect-[16/9]" style={{ backgroundImage: `url(${images[i % images.length]})`, backgroundSize: "cover", backgroundPosition: "center" }} />
              <div className="p-6">
                <p className="section-label mb-2">{s.tag}</p>
                <h3 className="font-serif text-xl mb-3">{s.name}</h3>
                <p className="font-sans text-sm font-light text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
            </motion.div>
          ))}
        </section>

        {/* CTA */}
        <section className="py-24 text-center border-t border-border/40">
          <p className="section-label mb-4">Begin Your Celebration</p>
          <h2 className="font-serif text-4xl lg:text-6xl mb-6">Ready to start planning?</h2>
          <p className="font-sans font-light text-muted-foreground text-sm mb-10 max-w-md mx-auto">
            Every great celebration begins with a single conversation. Tell us your vision and we&rsquo;ll tell you what&rsquo;s possible.
          </p>
          <Link href="/contact">
            <motion.button
              className="px-10 py-4 bg-primary text-primary-foreground section-label"
              whileHover={{ scale: 1.03 }}
              data-testid="btn-services-inquire"
            >
              Request an Inquiry
            </motion.button>
          </Link>
        </section>
      </div>

      <Footer />
    </div>
  );
}
