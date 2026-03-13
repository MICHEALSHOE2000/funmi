import { motion } from "framer-motion";
import { Home, Shield, Leaf, Users } from "lucide-react";

const features = [
  { icon: Home, label: "Affordable Housing", desc: "Making home ownership accessible without stress or strain" },
  { icon: Shield, label: "Quality Assurance", desc: "Luxurious yet affordable developments built to last" },
  { icon: Leaf, label: "Sustainable Design", desc: "Environmentally friendly construction practices" },
  { icon: Users, label: "Community Living", desc: "Multiple units within colonies for vibrant communities" },
];

const CompanySection = () => {
  return (
    <section id="company" className="py-24 bg-cream-dark">
      <div className="container mx-auto px-6 lg:px-16">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-gold font-body text-sm tracking-[0.3em] uppercase mb-3">
              The Company
            </p>
            <h2 className="font-display text-4xl font-bold text-navy mb-6">
              Light Way Homes &<br />Investment Limited
            </h2>
            <div className="w-16 h-1 gradient-gold mb-6" />
            <p className="text-muted-foreground font-body leading-relaxed mb-4">
              Light Way Homes and Investment Limited is a real estate development company 
              committed to bridging the massive housing deficit in Nigeria. The company 
              offers a new path to home ownership for Nigerians, making it possible to 
              own a home without stress or strain.
            </p>
            <p className="text-muted-foreground font-body leading-relaxed">
              Through a well-crafted concept of developing multiple units within a colony, 
              acquiring affordable, luxurious, sustainable, and environmentally friendly 
              houses for affable customers becomes very easy.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            {features.map((f, idx) => (
              <div
                key={f.label}
                className="bg-cream border border-border rounded-lg p-6 hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 gradient-gold rounded-lg flex items-center justify-center mb-4">
                  <f.icon className="w-6 h-6 text-navy" />
                </div>
                <h4 className="font-display text-lg font-semibold text-navy mb-2">{f.label}</h4>
                <p className="text-muted-foreground font-body text-sm">{f.desc}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CompanySection;
