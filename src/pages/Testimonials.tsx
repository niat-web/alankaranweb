import { motion } from "framer-motion";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";

const testimonials = [
  {
    quote: "Alankaran didn't just plan our wedding — they created an experience that will live in our hearts forever. Every detail, every bloom, every moment of light was deliberate and breathtaking.",
    client: "Divya & Karan",
    location: "Jodhpur, Rajasthan",
    date: "February 2024",
  },
  {
    quote: "Every element was curated with such precision and love. Our Udaipur wedding was a dream realized — a dream we didn't even know we had until Alankaran showed us what was possible.",
    client: "Priya & Arjun",
    location: "Udaipur, Rajasthan",
    date: "March 2024",
  },
  {
    quote: "The mandap was beyond imagination. Our guests gasped as they entered the venue. I had to remind myself that this was actually happening — it felt too beautiful to be real.",
    client: "Meera & Rohit",
    location: "Goa",
    date: "January 2024",
  },
  {
    quote: "From intimate mehendi to grand reception — everything was flawlessly executed. Alankaran managed every detail so we could simply be present and enjoy every single moment.",
    client: "Ananya & Vikram",
    location: "Jaipur, Rajasthan",
    date: "November 2023",
  },
  {
    quote: "Alankaran understood our vision before we could even articulate it. They are true artists — the kind who listen not just to your words but to what you feel when you close your eyes and dream.",
    client: "Shreya & Dev",
    location: "Mumbai, Maharashtra",
    date: "December 2023",
  },
  {
    quote: "The florals, the lighting, the textures — it all felt like walking into a fairy tale. Six months later, our guests are still talking about the beauty of that evening. Some have cried remembering it.",
    client: "Kavya & Raj",
    location: "Delhi",
    date: "October 2023",
  },
];

export default function Testimonials() {
  return (
    <div className="bg-background text-foreground">
      <SEO 
        title="Client Testimonials" 
        description="Hear from our couples. Read testimonials and reviews about Alankaran's luxury wedding planning and decor services."
      />
      {/* Hero */}
      <section className="relative h-[55vh] flex items-end pb-20 overflow-hidden">
        <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, hsl(10 30% 84%) 0%, hsl(43 25% 88%) 50%, hsl(45 30% 80%) 100%)" }} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to top, hsl(var(--background)) 0%, transparent 60%)" }} />
        <div className="relative max-w-screen-xl mx-auto px-6 lg:px-12">
          <motion.p className="section-label mb-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>Client Love</motion.p>
          <motion.h1 className="font-serif text-5xl lg:text-8xl leading-[0.9]" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 1 }}>
            Words of Love
          </motion.h1>
        </div>
      </section>

      <div className="max-w-screen-xl mx-auto px-6 lg:px-12 py-16">
        {/* Intro quote */}
        <div className="border-b border-border/40 pb-16 mb-16 text-center">
          <p className="font-serif text-xl lg:text-2xl italic text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            &ldquo;The greatest measure of our work is not the photographs — it&rsquo;s the way our couples feel when they close their eyes and remember their day.&rdquo;
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.client}
              className="p-8 border border-gold/40"
              style={{ background: i % 2 === 0 ? "hsl(var(--secondary) / 0.3)" : "hsl(var(--muted) / 0.3)" }}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 3) * 0.12, duration: 0.7 }}
              whileHover={{ y: -4 }}
              data-testid={`testimonial-card-${i}`}
            >
              {/* Gold quote mark */}
              <div className="font-serif text-7xl leading-none mb-4" style={{ color: "hsl(45 30% 68%)", fontFamily: "Georgia, serif" }}>
                &ldquo;
              </div>
              <p className="font-sans text-sm font-light leading-relaxed text-foreground mb-8" style={{ lineHeight: "1.9" }}>
                {t.quote}
              </p>
              <div className="h-px mb-5" style={{ background: "hsl(45 30% 78%)" }} />
              <p className="font-serif text-base mb-1">{t.client}</p>
              <p className="section-label mb-0.5">{t.location}</p>
              <p className="font-sans text-xs font-light text-muted-foreground">{t.date}</p>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-24 py-20 text-center border-t border-border/40">
          <p className="section-label mb-4">Begin Your Story</p>
          <h2 className="font-serif text-4xl lg:text-5xl mb-6">Ready to become part of the Alankaran story?</h2>
          <motion.a href="/contact">
            <motion.button
              className="px-10 py-4 bg-primary text-primary-foreground section-label"
              whileHover={{ scale: 1.03 }}
              data-testid="btn-testimonials-contact"
            >
              Start the Conversation
            </motion.button>
          </motion.a>
        </div>
      </div>

      <Footer />
    </div>
  );
}
