import { skillGroups, certifications } from "../data/skills";

export function SkillsAndCertifications() {
  return (
    <section className="section" id="expertise">
      <h2>Skills & Certifications</h2>

      <div className="skills-grid">
        {skillGroups.map(({ id, title, items }) => (
          <div className="skill-group" key={id}>
            <h3>{title}</h3>
            <ul>
              {items.map((item) => (
                <li key={item.id}>{item.label}</li>
              ))}
            </ul>
          </div>
        ))}

        <div className="skill-group">
          <h3>Certifications</h3>
          <ul className="cert-list">
            {certifications.map(({ id, title, description }) => (
              <li key={id}>
                <strong>{title}</strong>
                <span>{description}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
