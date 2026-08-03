import { motion } from "framer-motion";
import { Github, Bot, Video, Terminal, Globe, Bug, LucideIcon } from "lucide-react";
import { AnimatedSection, staggerContainer, staggerItem } from "./AnimatedSection";
import dnrScreenshot from "@/assets/dnr-pestcontrol-screenshot.png";
import aiTutorScreenshot from "@/assets/ai-tutor-screenshot.png";
import youtubeSummarizerScreenshot from "@/assets/youtube-summarizer-screenshot.png";
import aonecarepestScreenshot from "@/assets/aonecarepest-screenshot.png";

interface Project {
  title: string;
  description: string;
  icon: LucideIcon;
  tags: string[];
  highlights: string[];
  number: string;
  liveUrl: string | null;
  githubUrl: string | null;
  screenshot?: string;
}

const projects: Project[] = [
  {
    title: "DNR Pest Control",
    description: "A business website for an ISO 9001:2015 certified pest control company with 10+ years of experience and 1000+ customers served. Includes service pages for residential, commercial, termite, and 24/7 emergency treatments, an online booking system with integrated payments, careers and FAQ sections, and a trusted-clients showcase featuring ESIC, FCI, HAL, and MS Ramaiah Hospital. Optimized for search engines and currently serving real customers.",
    icon: Bug,
    tags: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "SEO", "Payment Gateway", "Google Analytics"],
    highlights: ["Online Booking & Payments", "24/7 Emergency Service", "ISO 9001:2015 Certified", "Careers & FAQ Pages", "WhatsApp Integration"],
    number: "01",
    liveUrl: "https://www.dnrpestcontrol.in",
    githubUrl: null,
    screenshot: dnrScreenshot,
  },
  {
    title: "AI-Powered Learning Tutor",
    description: "An intelligent educational assistant that adapts to each learner's pace and style. Features interactive lessons, quizzes, learning goals, progress tracking, and an AI chatbot for personalized guidance.",
    icon: Bot,
    tags: ["Python", "Streamlit", "Hugging Face", "Gemini API"],
    highlights: ["Adaptive Learning", "Quiz System", "Progress Tracking", "AI Chatbot"],
    number: "02",
    liveUrl: null,
    githubUrl: "#",
    screenshot: aiTutorScreenshot,
  },
  {
    title: "YouTube Video Summarizer",
    description: "An AI-powered application that extracts transcripts from YouTube videos and generates concise summaries using advanced NLP. Features video analysis, key points extraction, and exportable summaries.",
    icon: Video,
    tags: ["Flask", "Python", "NLP", "Transformers"],
    highlights: ["Transcript Extraction", "AI Summaries", "Key Points", "Web Interface"],
    number: "03",
    liveUrl: null,
    githubUrl: "#",
    screenshot: youtubeSummarizerScreenshot,
  },
  {
    title: "A One Care Pest Control",
    description: "A multi-page business website for a government-approved pest control company in Bengaluru. Features a treatments showcase covering 9 pest categories, an FAQ section, click-to-call and WhatsApp CTAs, and an embedded map for the service area. Optimized for search engines and currently serving real customers.",
    icon: Bug,
    tags: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "SEO", "Google Analytics"],
    highlights: ["Mobile Responsive", "WhatsApp Integration", "Contact Forms", "Service Listings", "Google Maps"],
    number: "04",
    liveUrl: "https://aonecarepest.in",
    githubUrl: null,
    screenshot: aonecarepestScreenshot,
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 circuit-pattern" />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/30 to-background" />
      
      <div className="container mx-auto px-6 relative">
        <AnimatedSection className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <Terminal className="w-5 h-5 text-primary" />
            <span className="font-mono text-sm text-primary">03 // PROJECTS</span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <h2 className="text-display-lg font-display">
              Featured <span className="text-gradient neon-text">Projects</span>
            </h2>
            <p className="text-muted-foreground max-w-md text-lg">
              Showcasing my best work in AI, web development, and software engineering.
            </p>
          </div>
        </AnimatedSection>

        <motion.div className="space-y-8" variants={staggerContainer} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }}>
          {projects.map((project, index) => (
            <motion.div key={index} variants={staggerItem} className="group relative">
              <motion.div 
                className={`relative ${project.screenshot ? 'grid lg:grid-cols-2' : 'grid md:grid-cols-12'} gap-8 p-8 md:p-10 glass rounded-xl border border-primary/20 hover:border-primary/50 hover:shadow-neon transition-all duration-500 overflow-hidden`}
                whileHover={{ y: -4 }}
              >
                <div className="absolute top-4 right-6 font-mono text-[100px] md:text-[140px] font-bold text-foreground/[0.03] leading-none select-none">
                  {project.number}
                </div>

                {/* Screenshot for featured projects */}
                {project.screenshot && (
                  <div className="relative order-2 lg:order-1">
                    <motion.a 
                      href={project.liveUrl || "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block relative rounded-lg overflow-hidden border border-primary/20 hover:border-primary/50 transition-all duration-500 group/img"
                      whileHover={{ scale: 1.02 }}
                    >
                      <img 
                        src={project.screenshot} 
                        alt={`${project.title} website screenshot`}
                        className="w-full h-auto object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                        <span className="flex items-center gap-2 text-sm font-mono text-primary">
                          <Globe className="w-4 h-4" />
                          Visit Live Site
                        </span>
                      </div>
                    </motion.a>
                  </div>
                )}

                {/* Content */}
                <div className={`relative z-10 ${project.screenshot ? 'order-1 lg:order-2' : 'md:col-span-10'}`}>
                  {!project.screenshot && (
                    <div className="flex items-start mb-6">
                      <motion.div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 group-hover:shadow-neon transition-all duration-300">
                        <project.icon className="w-8 h-8 text-primary" />
                      </motion.div>
                    </div>
                  )}

                  <div className="flex items-center gap-4 mb-4">
                    {project.screenshot && (
                      <motion.div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-all duration-300">
                        <project.icon className="w-6 h-6 text-primary" />
                      </motion.div>
                    )}
                    <h3 className="text-2xl font-display font-bold group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    {project.liveUrl && (
                      <span className="px-2 py-1 text-xs font-mono bg-accent/20 text-accent rounded border border-accent/30">
                        LIVE
                      </span>
                    )}
                  </div>

                  <p className="text-muted-foreground text-lg leading-relaxed mb-6">{project.description}</p>

                  <div className="flex flex-wrap gap-3 mb-6">
                    {project.highlights.map((highlight, hIndex) => (
                      <span key={hIndex} className="flex items-center gap-2 text-sm text-primary font-mono">
                        <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                        {highlight}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag, tagIndex) => (
                      <span key={tagIndex} className="px-3 py-1.5 text-sm font-mono bg-secondary/80 text-secondary-foreground rounded-md border border-border">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Action buttons */}
                  <div className="flex items-center gap-3">
                    {project.liveUrl && (
                      <motion.a 
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-accent/10 border border-accent/30 text-accent hover:bg-accent hover:text-accent-foreground transition-all duration-300 font-mono text-sm"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <Globe className="w-4 h-4" />
                        Visit Website
                      </motion.a>
                    )}
                    {project.githubUrl && (
                      <motion.a 
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg glass border border-primary/20 hover:bg-primary hover:text-primary-foreground transition-all duration-300 font-mono text-sm"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <Github className="w-4 h-4" />
                        View Code
                      </motion.a>
                    )}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsSection;
