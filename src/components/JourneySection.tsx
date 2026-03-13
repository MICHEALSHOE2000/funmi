import { motion } from "framer-motion";
import { Briefcase, TrendingUp, Award, Building2 } from "lucide-react";

const milestones = [
  {
    icon: Briefcase,
    title: "Customer Service Professional",
    description: "Started her career building strong client relationships and mastering customer engagement.",
  },
  {
    icon: TrendingUp,
    title: "Head of Marketing",
    description: "Transitioned into sales and marketing, rising to lead marketing strategy and execution.",
  },
  {
    icon: Award,
    title: "Chief Operating Officer",
    description: "Headhunted as COO, revolutionizing sales, marketing, and general operations across the organization.",
  },
  {
    icon: Building2,
    title: "MD/CEO — Light Way Homes",
    description: "Founded Light Way Homes and Investment Limited in 2023, leading the charge to bridge Nigeria's housing deficit.",
  },
];

const JourneySection = () => {
  return (
    <section className="py-24 gradient-navy">
      <div className="container mx-auto px-6 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-gold font-body text-sm tracking-[0.3em] uppercase mb-3">
            Career Journey
          </p>
          <h2 className="font-display text-4xl font-bold text-cream mb-4">
            15+ Years of Excellence
          </h2>
          <div className="w-16 h-1 gradient-gold mx-auto" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {milestones.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15 }}
              className="relative group"
            >
              <div className="bg-navy-light/50 border border-gold/20 rounded-lg p-8 h-full hover:border-gold/50 transition-colors">
                <div className="w-14 h-14 gradient-gold rounded-lg flex items-center justify-center mb-6">
                  <item.icon className="w-7 h-7 text-navy" />
                </div>
                <h3 className="font-display text-xl font-semibold text-cream mb-3">
                  {item.title}
                </h3>
                <p className="text-cream/60 font-body text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
              {idx < milestones.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gold/30" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default JourneySection;
