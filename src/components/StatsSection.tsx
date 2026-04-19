import { motion } from "framer-motion";
import { AnimatedCounter, RevealContainer, RevealItem } from "./ui/motion-primitives";
import { Shield, Code, Award, GraduationCap } from "lucide-react";

const stats = [
  { value: 4, suffix: "+", label: "Years Experience", icon: Shield },
  { value: 10, suffix: "+", label: "Projects Built", icon: Code },
  { value: 5, suffix: "", label: "Certifications", icon: Award },
  { value: 8.5, suffix: "", label: "Current CGPA", icon: GraduationCap },
];

const StatsSection = () => {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 hex-pattern opacity-50" />
      
      <div className="container mx-auto px-6 relative">
        <RevealContainer className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <RevealItem key={index} className="text-center">
              <motion.div className="group" whileHover={{ scale: 1.05 }} transition={{ duration: 0.3 }}>
                <div className="w-12 h-12 mx-auto mb-4 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 group-hover:shadow-neon transition-all duration-300">
                  <stat.icon className="w-6 h-6 text-primary" />
                </div>
                <div className="text-4xl md:text-5xl font-mono font-bold text-foreground mb-2">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} duration={2.5} />
                </div>
                <p className="text-sm text-muted-foreground font-mono uppercase tracking-wider">
                  {stat.label}
                </p>
                <motion.div 
                  className="w-12 h-0.5 bg-gradient-to-r from-primary to-accent mx-auto mt-4"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + index * 0.1, duration: 0.6 }}
                />
              </motion.div>
            </RevealItem>
          ))}
        </RevealContainer>
      </div>
    </section>
  );
};

export default StatsSection;
