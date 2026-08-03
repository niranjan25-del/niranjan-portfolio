import { Helmet } from "react-helmet";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import SkillsMarquee from "@/components/SkillsMarquee";
import AboutSection from "@/components/AboutSection";
import StatsSection from "@/components/StatsSection";
import SkillsSection from "@/components/SkillsSection";
import ProjectsSection from "@/components/ProjectsSection";
import ExperienceSection from "@/components/ExperienceSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Niranjan G | Software Developer Portfolio</title>
        <meta
          name="description"
          content="Portfolio of Niranjan G - MCA graduate passionate about software development, web technologies, and innovative IT solutions. Explore my projects and skills."
        />
        <meta
          name="keywords"
          content="Niranjan G, Portfolio, Software Developer, Web Developer, MCA Graduate, Bengaluru, India, IT Professional, Blog, Technical Articles"
        />
        <meta property="og:title" content="Niranjan G | Software Developer" />
        <meta
          property="og:description"
          content="MCA graduate passionate about building innovative software solutions. Explore my projects and skills."
        />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://niranjan-portfolio.com" />
      </Helmet>

      <div className="min-h-screen bg-background text-foreground noise">
        <Navbar />
        <main>
          <HeroSection />
          <SkillsMarquee />
          <AboutSection />
          <StatsSection />
          <SkillsSection />
          <ProjectsSection />
          <ExperienceSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
