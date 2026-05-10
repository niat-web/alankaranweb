import { Link } from "wouter";
import { motion } from "framer-motion";
import { SiFacebook, SiInstagram, SiWhatsapp } from "react-icons/si";
import { useState } from "react";

const services = [
  "Wedding Planning",
  "Luxury Wedding Decor",
  "Floral Styling",
  "Mandap Design",
  "Engagement Decor",
  "Reception Styling",
  "Royal Theme Weddings",
  "Bridal Entry Concepts",
];

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Luxury Services", href: "/services" },

  { label: "Wedding Stories", href: "/wedding-stories" },
  { label: "Gallery", href: "/gallery" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) { setSubscribed(true); setEmail(""); }
  };

  return (
    <footer style={{ background: "hsl(150 15% 9%)", color: "hsl(43 25% 88%)" }}>
      {/* Top section */}
      <div className="max-w-screen-xl mx-auto px-6 lg:px-12 pt-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <p className="font-serif text-2xl tracking-[0.12em] mb-3" style={{ color: "hsl(45 30% 72%)" }}>
              ALANKARAN
            </p>
            <p className="section-label mb-4" style={{ color: "hsl(43 25% 55%)" }}>
              Luxury Wedding Experiences
            </p>
            <p className="font-sans text-sm leading-relaxed" style={{ color: "hsl(43 25% 60%)", fontWeight: 300 }}>
              Crafting royal Indian wedding experiences with timeless elegance, editorial precision, and heartfelt artistry. Every celebration is composed like a work of art.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-4 mt-6">
              {[
                { Icon: SiInstagram, label: "Instagram", href: "https://www.instagram.com/alankaranevents" },
                { Icon: SiFacebook, label: "Facebook", href: "https://www.facebook.com/alankaranevents" },
                { Icon: SiWhatsapp, label: "WhatsApp", href: "https://api.whatsapp.com/send/?phone=918977611886&text=Hi%21+Can+you+provide+me+with+more+information+on+your+event+planning+services%3F&type=phone_number&app_absent=0" },
              ].map(({ Icon, label, href }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 border transition-colors cursor-pointer"
                  style={{ borderColor: "hsl(45 30% 30%)", color: "hsl(43 25% 60%)" }}
                  whileHover={{ borderColor: "hsl(45 30% 60%)", color: "hsl(45 30% 72%)" }}
                  aria-label={label}
                  data-testid={`social-${label.toLowerCase()}`}
                >
                  <Icon size={15} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <p className="section-label mb-6" style={{ color: "hsl(45 30% 60%)" }}>Quick Links</p>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <motion.span
                      className="font-sans text-sm cursor-pointer transition-colors"
                      style={{ color: "hsl(43 25% 55%)", fontWeight: 300 }}
                      whileHover={{ color: "hsl(45 30% 72%)", x: 4 }}
                      data-testid={`footer-link-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                    >
                      {link.label}
                    </motion.span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <p className="section-label mb-6" style={{ color: "hsl(45 30% 60%)" }}>Our Services</p>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s}>
                  <span className="font-sans text-sm" style={{ color: "hsl(43 25% 55%)", fontWeight: 300 }}>{s}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + Newsletter */}
          <div>
            <p className="section-label mb-6" style={{ color: "hsl(45 30% 60%)" }}>Contact</p>
            <div className="space-y-3 mb-8">
              <a href="mailto:chaitanya@alankaran.com" className="block font-sans text-sm hover:underline hover:text-white transition-colors" style={{ color: "hsl(43 25% 55%)", fontWeight: 300 }}>
                chaitanya@alankaran.com
              </a>
              <a href="mailto:chandrika@alankaran.com" className="block font-sans text-sm hover:underline hover:text-white transition-colors" style={{ color: "hsl(43 25% 55%)", fontWeight: 300 }}>
                chandrika@alankaran.com
              </a>
              <a href="tel:+918977611886" className="block font-sans text-sm hover:underline hover:text-white transition-colors" style={{ color: "hsl(43 25% 55%)", fontWeight: 300 }}>
                +91 89776 11886
              </a>
              <a href="tel:+919177210150" className="block font-sans text-sm hover:underline hover:text-white transition-colors" style={{ color: "hsl(43 25% 55%)", fontWeight: 300 }}>
                +91 91772 10150
              </a>
              <a href="tel:+918885441188" className="block font-sans text-sm hover:underline hover:text-white transition-colors" style={{ color: "hsl(43 25% 55%)", fontWeight: 300 }}>
                +91 88854 41188
              </a>
              <a href="https://maps.google.com/?q=Alankaran+Events,+Plot+no:+78,+TNGO's+Colony+Phase+2,+Financial+District,+Gachibowli,+Hyderabad,+Telangana+500046" target="_blank" rel="noopener noreferrer" className="block font-sans text-sm hover:underline hover:text-white transition-colors" style={{ color: "hsl(43 25% 55%)", fontWeight: 300 }}>
                Financial District, Gachibowli, Hyderabad 500046
              </a>
              <p className="block font-sans text-sm" style={{ color: "hsl(43 25% 55%)", fontWeight: 300 }}>
                Mon–Sat, 10AM–7PM IST
              </p>
              <a
                href="https://api.whatsapp.com/send/?phone=918977611886&text=Hi%21+Can+you+provide+me+with+more+information+on+your+event+planning+services%3F&type=phone_number&app_absent=0"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-sans text-xs section-label px-3 py-2 mt-1"
                style={{ background: "hsl(142 50% 30%)", color: "hsl(43 25% 95%)" }}
                data-testid="link-whatsapp"
              >
                💬 Chat on WhatsApp
              </a>
            </div>

            <p className="section-label mb-3" style={{ color: "hsl(45 30% 60%)" }}>Newsletter</p>
            {subscribed ? (
              <p className="font-sans text-sm" style={{ color: "hsl(45 30% 60%)" }}>Thank you for subscribing.</p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex" data-testid="form-newsletter">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  className="flex-1 px-3 py-2 text-xs font-sans bg-transparent border focus:outline-none"
                  style={{
                    borderColor: "hsl(45 30% 25%)",
                    color: "hsl(43 25% 80%)",
                  }}
                  data-testid="input-newsletter-email"
                />
                <button
                  type="submit"
                  className="px-4 py-2 section-label transition-colors"
                  style={{ background: "hsl(45 30% 40%)", color: "hsl(150 15% 10%)" }}
                  data-testid="btn-newsletter-subscribe"
                >
                  Join
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Gold divider */}
      <div className="max-w-screen-xl mx-auto px-6 lg:px-12">
        <div className="h-px" style={{ background: "hsl(45 30% 25%)" }} />
      </div>

      {/* Bottom bar */}
      <div className="max-w-screen-xl mx-auto px-6 lg:px-12 py-6 flex flex-col md:flex-row justify-between items-center gap-2">
        <p className="font-sans text-xs" style={{ color: "hsl(43 25% 40%)", fontWeight: 300 }}>
          &copy; 2024 Alankaran. All rights reserved.
        </p>
        <p className="font-sans text-xs italic" style={{ color: "hsl(45 30% 40%)", fontWeight: 300 }}>
          Where heritage meets modern romance.
        </p>
      </div>
    </footer>
  );
}
