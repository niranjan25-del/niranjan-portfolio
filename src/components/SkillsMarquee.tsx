import { motion } from "framer-motion";
import { Marquee } from "./ui/motion-primitives";
import { Shield, Lock, Key, Database, Server, Wifi } from "lucide-react";

const skills = [
  { name: "JavaScript", icon: null },
  { name: "Python", icon: null },
  { name: "Cybersecurity", icon: Shield },
  { name: "Machine Learning", icon: null },
  { name: "Encryption", icon: Lock },
  { name: "MySQL", icon: Database },
  { name: "REST APIs", icon: Server },
  { name: "Networking", icon: Wifi },
  { name: "Linux", icon: null },
  { name: "Authentication", icon: Key },
];

const SkillsMarquee = () => {
  return (
    <section className="py-12 border-y border-primary/20 bg-card/30 overflow-hidden relative">
      <div className="absolute inset-0 scanlines pointer-events-none opacity-50" />
      
      <Marquee speed={35} className="py-2">
        <div className="flex gap-12">
          {skills.map((skill, index) => (
            <div key={index} className="flex items-center gap-3">
              {skill.icon && <skill.icon className="w-5 h-5 text-primary/60" />}
              <span className="text-xl md:text-2xl font-mono text-muted-foreground/60 whitespace-nowrap hover:text-primary transition-colors duration-300 cursor-default uppercase tracking-wider">
                {skill.name}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-primary/40" />
            </div>
          ))}
        </div>
      </Marquee>
    </section>
  );
};

export default SkillsMarquee;
