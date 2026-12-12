import { Hero } from "@/components/hero/Hero";
import { SelectedProjects } from "@/components/projects/SelectedProjects";
import { AboutSection } from "@/components/about/AboutSection";
import { SkillsSection } from "@/components/about/SkillsSection";
import { ContactSection } from "@/components/contact/ContactSection";
import { Footer } from "@/components/navigation/Footer";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-bg-primary text-text-primary">
      <main id="main-content" className="flex-1">
        <Hero />
        <SelectedProjects />
        <AboutSection />
        <SkillsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
