import Container from "../../layout/Container/Container";
import Section from "../../layout/Section/Section";
import styles from "./Hero.module.css";
import developerIllustration from "../../../assets/images/developer.svg";

function Hero() {
  return (
    <Section id="home">
      <Container>
        <div className={styles.heroContent}>
          <div className={styles.heroLeft}>
            <p className={styles.greeting}>Hello, I'm</p>

            <h1 className={styles.name}>
              Tushar Sonawane
            </h1>

            <h2 className={styles.title}>
              Full Stack Java Developer
            </h2>

            <p className={styles.description}>
              I build clean, scalable, and user-friendly web applications using Java, Spring Boot, React, and SQL. I enjoy turning ideas into reliable software with a strong focus on backend development and intuitive user experiences.
            </p>

            <div className={styles.buttons}>
              <a
                href="#"
                className={styles.primaryButton}
              >
                View Resume
              </a>

              <a
                href="#contact"
                className={styles.secondaryButton}
              >
                Contact Me
              </a>
            </div>
          </div>

          <div className={styles.heroRight}>
            <img
                src={developerIllustration}
                alt="Developer Illustration"
                className={styles.illustration}
            />
          </div>
        </div>
      </Container>
    </Section>
  );
}

export default Hero;