import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutEducation from './components/AboutEducation';
import SkillsGrid from './components/SkillsGrid';
import ProjectsSection from './components/ProjectsSection';
import ExperienceSection from './components/ExperienceSection';
import CertificationsSection from './components/CertificationsSection';
import ExtracurricularsSection from './components/ExtracurricularsSection';
import ContactFooter from './components/ContactFooter';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#F5F5F5] antialiased">
      <Navbar />
      <main className="pt-16">
        <Hero />
        <AboutEducation />
        <SkillsGrid />
        <ProjectsSection />
        <ExperienceSection />
        <CertificationsSection />
        <ExtracurricularsSection />
        <ContactFooter />
      </main>
    </div>
  );
}
