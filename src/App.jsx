import { SiteHeader } from "./components/SiteHeader";
import { Hero } from "./sections/Hero";
import { Projects } from "./sections/Projects";
import { SkillsAndCertifications } from "./sections/SkillsAndCertifications";
import { Contact } from "./sections/Contact";

function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <Hero />
        <div className="page">
          <Projects />
          <SkillsAndCertifications />
          <Contact />
        </div>
      </main>
    </>
  );
}

export default App;
