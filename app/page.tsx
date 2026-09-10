import { TopBar } from '@/components/site/top-bar'
import { Hero } from '@/components/site/hero'
import { AboutSection } from '@/components/site/about-section'
import { SkillsSection } from '@/components/site/skills-section'
import { ProjectsSection } from '@/components/site/projects-section'
import { ExperienceSection } from '@/components/site/experience-section'
import { EducationSection } from '@/components/site/education-section'
import { TerminalSection } from '@/components/site/terminal-section'
import { ContactSection } from '@/components/site/contact-section'

export default function Page() {
  return (
    <main id="main-content" className="rice-wallpaper min-h-screen">
      <div className="rice-grid min-h-screen">
        <a href="#home" className="skip-link">
          Saltar al contenido
        </a>
        <TopBar />
        <Hero />
        <ProjectsSection />
        <ExperienceSection />
        <AboutSection />
        <SkillsSection />
        <EducationSection />
        <TerminalSection />
        <ContactSection />
      </div>
    </main>
  )
}
