import { Suspense } from "react";
import { LazyMotion } from "motion/react";
import { portfolio } from "./portfolioData";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import { OpcodeRails, TraceField } from "./components/Hardware";
import { About, Achievements, Experience, Gallery, Projects, Publications, Skills } from "./components/Sections";
import { Contact, Footer } from "./components/Contact";
import { useAnchorScroll } from "./components/ui";

// Components use the lightweight `m` (not `motion`); `strict` flags any `motion.*`.
const loadMotionFeatures = () => import("./motionFeatures").then(mod => mod.default);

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
    <LazyMotion features={loadMotionFeatures} strict>
      <OpcodeRails />
      <TraceField />
      <Navbar person={p.person} navigation={p.navigation} />
      <main>
        <Hero person={p.person} hero={p.hero} socialLinks={p.socialLinks} user={user} current={current} cv={cv} />
        {/* Each Suspense boundary is hydrated as its own unit, so React can yield to
            the browser between sections instead of one long task. Nothing here
            suspends: the prerendered HTML is shown as is. */}
        <Suspense><About about={p.about} techStack={p.techStack} user={user} /></Suspense>
        <Suspense><Skills section={p.skillsSection} skills={p.skills} /></Suspense>
        <Suspense><Projects section={p.projectsSection} projects={p.projects} otherProjects={p.otherProjects} /></Suspense>
        <Suspense><Experience experience={p.experience} user={user} /></Suspense>
        <Suspense><Achievements achievements={p.achievements} certifications={p.certifications} /></Suspense>
        <Suspense><Gallery projects={p.projects} otherProjects={p.otherProjects} achievements={p.achievements} certifications={p.certifications} /></Suspense>
        <Suspense><Publications section={p.publicationsSection} publications={p.publications} profiles={p.researchProfiles} /></Suspense>
        <Suspense><Contact contact={p.contact} socialLinks={p.socialLinks} person={p.person} user={user} cv={cv} /></Suspense>
      </main>
      <Suspense><Footer person={p.person} socialLinks={p.socialLinks} /></Suspense>
    </LazyMotion>
  );
}
