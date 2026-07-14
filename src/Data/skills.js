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

export const skills = [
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