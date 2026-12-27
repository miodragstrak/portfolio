import { SiteHeader } from "./components/SiteHeader";
import { Hero } from "./sections/Hero";
import { Expertise } from "./sections/Expertise";
import { Projects } from "./sections/Projects";
import { Certifications } from "./sections/SkillsAndCertifications";
import { Contact } from "./sections/Contact";

function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Expertise />
        <div className="page">
          <Projects />
          <Certifications />
          <Contact />
        </div>
      </main>
    </>
  );
}

export default App;
