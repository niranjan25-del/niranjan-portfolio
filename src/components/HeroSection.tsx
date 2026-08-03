import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { Github, Linkedin, Mail, Download, ArrowRight, Shield, Terminal, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MagneticWrapper } from "@/components/ui/motion-primitives";
import profilePhoto from "@/assets/profile-photo.jpg";

const roles = [
  "Software Developer",
  "Tech Enthusiast", 
  "Problem Solver",
  "Quick Learner"
];

const HeroSection = () => {
  const [currentRole, setCurrentRole] = useState(0);
  const [typedText, setTypedText] = useState("");
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const springConfig = { damping: 25, stiffness: 150 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Typing effect for role
  useEffect(() => {
    setTypedText("");
    const role = roles[currentRole];
    let i = 0;
    const typeInterval = setInterval(() => {
      if (i < role.length) {
        setTypedText(role.substring(0, i + 1));
        i++;
      } else {
        clearInterval(typeInterval);
      }
    }, 50);
    return () => clearInterval(typeInterval);
  }, [currentRole]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    mouseX.set((e.clientX - centerX) * 0.015);
    mouseY.set((e.clientY - centerY) * 0.015);
  };

  return (
    <section 
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      onMouseMove={handleMouseMove}
    >
      {/* Cyber Grid Background */}
      <div className="absolute inset-0 cyber-grid" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/80 to-background" />
      
      {/* Animated Orbs */}
      <motion.div 
        className="absolute top-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-primary/10 blur-[100px]"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div 
        className="absolute bottom-1/3 left-1/4 w-[300px] h-[300px] rounded-full bg-accent/10 blur-[80px]"
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.4, 0.2, 0.4] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Floating Cyber Elements */}
      <motion.div 
        className="absolute top-32 right-[20%] opacity-20"
        style={{ x, y }}
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      >
        <Shield className="w-16 h-16 text-primary" />
      </motion.div>
      <motion.div 
        className="absolute bottom-32 left-[15%] opacity-20"
        animate={{ rotate: -360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      >
        <Lock className="w-12 h-12 text-accent" />
      </motion.div>

      <div className="container mx-auto px-6 relative z-10 pt-24">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
            {/* Text Content */}
            <motion.div 
              className="text-center lg:text-left order-2 lg:order-1"
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Status Badge */}
              <motion.div 
                className="inline-flex items-center gap-3 px-4 py-2 rounded-lg glass border border-primary/30 mb-10"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary"></span>
                </span>
                <span className="text-sm font-mono text-primary uppercase tracking-wider">System Online</span>
              </motion.div>

              {/* Terminal-style intro */}
              <motion.div 
                className="mb-6 font-mono text-sm text-muted-foreground"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <span className="text-primary">$</span> whoami
              </motion.div>

              <motion.h1 
                className="text-display-xl font-display mb-6"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
              >
                <span className="text-foreground">Hi, I'm </span>
                <span className="text-gradient neon-text">Niranjan</span>
              </motion.h1>

              {/* Typing Role */}
              <div className="h-12 mb-8 font-mono">
                <motion.div 
                  className="flex items-center justify-center lg:justify-start gap-3"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                >
                  <Terminal className="w-5 h-5 text-primary" />
                  <span className="text-xl md:text-2xl text-muted-foreground">
                    {typedText}
                    <span className="cursor-blink text-primary">_</span>
                  </span>
                </motion.div>
              </div>

              <motion.p 
                className="text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0 mb-10 leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.6 }}
              >
                MCA graduate passionate about building innovative software solutions.
                Eager to learn, adapt, and contribute to meaningful projects across the IT industry.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div 
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.6 }}
              >
                <Button variant="hero" size="lg" className="group" asChild>
                  <a href="#projects">
                    <span className="relative z-10 flex items-center gap-2">
                      Explore Projects
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </a>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <a href="#contact">Initialize Contact</a>
                </Button>
                <Button variant="glass" size="lg" asChild>
                  <a href="/resume.pdf" download="Niranjan_G_Resume.pdf">
                    <Download className="w-4 h-4" />
                    Resume
                  </a>
                </Button>
              </motion.div>

              {/* Social Links */}
              <motion.div 
                className="flex gap-3 justify-center lg:justify-start"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9, duration: 0.6 }}
              >
                {[
                  { href: "https://github.com/niranjan25-del", icon: Github, label: "GitHub" },
                  { href: "https://www.linkedin.com/in/niranjan-g-140555194", icon: Linkedin, label: "LinkedIn" },
                  { href: "mailto:contact.niranjan25@gmail.com", icon: Mail, label: "Email", isEmail: true },
                ].map((social, index) => (
                  <MagneticWrapper key={index}>
                    <motion.a
                      href={social.href}
                      target={social.isEmail ? undefined : "_blank"}
                      rel={social.isEmail ? undefined : "noopener noreferrer"}
                      className="group relative flex p-4 rounded-lg glass border border-primary/20 hover:border-primary/50 hover:shadow-neon transition-all duration-300"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <social.icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors duration-300" />
                      <span className="absolute -bottom-10 left-1/2 -translate-x-1/2 text-xs font-mono text-muted-foreground opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap">
                        {social.label}
                      </span>
                    </motion.a>
                  </MagneticWrapper>
                ))}
              </motion.div>
            </motion.div>

            {/* Profile Image */}
            <motion.div 
              className="flex justify-center order-1 lg:order-2"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="relative">
                {/* Scanning effect ring */}
                <motion.div 
                  className="absolute -inset-6 border-2 border-primary/30 rounded-2xl"
                  animate={{ 
                    boxShadow: ["0 0 20px -5px hsl(var(--primary) / 0.3)", "0 0 40px -5px hsl(var(--primary) / 0.6)", "0 0 20px -5px hsl(var(--primary) / 0.3)"]
                  }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div 
                  className="absolute -inset-12 border border-accent/10 rounded-3xl"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                />
                
                {/* Glow effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-transparent to-accent/20 rounded-2xl blur-2xl" />
                
                {/* Image container */}
                <motion.div 
                  className="relative w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden border-2 border-primary/30 shadow-neon"
                  style={{ x, y }}
                >
                  <img
                    src={profilePhoto}
                    alt="Niranjan G - Software Developer"
                    className="w-full h-full object-cover"
                  />
                  {/* Scanline overlay */}
                  <div className="absolute inset-0 scanlines pointer-events-none" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent" />
                </motion.div>

                {/* Status badge */}
                <motion.div 
                  className="absolute -bottom-4 -right-4 px-4 py-2 glass border border-primary/30 rounded-lg shadow-neon flex items-center gap-2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.2, duration: 0.6 }}
                >
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
                  </span>
                  <span className="text-xs font-mono uppercase tracking-wider">Available</span>
                </motion.div>

                {/* Experience badge */}
                <motion.div 
                  className="absolute -top-4 -left-4 px-3 py-1.5 bg-primary text-primary-foreground rounded-lg font-mono text-sm font-bold shadow-neon"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.4, duration: 0.6 }}
                >
                  4+ YRS
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <a 
            href="#about" 
            className="flex flex-col items-center gap-3 text-muted-foreground hover:text-primary transition-colors duration-300 group"
          >
            <span className="text-xs font-mono uppercase tracking-[0.2em]">Scroll</span>
            <motion.div
              className="w-6 h-10 border-2 border-current rounded-full flex items-start justify-center p-2"
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <motion.div 
                className="w-1 h-2 bg-current rounded-full"
                animate={{ y: [0, 10, 0], opacity: [1, 0.3, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              />
            </motion.div>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
