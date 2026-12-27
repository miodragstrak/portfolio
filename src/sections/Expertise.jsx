import { expertise } from "../data/skills";

const icons = {
  plan: <path d="M3 4h5v5H3zM16 15h5v5h-5zM8 6.5h8a3 3 0 0 1 3 3V12m-3-3 3 3 3-3M5.5 12v3a3 3 0 0 0 3 3H12m-2-2 2 2-2 2" />,
  automate: <path d="M2 10h4.5v4.5H2zM16 2h5v5h-5zM16 17h5v5h-5zM6.5 12.25H10q2 0 2-2V6.5q0-2 2-2h2M10 12.25q2 0 2 2v3.25q0 2 2 2h2" />,
  validate: <path d="M12 2 21 6v6q0 6-9 11-9-5-9-11V6zM7.5 12l3 3 6-7" />,
  analyze: <path d="M2 21h20M5 17v-4m6 4V9m6 8v-6M3 9l7-5 6 3 5-5m-5 0h5v5" />,
  linear: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="m3 8 13 13M6 4l14 14M2 13l9 9" />
    </>
  ),
  "ms-project": <path d="M5 2v20M3 5h4v4H3zM7 6h6v2H7m-2 6h5m0-2h11v4H10z" />,
  n8n: (
    <>
      <circle cx="4" cy="12" r="2.5" />
      <circle cx="19" cy="5" r="2.5" />
      <circle cx="19" cy="19" r="2.5" />
      <path d="M6.5 12h3c4 0 3-7 7-7m-7 7c4 0 3 7 7 7" />
    </>
  ),
  mcp: <path d="m3 11 8-8a4 4 0 0 1 6 6L6 20m-2-5L15 4m2 3a4 4 0 0 1 3 7l-7 7 1 1" />,
  jira: <path d="m12 2 10 10-10 10L2 12zM12 8l4 4-4 4-4-4z" />,
  python: <path d="M7 8V4q5-3 10 0v6a2 2 0 0 1-2 2H9a2 2 0 0 0-2 2v6q5 3 10 0v-4M11 8H3q-2 4 0 9h4m6-1h8q2-4 0-9h-4M10 5h.4M14 19h.4" />,
  sql: (
    <>
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M3 5v14a9 3 0 0 0 18 0V5M3 12a9 3 0 0 0 18 0" />
    </>
  ),
  openai: <path d="m7 6-5 6 5 6m10-12 5 6-5 6M15 2 9 22" />,
};

function Icon({ name }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {icons[name]}
    </svg>
  );
}

export function Expertise() {
  return (
    <section className="section" id="expertise">
      <h2>{expertise.title}</h2>
      <p className="expertise-intro">{expertise.intro}</p>

      <div className="expertise-grid">
        {expertise.areas.map((area) => (
          <article key={area.id}>
            <div className="expertise-label">
              <Icon name={area.id} />
              {area.label}
            </div>
            <h3>{area.title}</h3>
            <p>{area.description}</p>
            <ul>
              {area.skills.map((skill) => <li key={skill}>{skill}</li>)}
            </ul>
            <div className="expertise-example">
              <span className="expertise-label">{expertise.exampleLabel}</span>
              <strong>{area.project}</strong>
              <p>{area.contribution}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="expertise-tools">
        <h3>{expertise.toolsTitle}</h3>
        <ul>
          {expertise.tools.map(({ id, name }) => (
            <li key={id}>
              <Icon name={id} />
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
