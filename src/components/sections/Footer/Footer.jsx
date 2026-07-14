import Container from "../../layout/Container/Container";
import styles from "./Footer.module.css";

import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className={styles.footer}>

      <Container>

        <div className={styles.content}>

          <div className={styles.brand}>

            <a href="#home" className={styles.logo}>
                TS
            </a>

            <p>
              Full Stack Java Developer
            </p>

          </div>

          <nav className={styles.navigation}>

            <a href="#about">About</a>

            <a href="#skills">Skills</a>

            <a href="#projects">Projects</a>

            <a href="#education">Education</a>

            <a href="#contact">Contact</a>

          </nav>

          <div className={styles.socials}>

            <a
              href="https://github.com/TusharSonawne"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/tushar-sonawane-a34835158/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedin />
            </a>

            <a href="mailto:sonawnetushar29@gmail.com">
              <FaEnvelope />
            </a>

          </div>

          <div className={styles.bottom}>

            <p>
              © 2026 Tushar Sonawane. All rights reserved.
            </p>

            <p>
              Built with React, Vite & ❤️
            </p>

          </div>

        </div>

      </Container>

    </footer>
  );
}

export default Footer;