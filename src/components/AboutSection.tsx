import { motion } from "framer-motion";
import { GraduationCap, MapPin, Briefcase, Star, ArrowUpRight, Terminal, Code } from "lucide-react";
import { AnimatedSection, staggerContainer, staggerItem } from "./AnimatedSection";

const education = [
  { degree: "Masters of Computer Application", institution: "CMR Institute of Technology, Bangalore", year: "2024 - 2026", grade: "8.60 CGPA", current: false },
  { degree: "Bachelors of Computer Application", institution: "Vivekananda Institute of Management", year: "2021 - 2024", grade: "8.56 CGPA", current: false },
];

const highlights = [
  { icon: GraduationCap, label: "Education", value: "MCA Graduate" },
  { icon: MapPin, label: "Location", value: "Bengaluru" },
  { icon: Briefcase, label: "Experience", value: "4+ Years" },
  { icon: Star, label: "Status", value: "Open to IT / IT+Non-IT Roles" },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 cyber-grid" />
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/[0.03] to-transparent" />
      
      <div className="container mx-auto px-6 relative">
        <AnimatedSection className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <Terminal className="w-5 h-5 text-primary" />
            <span className="font-mono text-sm text-primary">01 // ABOUT</span>
          </div>
          <h2 className="text-display-lg font-display">
            Building the <span className="text-gradient neon-text">future</span>,<br />
            one line at a time.
          </h2>
        </AnimatedSection>

        <div className="grid lg:grid-cols-12 gap-16">
          <AnimatedSection delay={0.1} className="lg:col-span-7">
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed mb-12">
              <p>I'm an MCA graduate with a strong foundation in computer applications and programming. I'm eager to enhance my technical and problem-solving skills through hands-on experience.</p>
              <p>My journey has taken me through various domains including web development, AI/ML projects, and software engineering.</p>
              <p>I'm passionate about applying my knowledge in real-world projects and making meaningful contributions to the tech industry.</p>
            </div>

            <motion.div className="grid grid-cols-2 md:grid-cols-4 gap-4" variants={staggerContainer} initial="hidden" whileInView="show" viewport={{ once: true }}>
              {highlights.map((item, index) => (
                <motion.div
                  key={index}
                  variants={staggerItem}
                  className="group p-5 glass rounded-xl border border-primary/20 hover:border-primary/50 hover:shadow-neon transition-all duration-500"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <p className="text-xs text-muted-foreground mb-1 font-mono uppercase tracking-wider">{item.label}</p>
                  <p className="font-semibold">{item.value}</p>
                </motion.div>
              ))}
            </motion.div>
          </AnimatedSection>

          <AnimatedSection delay={0.2} className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-8">
              <Code className="w-5 h-5 text-primary" />
              <h3 className="text-xl font-display font-bold">Education</h3>
            </div>

            <motion.div className="space-y-4" variants={staggerContainer} initial="hidden" whileInView="show" viewport={{ once: true }}>
              {education.map((edu, index) => (
                <motion.div
                  key={index}
                  variants={staggerItem}
                  className={`relative p-6 glass rounded-xl border-2 transition-all duration-500 hover:shadow-neon ${
                    edu.current ? "border-primary/50" : "border-border hover:border-primary/30"
                  }`}
                >
                  {edu.current && (
                    <div className="absolute -top-3 -right-3 px-3 py-1 bg-primary text-primary-foreground text-xs font-mono font-bold rounded-md shadow-neon">
                      ACTIVE
                    </div>
                  )}
                  <div className="flex items-start justify-between mb-3">
                    <span className="font-mono text-xs text-muted-foreground">{edu.year}</span>
                    <ArrowUpRight className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <h4 className="font-bold text-lg mb-2">{edu.degree}</h4>
                  <p className="text-sm text-muted-foreground mb-4">{edu.institution}</p>
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-primary/10 rounded-md border border-primary/20">
                    <Star className="w-3 h-3 text-primary" />
                    <span className="text-sm font-mono font-semibold text-primary">{edu.grade}</span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
