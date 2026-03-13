import { motion } from "framer-motion";
import { GraduationCap, BookOpen, Award } from "lucide-react";
import portraitImage from "@/assets/funmilola-portrait.jpg";

const EducationSection = () => {
  return (
    <section id="education" className="py-24 bg-cream">
      <div className="container mx-auto px-6 lg:px-16">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-gold font-body text-sm tracking-[0.3em] uppercase mb-3">
              Education & Credentials
            </p>
            <h2 className="font-display text-4xl font-bold text-navy mb-8">
              Academic Excellence
            </h2>

            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 gradient-gold rounded-lg flex items-center justify-center shrink-0">
                  <GraduationCap className="w-6 h-6 text-navy" />
                </div>
                <div>
                  <h4 className="font-display text-lg font-semibold text-navy">
                    B.Sc. Political Science
                  </h4>
                  <p className="text-muted-foreground font-body text-sm">University of Ilorin</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 gradient-gold rounded-lg flex items-center justify-center shrink-0">
                  <BookOpen className="w-6 h-6 text-navy" />
                </div>
                <div>
                  <h4 className="font-display text-lg font-semibold text-navy">
                    Executive MBA (In Progress)
                  </h4>
                  <p className="text-muted-foreground font-body text-sm">Rome Business School</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 gradient-gold rounded-lg flex items-center justify-center shrink-0">
                  <Award className="w-6 h-6 text-navy" />
                </div>
                <div>
                  <h4 className="font-display text-lg font-semibold text-navy">
                    NIPR Member
                  </h4>
                  <p className="text-muted-foreground font-body text-sm">
                    Nigerian Institute of Public Relations
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="hidden lg:block"
          >
            <div className="relative">
              <img
                src={portraitImage}
                alt="Funmilola portrait"
                className="w-full h-[500px] object-cover object-top rounded-lg shadow-2xl"
              />
              <div className="absolute -top-6 -left-6 w-32 h-32 border-4 border-gold rounded-lg" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
