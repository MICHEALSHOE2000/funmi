import { motion } from "framer-motion";
import heroImage from "@/assets/funmilola-hero.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 gradient-navy" />
      <div className="absolute inset-0 bg-black/30" />

      <div className="container relative z-10 mx-auto px-6 lg:px-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <p className="text-gold font-body text-sm tracking-[0.3em] uppercase mb-4">
              Real Estate Professional · Entrepreneur · Leader
            </p>
            <h1 className="font-display text-5xl md:text-7xl font-bold text-cream leading-tight mb-6">
              Funmilola
            </h1>
            <div className="w-20 h-1 gradient-gold mb-6" />
            <p className="text-cream/80 font-body text-lg leading-relaxed max-w-lg mb-8">
              MD/CEO of Light Way Homes and Investment Limited. Over 15 years of
              industry experience transforming real estate operations and
              bridging Nigeria's housing deficit.
            </p>
            <div className="flex gap-4">
              <a
                href="#about"
                className="inline-block px-8 py-3 gradient-gold text-navy font-body font-semibold text-sm tracking-wider uppercase rounded hover:opacity-90 transition-opacity"
              >
                Discover More
              </a>
              <a
                href="#contact"
                className="inline-block px-8 py-3 border border-gold text-gold font-body font-semibold text-sm tracking-wider uppercase rounded hover:bg-gold/10 transition-colors"
              >
                Get in Touch
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full"
          >
            <div className="relative max-w-2xl mx-auto lg:max-w-none">
              <div className="absolute -inset-4 border-2 border-gold/30 rounded-lg hidden md:block" />
              <img
                src={heroImage}
                alt="Funmilola - Real Estate Professional"
                className="w-full h-[400px] md:h-[500px] lg:h-[600px] object-cover object-top rounded-lg shadow-2xl"
              />
              <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-navy/80 to-transparent rounded-b-lg" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
