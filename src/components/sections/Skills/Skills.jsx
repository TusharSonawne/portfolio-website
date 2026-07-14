import Container from "../../layout/Container/Container";
import Section from "../../layout/Section/Section";
import styles from "./Skills.module.css";
import { skills } from "../../../Data/skills";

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