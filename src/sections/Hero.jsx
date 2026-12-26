import { HeroNetwork } from "../components/HeroNetwork";
import { TalkLink } from "../components/SiteHeader";
import { actions, experience, profile } from "../data/profile";

function Experience() {
  return (
    <div className="experience">
      <ul>
        {experience.map(({ value, label, global }) => (
          <li key={value}>
            <strong>
              {global && (
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <ellipse cx="12" cy="12" rx="4.5" ry="10" />
                  <path d="M2 12h20M4 6q8 4 16 0M4 18q8-4 16 0" />
                </svg>
              )}
              {value}
            </strong>
            {label}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-intro">
        <p className="hero-areas">{profile.areas}</p>
        <div className="hero-identity">
          <h1>{profile.name}</h1>
          <p>{profile.headline}</p>
        </div>
        <div className="hero-portrait">
          <HeroNetwork />
          <img
            src={`${import.meta.env.BASE_URL}${profile.photo}`}
            alt={profile.name}
            width="960"
            height="1280"
            fetchPriority="high"
          />
        </div>
        <div className="hero-copy">
          <p>{profile.intro} <span>{profile.emphasis}</span></p>
          <p>{profile.support}</p>
        </div>
        <div className="hero-actions">
          <TalkLink />
          <a className="work-link" href={`#${actions.work.id}`}>
            {actions.work.label}
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M8 2v12M2 8l6 6 6-6" />
            </svg>
          </a>
          {actions.cv && (
            <a className="cv-link" href={`${import.meta.env.BASE_URL}${actions.cv.file}`} download>
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="M10 2v10M5 7l5 5 5-5M3 12v4q0 1 1 1h12q1 0 1-1v-4" />
              </svg>
              {actions.cv.label}
            </a>
          )}
        </div>
      </div>
      <Experience />
    </section>
  );
}
