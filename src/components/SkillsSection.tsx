import { motion } from "framer-motion";
import { Code, Database, Terminal, Globe, Cpu, Shield, Smartphone } from "lucide-react";
import { AnimatedSection, staggerContainer, staggerItem } from "./AnimatedSection";

const skillCategories = [
  { title: "Languages", icon: Code, skills: ["JavaScript", "Python", "Java", "C", "HTML", "CSS"] },
  { title: "Databases", icon: Database, skills: ["MySQL", "JSON", "Database Design", "SQL Queries"] },
  { title: "Tools & IDEs", icon: Terminal, skills: ["VS Code", "Eclipse", "Power BI", "Git", "MySQL Workbench"] },
  { title: "Web Technologies", icon: Globe, skills: ["Flask", "Streamlit", "REST APIs", "Tomcat Apache"] },
  { title: "AI & ML", icon: Cpu, skills: ["Hugging Face", "Google Gemini", "NLP", "Transformers"] },
  { title: "Mobile Development", icon: Smartphone, skills: ["Flutter", "Dart"] },
  { title: "Systems & Security", icon: Shield, skills: ["Linux", "Windows", "Networking", "TCP/IP", "CCNA"] },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 hex-pattern" />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
      
      <div className="container mx-auto px-6 relative">
        <AnimatedSection className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <Terminal className="w-5 h-5 text-primary" />
            <span className="font-mono text-sm text-primary">02 // SKILLS</span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <h2 className="text-display-lg font-display">
              Technical <span className="text-gradient neon-text">Arsenal</span>
            </h2>
            <p className="text-muted-foreground max-w-md text-lg">
              A diverse toolkit built through continuous learning and hands-on experience.
            </p>
          </div>
        </AnimatedSection>

        <motion.div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" variants={staggerContainer} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }}>
          {skillCategories.map((category, index) => (
            <motion.div key={index} variants={staggerItem} className="group relative">
              <div className="relative p-8 glass rounded-xl border border-primary/20 hover:border-primary/50 hover:shadow-neon transition-all duration-500">
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 group-hover:shadow-neon transition-all duration-300">
                    <category.icon className="w-7 h-7 text-primary" />
                  </div>
                  <span className="font-mono text-xs text-muted-foreground">0{index + 1}</span>
                </div>
                <h3 className="text-xl font-bold mb-5">{category.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <span key={skillIndex} className="px-3 py-1.5 text-sm font-mono bg-secondary/80 text-secondary-foreground rounded-md border border-border hover:border-primary/50 hover:text-primary transition-colors cursor-default">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;
