import { motion } from "framer-motion";
import { Briefcase, Award, CheckCircle, Trophy, ArrowRight, Terminal } from "lucide-react";
import { AnimatedSection, staggerContainer, staggerItem } from "./AnimatedSection";

const experiences = [
  { company: "Quess Corp Ltd (Reliance Jio)", role: "Customer Executive, Sales & Marketing", duration: "3 Years", description: "Managed customer relations, sales operations, and marketing initiatives." },
  { company: "Vision India Pvt Ltd", role: "Customer Executive", duration: "6 months", description: "Handled customer queries and data management operations." },
  { company: "Renu Communication & Transact BPO", role: "Customer Executive", duration: "6 months", description: "Customer service and data entry operations." },
];

const certifications = ["Flutter Mobile Development - Tutedude", "Java Course - Udemy", "Microsoft Power BI - Infosys Springboard", "CCNA - Rooman Technologies (PMKVY)", "Cyber Security - NASSCOM Foundation", "Machine Learning - Infosys Springboard"];

const achievements = ["AI project shortlisted in college exhibition", "Full marks in Artificial Intelligence (BCA)", "Student Club Coordinator"];

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 hex-pattern" />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
      
      <div className="container mx-auto px-6 relative">
        <AnimatedSection className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <Terminal className="w-5 h-5 text-primary" />
            <span className="font-mono text-sm text-primary">04 // EXPERIENCE</span>
          </div>
          <h2 className="text-display-lg font-display">Experience & <span className="text-gradient neon-text">Credentials</span></h2>
        </AnimatedSection>

        <div className="grid lg:grid-cols-12 gap-16">
          <div className="lg:col-span-7">
            <AnimatedSection>
              <div className="flex items-center gap-3 mb-8">
                <Briefcase className="w-5 h-5 text-primary" />
                <h3 className="text-xl font-display font-bold">Work Experience</h3>
              </div>
              <motion.div className="relative space-y-4 pl-8 before:absolute before:left-3 before:top-2 before:bottom-2 before:w-px before:bg-primary/30" variants={staggerContainer} initial="hidden" whileInView="show" viewport={{ once: true }}>
                {experiences.map((exp, index) => (
                  <motion.div key={index} variants={staggerItem} className="relative">
                    <div className="absolute -left-5 top-6 w-2.5 h-2.5 rounded-full bg-primary shadow-neon" />
                    <div className="p-6 glass rounded-xl border border-primary/20 hover:border-primary/50 hover:shadow-neon transition-all duration-500">
                      <div className="flex flex-wrap items-start justify-between gap-4 mb-3">
                        <div>
                          <h4 className="font-bold">{exp.company}</h4>
                          <p className="text-primary font-mono text-sm">{exp.role}</p>
                        </div>
                        <span className="px-3 py-1 bg-secondary text-secondary-foreground text-xs font-mono rounded-md">{exp.duration}</span>
                      </div>
                      <p className="text-muted-foreground text-sm">{exp.description}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatedSection>
          </div>

          <div className="lg:col-span-5 space-y-10">
            <AnimatedSection delay={0.1}>
              <div className="flex items-center gap-3 mb-6">
                <Award className="w-5 h-5 text-primary" />
                <h3 className="text-xl font-display font-bold">Certifications</h3>
              </div>
              <motion.div className="space-y-2" variants={staggerContainer} initial="hidden" whileInView="show" viewport={{ once: true }}>
                {certifications.map((cert, index) => (
                  <motion.div key={index} variants={staggerItem} className="group flex items-center gap-3 p-3 glass rounded-lg border border-primary/20 hover:border-primary/50 hover:shadow-neon transition-all duration-300">
                    <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                    <span className="text-sm font-mono flex-1">{cert}</span>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="flex items-center gap-3 mb-6">
                <Trophy className="w-5 h-5 text-accent" />
                <h3 className="text-xl font-display font-bold">Achievements</h3>
              </div>
              <div className="p-6 glass rounded-xl border border-accent/30">
                <ul className="space-y-3">
                  {achievements.map((achievement, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded bg-accent/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-accent font-mono font-bold text-xs">{index + 1}</span>
                      </div>
                      <span className="text-sm">{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
