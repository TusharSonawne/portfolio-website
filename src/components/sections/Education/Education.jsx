import Container from "../../layout/Container/Container";
import Section from "../../layout/Section/Section";
import styles from "./Education.module.css";

const education = [
  {
    title: "PG-DAC (Advanced Computing)",
    institute: "Sunbeam Institute of Information Technology, Pune",
    duration: "2026",
    description:
      "Completed CDAC's PG-DAC program with hands-on experience in Java, Spring Boot, React, SQL, REST APIs, .NET, software engineering, and full-stack application development.",
    highlight: true,
  },

  {
    title: "Bachelor of Engineering",
    institute: "Computer Engineering",
    duration: "2023",
    description:
      "Built strong foundations in software engineering, databases, operating systems, networking, and object-oriented programming while completing multiple academic projects.",
    highlight: false,
  },

  {
    title: "Diploma",
    institute: "Computer Engineering",
    duration: "2020",
    description:
      "Learned programming fundamentals, database concepts, web technologies, and problem-solving skills that laid the foundation for software development.",
    highlight: false,
  },
];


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