import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Heart, Shield } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 border-t border-primary/20 relative overflow-hidden">
      <div className="absolute inset-0 cyber-grid opacity-30" />
      
      <div className="container mx-auto px-6 relative">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left">
            <a href="#" className="inline-flex items-center gap-2 mb-3">
              <Shield className="w-5 h-5 text-primary" />
              <span className="text-xl font-display font-bold">
                <span className="text-gradient">N</span>iranjan
              </span>
            </a>
            <p className="text-sm text-muted-foreground flex items-center gap-1 justify-center md:justify-start font-mono">
              © {currentYear} • Made with <Heart className="w-3 h-3 text-primary fill-primary" /> in Bengaluru
            </p>
          </div>

          <div className="flex items-center gap-3">
            {[
              { href: "https://github.com/niranjan25-del", icon: Github },
              { href: "https://www.linkedin.com/in/niranjan-g-140555194", icon: Linkedin },
              { href: "mailto:contact.niranjan25@gmail.com", icon: Mail },
            ].map((social, index) => (
              <motion.a
                key={index}
                href={social.href}
                target={social.icon === Mail ? undefined : "_blank"}
                rel={social.icon === Mail ? undefined : "noopener noreferrer"}
                className="p-3 rounded-lg glass border border-primary/20 hover:border-primary/50 hover:shadow-neon transition-all duration-300"
                whileHover={{ y: -4, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <social.icon className="w-5 h-5" />
              </motion.a>
            ))}
          </div>

          <motion.a href="#" className="text-sm font-mono text-muted-foreground hover:text-primary transition-colors flex items-center gap-2" whileHover={{ y: -2 }}>
            <span>Back to top</span>
            <span>↑</span>
          </motion.a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
