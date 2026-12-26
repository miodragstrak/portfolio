import { skillGroups, certifications } from "../data/skills";

export function SkillsAndCertifications() {
  return (
    <section className="section">
      <h3>Skills & Certifications</h3>

      <div className="skills-grid">
        {skillGroups.map(({ id, title, items }) => (
          <div className="skill-group" key={id}>
            <h4>{title}</h4>
            <ul>
              {items.map((item) => (
                <li key={item.id}>{item.label}</li>
              ))}
            </ul>
          </div>
        ))}

        <div className="skill-group">
          <h4>Certifications</h4>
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
