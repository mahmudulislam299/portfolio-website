import { portfolio } from "./portfolioData";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import { OpcodeRails, TraceField } from "./components/Hardware";
import { About, Achievements, Experience, Gallery, Projects, Publications, Skills } from "./components/Sections";
import { Contact, Footer } from "./components/Contact";
import { useAnchorScroll } from "./components/ui";

export default function App() {
  useAnchorScroll();
  const p = portfolio;
  // Shell username shown in terminal titles and the git log, e.g. "mahmudul".
  const user = p.person.firstName.toLowerCase();
  const currentJob = p.experience.find(job => job.roles.some(role => role.current));
  // person.cv when that PDF is in public/, otherwise "" (set in vite.config.js).
  const cv = __CV_URL__;
  const current = currentJob && { company: currentJob.company, title: currentJob.roles.find(role => role.current).title };

  return (
    <>
      <OpcodeRails />
      <TraceField />
      <Navbar person={p.person} navigation={p.navigation} />
      <main>
        <Hero person={p.person} hero={p.hero} socialLinks={p.socialLinks} user={user} current={current} cv={cv} />
        <About about={p.about} techStack={p.techStack} user={user} />
        <Skills section={p.skillsSection} skills={p.skills} />
        <Projects section={p.projectsSection} projects={p.projects} otherProjects={p.otherProjects} />
        <Experience experience={p.experience} user={user} />
        <Achievements achievements={p.achievements} certifications={p.certifications} />
        <Gallery projects={p.projects} otherProjects={p.otherProjects} achievements={p.achievements} certifications={p.certifications} />
        <Publications section={p.publicationsSection} publications={p.publications} profiles={p.researchProfiles} />
        <Contact contact={p.contact} socialLinks={p.socialLinks} person={p.person} user={user} cv={cv} />
      </main>
      <Footer person={p.person} socialLinks={p.socialLinks} />
    </>
  );
}
