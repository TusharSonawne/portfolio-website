import Container from "../../layout/Container/Container";
import Section from "../../layout/Section/Section";
import styles from "./About.module.css";

function About() {
  return (
    <Section id="about">
      <Container>
        <div className={styles.aboutSection}>

          <div className={styles.sectionHeader}>
            <h2 className={styles.heading}>About Me</h2>
            <p className={styles.subHeading}>
              Get to know me better
            </p>
          </div>

          <div className={styles.aboutContent}>

            <div className={styles.left}>

              <h3>
                Passionate Full Stack Java Developer
              </h3>

              <p>
                I'm a Full Stack Java Developer with a strong interest in backend
                engineering and building scalable web applications. I enjoy turning
                ideas into reliable software using Java, Spring Boot, React, and SQL.
              </p>

              <p>
                 After completing CDAC PG-DAC, I've been focused on strengthening my
                 problem-solving skills, exploring modern backend technologies, and
                 building practical projects that reflect real-world software
                 development practices.
              </p>

            </div>

            <div className={styles.right}>

              <div className={styles.infoCard}>
                <h4>Location</h4>
                <p>Pune, Maharashtra</p>
              </div>

              <div className={styles.infoCard}>
                <h4>Specialization</h4>
                <p>Java Full Stack Development</p>
              </div>

              <div className={styles.infoCard}>
                <h4>Current Focus</h4>
                <p>Spring Boot • React • System Design</p>
              </div>

              <div className={styles.infoCard}>
                <h4>Looking For</h4>
                <p>Software Engineer Opportunities</p>
              </div>

              <div className={styles.infoCard}>
                <h4>Interests</h4>
                <p>Backend Development • REST APIs • Clean Architecture</p>
              </div>

            </div>

          </div>

        </div>
      </Container>
    </Section>
  );
}

export default About;