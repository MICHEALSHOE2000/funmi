import { motion } from "framer-motion";
import officeImage from "@/assets/funmilola-office.jpg";

const AboutSection = () => {
  return (
    <section id="about" className="py-24 bg-cream">
      <div className="container mx-auto px-6 lg:px-16">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="relative">
              <img
                src={officeImage}
                alt="Funmilola in her office"
                className="w-full h-[500px] object-cover object-top rounded-lg shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 w-32 h-32 border-4 border-gold rounded-lg hidden lg:block" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <p className="text-gold font-body text-sm tracking-[0.3em] uppercase mb-3">
              About
            </p>
            <h2 className="font-display text-4xl font-bold text-navy mb-6">
              A Trail Blazer in<br />Real Estate
            </h2>
            <div className="w-16 h-1 gradient-gold mb-6" />
            <p className="text-muted-foreground font-body leading-relaxed mb-4">
              Funmilola is an astute real estate professional with over 15 years of 
              industry experience. Starting as a customer service professional, her 
              enthusiasm and excellent relationship management propelled her into 
              sales and marketing, where she has continued to blaze the trail.
            </p>
            <p className="text-muted-foreground font-body leading-relaxed mb-4">
              Her competence led to holding the position of Head of Marketing, and 
              later being headhunted as Chief Operating Officer, where she revolutionized 
              sales, marketing, and general operations—ensuring processes drive 
              organizational performance and growth.
            </p>
            <p className="text-muted-foreground font-body leading-relaxed">
              She is an entrepreneur, investor, avid reader, and a stickler for excellence. 
              A leader per excellence who likes to positively impact people.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
