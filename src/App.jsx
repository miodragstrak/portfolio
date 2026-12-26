import { Hero } from "./sections/Hero";
import { Projects } from "./sections/Projects";
import { SkillsAndCertifications } from "./sections/SkillsAndCertifications";
import { Contact } from "./sections/Contact";

function App() {
  return (
    <div className="page">
      <Hero />
      <Projects />
      <SkillsAndCertifications />
      <Contact />
    </div>
  );
}

export default App;
