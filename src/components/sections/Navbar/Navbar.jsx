import Container from "../../layout/Container/Container";
import styles from "./Navbar.module.css";

function Navbar() {
  return (
    <header className={styles.navbar}>
      <Container>
        <nav className={styles.nav}>
          <a href="#" className={styles.logo}>TS</a>

          <ul className={styles.navLinks}>
            <li><a href="#about">About</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#education">Education</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>

          <a href="#" target="_blank" rel="noopener noreferrer" className={styles.resumeButton}>View Resume</a>
        </nav>
      </Container>
    </header>
  );
}

export default Navbar;