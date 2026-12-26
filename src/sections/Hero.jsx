import { profile } from "../data/profile";

export function Hero() {
  return (
    <section className="hero">
      <div className="hero-avatar">
        <img
          src={`${import.meta.env.BASE_URL}${profile.photo}`}
          alt={profile.name}
        />
      </div>

      <div className="hero-content">
        <h1>{profile.name}</h1>
        <h2>{profile.headline}</h2>
        <p>{profile.intro}</p>
      </div>
    </section>
  );
}
