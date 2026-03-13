import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contact" className="py-24 gradient-navy">
      <div className="container mx-auto px-6 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto"
        >
          <p className="text-gold font-body text-sm tracking-[0.3em] uppercase mb-3">
            Get in Touch
          </p>
          <h2 className="font-display text-4xl font-bold text-cream mb-4">
            Let's Connect
          </h2>
          <div className="w-16 h-1 gradient-gold mx-auto mb-8" />
          <p className="text-cream/70 font-body leading-relaxed mb-12">
            Whether you're looking for real estate investment opportunities or want 
            to collaborate, I'd love to hear from you.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <a
              href="mailto:info@lightwayhomes.com"
              className="flex items-center gap-3 px-6 py-3 border border-gold/30 rounded-lg text-cream hover:border-gold/60 transition-colors font-body text-sm"
            >
              <Mail className="w-5 h-5 text-gold" />
              info@lightwayhomes.com
            </a>
            <a
              href="tel:+2348000000000"
              className="flex items-center gap-3 px-6 py-3 border border-gold/30 rounded-lg text-cream hover:border-gold/60 transition-colors font-body text-sm"
            >
              <Phone className="w-5 h-5 text-gold" />
              Contact Us
            </a>
            <div className="flex items-center gap-3 px-6 py-3 border border-gold/30 rounded-lg text-cream font-body text-sm">
              <MapPin className="w-5 h-5 text-gold" />
              Lagos, Nigeria
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
