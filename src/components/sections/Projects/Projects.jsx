import Container from "../../layout/Container/Container";
import Section from "../../layout/Section/Section";
import styles from "./Projects.module.css";
import { projects } from "../../../Data/projects";

function Projects() {
  return (
    <Section id="projects">
      <Container>
        <div className={styles.projectsSection}>
          <h2 className={styles.heading}>Projects</h2>

          <p className={styles.subHeading}>
            Some things I've built
          </p>

          <div className={styles.projectsGrid}>
            {projects.map((project) => (
              <div
                key={project.title}
                className={styles.projectCard}
              >
                <div className={styles.projectImage}>
                    <img
                      src={project.image}
                      alt={project.title}
                      className={styles.projectScreenshot}
                    />
                </div>

                <div className={styles.projectContent}>
                  <h3>{project.title}</h3>

                  <p>{project.description}</p>

                  <div className={styles.techStack}>
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className={styles.techBadge}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className={styles.links}>
                    <a
                        href="#"
                        onClick={(e) => e.preventDefault()}
                    >
                        GitHub
                    </a>
                    <a
                      href="#"
                      onClick={(e) => e.preventDefault()}
                    >
                      Live Demo
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}

export default Projects;