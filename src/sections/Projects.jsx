import { ProjectCard } from "../components/ProjectCard";
import { projects } from "../data/projects";

export function Projects() {
  return (
    <section className="section" id="work">
      <h2>Projects</h2>

      <div className="cards">
        {projects.map(({ id, thumbnail, ...project }) => (
          <ProjectCard
            key={id}
            {...project}
            thumbnail={`${import.meta.env.BASE_URL}${thumbnail}`}
          />
        ))}
      </div>
    </section>
  );
}
