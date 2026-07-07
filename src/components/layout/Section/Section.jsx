import styles from "./Section.module.css";

function Section({ id, children, className = "" }) {
  return (
    <section
      id={id}
      className={`${styles.section} ${className}`}
    >
      {children}
    </section>
  );
}

export default Section;