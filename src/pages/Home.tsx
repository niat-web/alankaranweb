import { useState, useEffect, useRef, lazy, Suspense } from "react";
import { Link } from "wouter";
import { motion, useSpring, useTransform } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";

gsap.registerPlugin(ScrollTrigger);

const HeroCanvas = lazy(() => import("@/components/HeroCanvas"));
const DecorCanvas = lazy(() => import("@/components/DecorCanvas"));

const services = [
  { name: "Wedding Planning", desc: "From vision to reality — every detail orchestrated with precision and care." },
  { name: "Luxury Wedding Decor", desc: "Bespoke environments crafted from the finest materials and floral artistry." },
  { name: "Floral Styling", desc: "Living sculptures of bloom, fragrance, and texture that define a space." },
  { name: "Mandap Design", desc: "Sacred ceremonial spaces elevated into architectural masterpieces." },
  { name: "Engagement Decor", desc: "Intimate celebrations adorned with warmth, softness, and intention." },
  { name: "Reception Styling", desc: "Grand, luminous evenings designed to be felt long after the last dance." },
  { name: "Royal Theme Weddings", desc: "The grandeur of Indian royalty, reimagined for the modern celebration." },
  { name: "Wedding Stage Design", desc: "Statement stages that command presence and frame every photograph." },
  { name: "Bridal Entry Concepts", desc: "Arrivals so breathtaking, every guest will pause in silence." },
  { name: "Custom Event Styling", desc: "Singular creative vision applied to every facet of your celebration." },
];

const themes = [
  { name: "Rajasthani Royal", sub: "Desert gold & palace grandeur" },
  { name: "Mughal Garden", sub: "Symmetry, blooms & marble luxury" },
  { name: "Contemporary Luxe", sub: "Editorial precision meets warmth" },
  { name: "Temple Floristry", sub: "Sacred devotion meets living art" },
  { name: "Nawabi Elegance", sub: "Lucknow courts & chikan refinement" },
];

const stories = [
  { couple: "Priya & Arjun", date: "March 2024", location: "Udaipur, Rajasthan", theme: "Royal Palace" },
  { couple: "Meera & Rohit", date: "January 2024", location: "Goa", theme: "Coastal Elegance" },
  { couple: "Ananya & Vikram", date: "November 2023", location: "Jaipur Palace", theme: "Mughal Garden" },
];

const testimonials = [
  { text: "Alankaran turned our dream into reality. Every detail was beyond what we imagined.", client: "Priya & Arjun", location: "Udaipur" },
  { text: "The mandap design was breathtaking. Our guests are still talking about it months later.", client: "Meera & Rohit", location: "Goa" },
  { text: "From the first consultation to the last petal, the attention to detail was extraordinary.", client: "Ananya & Vikram", location: "Jaipur" },
];

// Luxury image blocks
function WeddingImage({ image, aspectClass = "aspect-[4/5]", label = "" }: { image: string; aspectClass?: string; label?: string }) {
  return (
    <div className={`${aspectClass} relative overflow-hidden bg-muted`}>
      <img src={image} alt={label || "Wedding Decor"} className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
      <div className="absolute inset-0 flex items-end p-4 z-10" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.4), transparent 50%)" }}>
        {label && <span className="section-label text-white/90">{label}</span>}
      </div>
    </div>
  );
}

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

const videos = [
  "https://assets.mixkit.co/videos/preview/mixkit-wedding-couple-kissing-under-a-floral-arch-44167-large.mp4",
  "https://assets.mixkit.co/videos/preview/mixkit-bride-and-groom-holding-hands-and-walking-in-a-park-44169-large.mp4",
  "https://assets.mixkit.co/videos/preview/mixkit-groom-and-bride-having-a-romantic-moment-44155-large.mp4",
];

