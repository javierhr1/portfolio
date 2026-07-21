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
    <main className="rice-wallpaper min-h-screen">
      <div className="rice-grid min-h-screen">
        <TopBar />
        <Hero />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <EducationSection />
        <TerminalSection />
        <ContactSection />
      </div>
    </main>
  )
}
