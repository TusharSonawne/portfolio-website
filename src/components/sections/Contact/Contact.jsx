import Container from "../../layout/Container/Container";
import Section from "../../layout/Section/Section";
import styles from "./Contact.module.css";

import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaMapMarkerAlt,
} from "react-icons/fa";

function Contact() {
  return (
    <Section id="contact">
      <Container>

        <div className={styles.contactSection}>

          <div className={styles.sectionHeader}>
            <h2 className={styles.heading}>Contact</h2>

            <p className={styles.subHeading}>
              Let's connect and build something amazing.
            </p>
          </div>

          <div className={styles.contactCard}>

            <div className={styles.contactItem}>
              <FaEnvelope />
              <a href="mailto:sonawnetushar29@gmail.com">
                sonawnetushar29@gmail.com
              </a>
            </div>

            <div className={styles.contactItem}>
              <FaLinkedin />
              <a
                href="https://www.linkedin.com/in/tushar-sonawane-a34835158/"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
            </div>

            <div className={styles.contactItem}>
              <FaGithub />
              <a
                href="https://github.com/TusharSonawne"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
            </div>

            <div className={styles.contactItem}>
              <FaMapMarkerAlt />
              <span>Pune, Maharashtra</span>
            </div>

            <a
              href="mailto:sonawnetushar29@gmail.com"
              className={styles.emailButton}
            >
              Get In Touch
            </a>

          </div>

        </div>

      </Container>
    </Section>
  );
}

export default Contact;