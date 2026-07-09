import Container from "../../layout/Container/Container";
import Section from "../../layout/Section/Section";
import styles from "./Skills.module.css";
import {
  FaJava,
  FaReact,
  FaGitAlt,
} from "react-icons/fa";

import {
  SiJavascript,
  SiHtml5,
  SiCss,
  SiMysql,
  SiPostgresql,
  SiPostman,
} from "react-icons/si";

import { TbApi } from "react-icons/tb";

const skills = [
  {
    category: "Backend",
    technologies: [
      { name: "Java", icon: FaJava },
      { name: "Spring Boot", icon: FaJava },
      { name: "Hibernate", icon: FaJava },
      { name: "JPA", icon: FaJava },
      { name: "REST APIs", icon: FaJava },
    ],
  },
  {
    category: "Frontend",
    technologies: [
      { name: "React", icon: FaReact },
      { name: "JavaScript", icon: SiJavascript },
      { name: "HTML5", icon: SiHtml5 },
      { name: "CSS3", icon: SiCss },
    ],
  },
  {
    category: "Database",
    technologies: [
      { name: "MySQL", icon: SiMysql },
      { name: "PostgreSQL", icon: SiPostgresql },
    ],
  },
  {
    category: "Tools",
    technologies: [
      { name: "Git", icon: FaGitAlt },
      { name: "GitHub", icon: FaGitAlt },
      { name: "VS Code", icon: FaGitAlt },
      { name: "Postman", icon: SiPostman },
    ],
  },
];

function Skills() {
  return (
    <Section id="skills">
      <Container>
        <div className={styles.skillsSection}>
          <h2 className={styles.heading}>Skills</h2>

          <p className={styles.subHeading}>
            Technologies I work with
          </p>

          <div className={styles.skillsGrid}>
            {skills.map((skill) => (
              <div
                key={skill.category}
                className={styles.skillCard}
              >
                <h3>{skill.category}</h3>

                <ul>
                    {skill.technologies.map((technology) => {
                        const Icon = technology.icon;

                        return (
                            <li key={technology.name} className={styles.skillItem}>
                            <Icon className={styles.skillIcon} />
                            <span>{technology.name}</span>
                            </li>
                        );
                    })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}

export default Skills;      