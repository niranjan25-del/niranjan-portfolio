import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Github, Linkedin, Send, Loader2, ArrowUpRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimatedSection, staggerContainer, staggerItem } from "./AnimatedSection";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Invalid email address").max(255),
  message: z.string().trim().min(1, "Message is required").max(1000),
});

const ContactSection = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validation = contactSchema.safeParse({ name, email, message });
    if (!validation.success) {
      toast({ title: "Validation Error", description: validation.error.errors[0].message, variant: "destructive" });
      return;
    }
    setIsLoading(true);
    try {
      const { error } = await supabase.functions.invoke("send-contact-email", { body: { name: validation.data.name, email: validation.data.email, message: validation.data.message } });
      if (error) throw error;
      toast({ title: "Message Sent!", description: "Thank you for reaching out. I'll get back to you soon!" });
      setName(""); setEmail(""); setMessage("");
    } catch (error) {
      toast({ title: "Error", description: "Failed to send message. Please try again later.", variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="contact" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 mesh-gradient" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-gradient-to-b from-primary/10 to-transparent rounded-full blur-3xl" />
      
      <div className="container mx-auto px-6 relative">
        <AnimatedSection className="text-center mb-20">
          <div className="inline-flex items-center gap-4 mb-8">
            <span className="text-sm font-medium text-primary tracking-wider">06</span>
            <div className="w-16 h-px bg-gradient-to-r from-primary to-transparent" />
            <span className="text-muted-foreground text-sm uppercase tracking-[0.2em]">Contact</span>
            <div className="w-16 h-px bg-gradient-to-l from-primary to-transparent" />
          </div>
          <h2 className="text-display-lg font-display mb-6">Let's Work <span className="text-gradient italic">Together</span></h2>
          <p className="text-muted-foreground text-lg max-w-lg mx-auto">I'm currently looking for new opportunities. Feel free to reach out!</p>
        </AnimatedSection>

        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-5 gap-12">
            <motion.div className="lg:col-span-2 space-y-4" variants={staggerContainer} initial="hidden" whileInView="show" viewport={{ once: true }}>
              <motion.a variants={staggerItem} href="mailto:contact.niranjan25@gmail.com" className="group flex items-center gap-5 p-6 glass rounded-3xl border border-border/50 hover:border-primary/30 transition-all duration-500 hover-lift">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                  <Mail className="w-6 h-6" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-muted-foreground mb-1 uppercase tracking-wider">Email</p>
                  <p className="font-medium truncate">contact.niranjan25@gmail.com</p>
                </div>
                <ArrowUpRight className="w-5 h-5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.a>

              <motion.a variants={staggerItem} href="tel:+918217232743" className="group flex items-center gap-5 p-6 glass rounded-3xl border border-border/50 hover:border-primary/30 transition-all duration-500 hover-lift">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                  <Phone className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <p className="text-xs text-muted-foreground mb-1 uppercase tracking-wider">Phone</p>
                  <p className="font-medium">+91 8217232743</p>
                </div>
                <ArrowUpRight className="w-5 h-5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.a>

              <motion.div variants={staggerItem} className="flex items-center gap-5 p-6 glass rounded-3xl border border-border/50">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1 uppercase tracking-wider">Location</p>
                  <p className="font-medium">Bengaluru, Karnataka</p>
                </div>
              </motion.div>

              <motion.div variants={staggerItem} className="flex gap-3 pt-4">
                <motion.a href="https://github.com/niranjan25-del" target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center gap-3 p-4 glass rounded-2xl border border-border/50 hover:border-primary/30 transition-all duration-300 group hover-lift" whileTap={{ scale: 0.98 }}>
                  <Github className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  <span className="font-medium">GitHub</span>
                </motion.a>
                <motion.a href="https://www.linkedin.com/in/niranjan-g-140555194" target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center gap-3 p-4 glass rounded-2xl border border-border/50 hover:border-primary/30 transition-all duration-300 group hover-lift" whileTap={{ scale: 0.98 }}>
                  <Linkedin className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  <span className="font-medium">LinkedIn</span>
                </motion.a>
              </motion.div>
            </motion.div>

            <AnimatedSection delay={0.2} className="lg:col-span-3">
              <div className="p-8 md:p-10 glass rounded-[2rem] border border-border/50">
                <div className="flex items-center gap-3 mb-8">
                  <Sparkles className="w-5 h-5 text-primary" />
                  <h3 className="text-xl font-semibold">Send a Message</h3>
                </div>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-3">Name</label>
                      <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full px-5 py-4 glass border border-border/50 rounded-2xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all font-medium" placeholder="Your name" disabled={isLoading} />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-3">Email</label>
                      <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-5 py-4 glass border border-border/50 rounded-2xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all font-medium" placeholder="your@email.com" disabled={isLoading} />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-3">Message</label>
                    <textarea rows={5} value={message} onChange={(e) => setMessage(e.target.value)} className="w-full px-5 py-4 glass border border-border/50 rounded-2xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all resize-none font-medium" placeholder="Your message..." disabled={isLoading} />
                  </div>
                  <Button variant="hero" size="lg" className="w-full" disabled={isLoading}>
                    {isLoading ? <><Loader2 className="w-5 h-5 animate-spin" />Sending...</> : <><Send className="w-5 h-5" />Send Message</>}
                  </Button>
                </form>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