export default function Home() {
  const [mouseX, setMouseX] = useState(0);
  const [mouseY, setMouseY] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [decorMouseX, setDecorMouseX] = useState(0);
  const [decorMouseY, setDecorMouseY] = useState(0);

  const springX = useSpring(0, { stiffness: 60, damping: 20 });
  const springY = useSpring(0, { stiffness: 60, damping: 20 });
  const heroMoveX = useTransform(springX, [-1, 1], [-18, 18]);
  const heroMoveY = useTransform(springY, [-1, 1], [-10, 10]);

  const servicesRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);
  const showcaseRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    const onMouse = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = (e.clientY / window.innerHeight) * 2 - 1;
      setMouseX(x);
      setMouseY(y);
      springX.set(x);
      springY.set(y);
    };
    window.addEventListener("mousemove", onMouse);
    return () => window.removeEventListener("mousemove", onMouse);
  }, [springX, springY]);

  useEffect(() => {
    if (!servicesRef.current) return;
    const cards = servicesRef.current.querySelectorAll(".service-card");
    gsap.fromTo(cards,
      { y: 50, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 0.8, stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: { trigger: servicesRef.current, start: "top 80%", once: true }
      }
    );
  }, []);

  useEffect(() => {
    if (!aboutRef.current) return;
    gsap.fromTo(aboutRef.current.querySelectorAll(".reveal-text"),
      { y: 40, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 1, stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: { trigger: aboutRef.current, start: "top 75%", once: true }
      }
    );
  }, []);

  return (
    <div className="bg-background text-foreground overflow-x-hidden">
      <SEO 
        title="Luxury Event Styling & Floral Design" 
        description="Alankaran creates luxurious wedding decor, floral styling, and immersive celebrations inspired by Indian heritage, romance, and modern editorial beauty."
      />
      {/* ─── HERO ─── */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* On mobile: static hero image (avoids loading ~600KB Three.js on mobile)
            On desktop: interactive 3D canvas */}
        <div className="absolute inset-0 z-0">
          {isMobile ? (
            <img
              src="/images/hero-mandap.webp"
              alt="Luxury wedding mandap by Alankaran"
              className="absolute inset-0 w-full h-full object-cover"
              // fetchpriority hints to browser this is the LCP element
              fetchPriority="high"
              decoding="async"
              width={800}
              height={1067}
            />
          ) : (
            <Suspense fallback={null}>
              <HeroCanvas mouseX={mouseX} mouseY={mouseY} isMobile={isMobile} />
            </Suspense>
          )}
        </div>

        {/* Gradient overlay */}
        <div
          className="absolute inset-0 z-10"
          style={{
            background: "linear-gradient(135deg, hsl(350 25% 30% / 0.15) 0%, transparent 50%, hsl(43 25% 96% / 0.4) 100%)",
          }}
        />
        <div
          className="absolute bottom-0 left-0 right-0 h-48 z-10"
          style={{ background: "linear-gradient(to top, hsl(var(--background)), transparent)" }}
        />

        {/* Content */}
        <div className="relative z-20 max-w-screen-xl mx-auto px-6 lg:px-12 text-center">
          <motion.p
            className="section-label mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Luxury Wedding Experiences
          </motion.p>

          <motion.h1
            className="font-serif text-4xl md:text-6xl lg:text-8xl leading-[0.9] tracking-tight text-foreground mb-6"
            style={{ x: heroMoveX, y: heroMoveY }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            Designing Royal Wedding
            <br />
            <em className="font-serif not-italic" style={{ color: "hsl(350 25% 38%)" }}>
              Experiences
            </em>{" "}
            With Timeless Elegance
          </motion.h1>

          <motion.p
            className="font-sans font-light text-muted-foreground max-w-2xl mx-auto text-base md:text-lg leading-relaxed mb-10"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.7 }}
          >
            Alankaran creates luxurious wedding decor, floral styling, and immersive celebrations inspired by Indian heritage, romance, and modern editorial beauty.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.0 }}
          >
            <Link href="/wedding-stories">
              <motion.button
                className="px-8 py-4 bg-primary text-primary-foreground font-sans font-light tracking-widest text-xs uppercase"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                data-testid="btn-explore-weddings"
              >
                Explore Our Weddings
              </motion.button>
            </Link>
            <Link href="/contact">
              <motion.button
                className="px-8 py-4 border border-foreground text-foreground font-sans font-light tracking-widest text-xs uppercase hover:bg-foreground hover:text-background transition-colors"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                data-testid="btn-plan-celebration"
              >
                Plan Your Celebration
              </motion.button>
            </Link>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <span className="section-label">Scroll</span>
          <motion.div
            className="w-px h-10 bg-current opacity-30"
            animate={{ scaleY: [1, 0.3, 1] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          />
        </motion.div>
      </section>

      {/* ─── LUXURY SHOWCASE ─── */}
      <section className="py-24 lg:py-32 max-w-screen-xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 relative">
          <div className="col-span-1 space-y-3">
            <WeddingImage image={images[0]} aspectClass="aspect-[3/4]" />
            <WeddingImage image={images[4]} aspectClass="aspect-square" />
          </div>
          <div className="col-span-1 space-y-3 mt-12">
            <WeddingImage image={images[1]} aspectClass="aspect-[4/5]" />
            <WeddingImage image={images[5]} aspectClass="aspect-[3/4]" />
          </div>
          <div className="col-span-2 md:col-span-1 flex flex-col justify-center items-start px-4 md:px-8">
            <p className="section-label mb-4">Our Work</p>
            <h2 className="font-serif text-5xl lg:text-7xl leading-[0.95] tracking-tight mb-6">
              Crafted<br />With<br /><em className="not-italic" style={{ color: "hsl(350 25% 38%)" }}>Intention</em>
            </h2>
            <p className="font-sans font-light text-muted-foreground text-sm leading-relaxed mb-6">
              Every arrangement, every fabric drape, every candlelit moment — chosen with deliberate creative intent.
            </p>
            <div className="w-12 h-px bg-current opacity-20" />
          </div>
        </div>
      </section>

      {/* Gold divider */}
      <div className="max-w-screen-xl mx-auto px-6 lg:px-12">
        <div className="h-px" style={{ background: "hsl(45 30% 80%)" }} />
      </div>

      {/* ─── ABOUT PREVIEW ─── */}
      <section ref={aboutRef} className="py-24 lg:py-36 max-w-screen-xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="section-label mb-6 reveal-text">Our Philosophy</p>
            <h2 className="font-serif text-4xl lg:text-6xl leading-[1.0] tracking-tight mb-8 reveal-text">
              Where Heritage Meets<br />
              <em className="not-italic" style={{ color: "hsl(350 25% 38%)" }}>Modern Romance</em>
            </h2>
            <Link href="/about">
              <motion.button
                className="reveal-text mt-4 px-8 py-3 border border-primary text-primary section-label hover:bg-primary hover:text-primary-foreground transition-colors"
                whileHover={{ scale: 1.02 }}
                data-testid="btn-our-story"
              >
                Our Story
              </motion.button>
            </Link>
          </div>
          <div className="space-y-6">
            {[
              "Every celebration is composed like a work of art.",
              "Florals, textures, rituals, and spaces are designed into one cinematic experience.",
              "From intimate ceremonies to grand royal weddings, every detail is curated with grace.",
              "We don't decorate spaces — we compose experiences.",
            ].map((text, i) => (
              <div key={i} className="reveal-text">
                <div className="h-px mb-4" style={{ background: "hsl(45 30% 80%)" }} />
                <p className="font-serif text-lg lg:text-xl leading-relaxed" style={{ fontStyle: "italic" }}>
                  &ldquo;{text}&rdquo;
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SERVICES ─── */}
      <section className="py-24 lg:py-32 bg-muted/30">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <p className="section-label mb-4">What We Do</p>
            <h2 className="font-serif text-4xl lg:text-6xl tracking-tight">Signature Services</h2>
          </div>
          <div
            ref={servicesRef}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4"
          >
            {services.map((s, i) => (
              <motion.div
                key={s.name}
                className="service-card border border-gold/40 p-5 bg-background cursor-pointer opacity-0"
                whileHover={{ y: -6, boxShadow: "0 12px 40px hsl(350 25% 30% / 0.12)" }}
                transition={{ duration: 0.3 }}
                data-testid={`card-service-${i}`}
              >
                <div
                  className="w-full aspect-[4/3] mb-4"
                  style={{ backgroundImage: `url(${images[i % images.length]})`, backgroundSize: "cover", backgroundPosition: "center" }}
                />
                <h3 className="font-serif text-base mb-2">{s.name}</h3>
                <p className="font-sans text-xs leading-relaxed text-muted-foreground" style={{ fontWeight: 300 }}>
                  {s.desc}
                </p>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/services">
              <motion.button
                className="px-10 py-4 border border-foreground section-label hover:bg-foreground hover:text-background transition-colors"
                whileHover={{ scale: 1.02 }}
                data-testid="btn-all-services"
              >
                View All Services
              </motion.button>
            </Link>
          </div>
        </div>
      </section>

      {/* ─── ROYAL THEMES ─── */}
      <section className="py-24 lg:py-32">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-12">
          <p className="section-label mb-4 text-center">Collections</p>
          <h2 className="font-serif text-4xl lg:text-6xl text-center mb-16">Royal Wedding Themes</h2>
          <div className="flex overflow-x-auto gap-4 pb-4 snap-x snap-mandatory scrollbar-hide">
            {themes.map((t, i) => (
              <motion.div
                key={t.name}
                className="flex-none snap-center w-72 md:w-80"
                whileHover={{ scale: 1.02 }}
                data-testid={`card-theme-${i}`}
              >
                <div
                  className="aspect-[3/4] relative overflow-hidden"
                  style={{ backgroundImage: `url(${images[(i + 2) % images.length]})`, backgroundSize: "cover", backgroundPosition: "center" }}
                >
                  <div
                    className="absolute inset-0 flex flex-col justify-end p-6"
                    style={{ background: "linear-gradient(to top, hsl(150 15% 10% / 0.7) 0%, transparent 60%)" }}
                  >
                    <h3 className="font-serif text-2xl text-white mb-1">{t.name}</h3>
                    <p className="font-sans text-xs text-white/70" style={{ fontWeight: 300 }}>{t.sub}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gold divider */}
      <div className="max-w-screen-xl mx-auto px-6 lg:px-12">
        <div className="h-px" style={{ background: "hsl(45 30% 80%)" }} />
      </div>

      {/* ─── 3D DECOR EXPERIENCE ─── */}
      <section className="py-24 lg:py-36">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="section-label mb-4">Immersive Design</p>
              <h2 className="font-serif text-4xl lg:text-6xl leading-tight mb-6">
                Experience the<br />
                <em className="not-italic" style={{ color: "hsl(350 25% 38%)" }}>Extraordinary</em>
              </h2>
              <p className="font-sans font-light text-muted-foreground text-sm leading-relaxed mb-8 max-w-md">
                Our design process is tactile, immersive, and deeply considered. Every material is chosen not just to be seen, but to be felt.
              </p>
              <Link href="/services">
                <motion.button
                  className="px-8 py-3 border border-foreground section-label hover:bg-foreground hover:text-background transition-colors"
                  whileHover={{ scale: 1.02 }}
                  data-testid="btn-discover-services"
                >
                  Discover Our Process
                </motion.button>
              </Link>
            </div>
            <div
              className="h-96 lg:h-[500px]"
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                setDecorMouseX((e.clientX - rect.left) / rect.width * 2 - 1);
                setDecorMouseY((e.clientY - rect.top) / rect.height * 2 - 1);
              }}
            >
              <Suspense fallback={<div className="w-full h-full img-placeholder" />}>
                <DecorCanvas mouseX={decorMouseX} mouseY={decorMouseY} isMobile={isMobile} />
              </Suspense>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CINEMATIC IMAGE GRID ─── */}
      <section className="py-12 lg:py-20 bg-muted/20">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-3 gap-2 md:gap-3">
            {/* Row 1: wide + tall stack */}
            <div className="col-span-2 relative overflow-hidden" style={{ aspectRatio: "16/9" }}>
              <img src={images[1]} alt="Luxury wedding moment" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
            </div>
            <div className="col-span-1 flex flex-col gap-2 md:gap-3">
              <div className="relative overflow-hidden flex-1">
                <img src={images[2]} alt="Mughal garden wedding" className="w-full h-full object-cover" loading="lazy" />
              </div>
              <div className="relative overflow-hidden flex-1">
                <img src={images[3]} alt="Floral stage design" className="w-full h-full object-cover" loading="lazy" />
              </div>
            </div>
            {/* Row 2: new detail image + wide */}
            <div className="col-span-1 relative overflow-hidden" style={{ aspectRatio: "3/4" }}>
              <img src="/images/mandap_floral_detail.webp" alt="Mandap floral detail" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
            </div>
            <div className="col-span-2 relative overflow-hidden" style={{ aspectRatio: "16/10" }}>
              <img src={images[0]} alt="Royal mandap" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      {/* ─── WEDDING STORIES ─── */}
      <section className="py-24 lg:py-32">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <p className="section-label mb-4">Real Weddings</p>
            <h2 className="font-serif text-4xl lg:text-6xl">Wedding Stories</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stories.map((s, i) => (
              <motion.div
                key={s.couple}
                className="border border-border/50 overflow-hidden"
                whileHover={{ y: -4 }}
                data-testid={`card-story-${i}`}
              >
                <div className="aspect-[4/3]" style={{ backgroundImage: `url(${images[i % images.length]})`, backgroundSize: "cover", backgroundPosition: "center" }} />
                <div className="p-6">
                  <p className="section-label mb-2">{s.date} — {s.location}</p>
                  <h3 className="font-serif text-2xl mb-1">{s.couple}</h3>
                  <p className="font-sans text-xs text-muted-foreground" style={{ fontWeight: 300 }}>{s.theme}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/wedding-stories">
              <motion.button
                className="px-10 py-4 border border-foreground section-label hover:bg-foreground hover:text-background transition-colors"
                whileHover={{ scale: 1.02 }}
                data-testid="btn-all-stories"
              >
                View All Stories
              </motion.button>
            </Link>
          </div>
        </div>
      </section>

      {/* ─── VIDEO REELS ─── */}
      <section className="py-24 lg:py-32 bg-muted/20">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <p className="section-label mb-4">Cinematic Stories</p>
            <h2 className="font-serif text-4xl lg:text-5xl mb-4">Captured Moments, Eternal Stories</h2>
            <p className="font-sans font-light text-muted-foreground text-sm max-w-xl mx-auto">
              From intimate ceremonies to grand royal celebrations — every frame tells a story.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              "/images/cinematic_floral_wedding.webp",
              "/images/coastal_sunset_wedding.webp",
              "/images/royal_palace_reception.webp",
            ].map((src, i) => (
              <motion.div
                key={i}
                className="relative aspect-[4/5] overflow-hidden cursor-pointer group"
                whileHover={{ scale: 1.02 }}
                data-testid={`card-reel-${i}`}
              >
                <img
                  src={src}
                  alt={`Cinematic wedding moment ${i + 1}`}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110"
                  loading="lazy"
                />
                <div
                  className="absolute inset-0 transition-opacity duration-700 opacity-0 group-hover:opacity-100"
                  style={{ background: "linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 40%)" }}
                />
                <div className="absolute inset-0 flex items-end justify-center pb-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  <span className="font-sans text-xs uppercase tracking-widest text-white/90">
                    Discover More
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ─── */}
      <section className="py-24 lg:py-32">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <p className="section-label mb-4">Words of Love</p>
            <h2 className="font-serif text-4xl lg:text-5xl">What Our Couples Say</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                className="p-8 border border-gold/40 bg-secondary/30"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.7 }}
                data-testid={`card-testimonial-${i}`}
              >
                <div className="font-serif text-6xl leading-none mb-4" style={{ color: "hsl(45 30% 70%)" }}>&ldquo;</div>
                <p className="font-sans text-sm leading-relaxed text-foreground mb-6" style={{ fontWeight: 300 }}>
                  {t.text}
                </p>
                <div className="h-px mb-4" style={{ background: "hsl(45 30% 78%)" }} />
                <p className="font-serif text-base">{t.client}</p>
                <p className="section-label mt-1">{t.location}</p>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/testimonials">
              <motion.button
                className="px-10 py-4 border border-foreground section-label hover:bg-foreground hover:text-background transition-colors"
                whileHover={{ scale: 1.02 }}
                data-testid="btn-all-testimonials"
              >
                Read All Testimonials
              </motion.button>
            </Link>
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section
        className="py-32 lg:py-48 flex flex-col items-center justify-center text-center"
        style={{ background: "hsl(150 15% 10%)" }}
      >
        <motion.p
          className="section-label mb-6"
          style={{ color: "hsl(45 30% 55%)" }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Begin Your Journey
        </motion.p>
        <motion.h2
          className="font-serif text-4xl lg:text-7xl mb-6"
          style={{ color: "hsl(43 25% 92%)" }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
        >
          Begin Your Story<br />With Us
        </motion.h2>
        <motion.p
          className="font-sans font-light mb-10 text-lg max-w-md"
          style={{ color: "hsl(43 25% 65%)" }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          Every celebration is composed like a work of art.
        </motion.p>
        <Link href="/contact">
          <motion.button
            className="px-10 py-5 section-label"
            style={{ background: "hsl(45 30% 55%)", color: "hsl(150 15% 10%)" }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            data-testid="btn-cta-book"
          >
            Book Your Consultation
          </motion.button>
        </Link>
      </section>

      <Footer />
    </div>
  );
}
