import Container from "../../layout/Container/Container";
import Section from "../../layout/Section/Section";
import styles from "./Education.module.css";
import { education } from "../../../Data/education";



function Education() {
  return (
    <Section id="education">
      <Container>
        <div className={styles.educationSection}>

          <div className={styles.sectionHeader}>  
            <h2 className={styles.heading}>Education</h2>

            <p className={styles.subHeading}>
              My academic journey
            </p>
          </div>

          <div className={styles.timeline}>

            {education.map((item) => (

              <div
                key={item.title}
                className={`${styles.timelineItem} ${
                  item.highlight ? styles.highlight : ""
                }`}
              >

                <div className={styles.dot}></div>

                <div className={styles.content}>

                  <h3>{item.title}</h3>

                  <h4>{item.institute}</h4>

                  <span>{item.duration}</span>

                  <p>{item.description}</p>

                </div>

              </div>

            ))}

          </div>

        </div>
      </Container>
    </Section>
  );
}

export default Education;