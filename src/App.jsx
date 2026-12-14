import { portfolio } from "./portfolioData";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import { About, Achievements, Experience, Projects, Skills } from "./components/Sections";
import { Contact, Footer } from "./components/Contact";

export default function App() {
  const p = portfolio;
  const currentJob = p.experience.find(job => job.roles.some(role => role.current));

  return (
    <>
      <Navbar person={p.person} navigation={p.navigation} />
      <main>
        <Hero person={p.person} hero={p.hero} socialLinks={p.socialLinks} techStack={p.techStack} currentCompany={currentJob?.company} />
        <About about={p.about} />
        <Skills section={p.skillsSection} skills={p.skills} />
        <Projects section={p.projectsSection} projects={p.projects} />
        <Experience experience={p.experience} />
        <Achievements achievements={p.achievements} certifications={p.certifications} />
        <Contact contact={p.contact} socialLinks={p.socialLinks} />
      </main>
      <Footer person={p.person} socialLinks={p.socialLinks} />
    </>
  );
}
