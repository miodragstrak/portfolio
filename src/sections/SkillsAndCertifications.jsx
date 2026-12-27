import { certifications } from "../data/skills";

export function Certifications() {
  return (
    <section className="section">
      <h2>Certifications</h2>
      <ul className="cert-list">
        {certifications.map(({ id, title, description }) => (
          <li key={id}>
            <strong>{title}</strong>
            <span>{description}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
