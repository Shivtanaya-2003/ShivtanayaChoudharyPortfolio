import React from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import { motion } from 'framer-motion'
import { 
  FaCode, FaDatabase, FaReact, FaJava, FaShieldAlt, FaChartLine,
  FaStar, FaUsers, FaComments, FaCss3Alt, FaHtml5, FaJs
} from 'react-icons/fa'
import { 
  SiSpringboot, SiMysql
} from 'react-icons/si'

const Projects = () => {
  const projects = [
    {
      title: "Campus Placement Tracking System",
      shortDesc: "Full-stack placement management system",
      description: "I developed a Campus Placement Tracking System using Java, React, Spring Boot, and SQL to streamline the placement process. The system manages student data, company details, and recruitment drives efficiently. I implemented features like student registration, job application tracking, faculty dashboard and admin dashboards for monitoring placement activities. The backend was built using REST APIs in Spring Boot, while React was used for a responsive user interface. This project helped improve data organization and made the placement process more transparent and efficient.",
      technologies: ["Java", "Spring Boot", "React", "SQL"],
      icons: [<FaJava />, <SiSpringboot />, <FaReact />, <FaDatabase />],
      color: "#6db33f",
      gradient: "linear-gradient(135deg, #6db33f20, #6db33f05)",
      delay: 0
    },
    {
      title: "Online Voting System",
      shortDesc: "Secure digital voting platform",
      description: "I developed an Online Voting System using HTML, CSS, JavaScript, React.js, and Bootstrap to provide a secure and user-friendly voting platform. The system allows users to register, log in, and cast their votes digitally, while the admin can manage voters, candidates, and elections through a dashboard. I implemented features like vote validation, real-time result display, and prevention of duplicate voting. React was used to build a responsive and interactive UI, and Bootstrap ensured a clean and consistent design. This project improves transparency, efficiency, and accessibility in the voting process.",
      technologies: ["React", "JavaScript", "Bootstrap", "CSS"],
      icons: [<FaReact />, <FaJs />, <FaShieldAlt />, <FaCss3Alt />],
      color: "#f89820",
      gradient: "linear-gradient(135deg, #f8982020, #f8982005)",
      delay: 0.15
    },
    {
      title: "Employee Management System",
      shortDesc: "Complete employee data management solution",
      description: "I developed an Employee Management System using Java, Spring Boot, React.js, and SQL to efficiently manage employee data within an organization. The system allows admins to perform CRUD operations like adding, updating, viewing, and deleting employee records. I built RESTful APIs using Spring Boot for backend operations and used React.js to create a responsive and interactive user interface. The application ensures proper data management and improves overall organizational efficiency. SQL was used for secure and structured data storage.",
      technologies: ["Java", "Spring Boot", "React", "MySQL"],
      icons: [<FaJava />, <SiSpringboot />, <FaReact />, <SiMysql />],
      color: "#61dafb",
      gradient: "linear-gradient(135deg, #61dafb20, #61dafb05)",
      delay: 0.3
    },
    {
      title: "Product Review System",
      shortDesc: "Rate and review products with ease",
      description: "I developed a Product Review System using React.js, HTML, CSS, JavaScript, and Bootstrap to allow users to rate and review products. The system enables users to submit ratings, write feedback, and view reviews from other users in a user-friendly interface. I used React.js to build dynamic and responsive UI components, while Bootstrap was used for consistent styling and layout. The application also calculates average ratings and manages user reviews efficiently. This project helps users make informed decisions by providing transparent product feedback.",
      technologies: ["React", "JavaScript", "Bootstrap", "CSS"],
      icons: [<FaReact />, <FaStar />, <FaUsers />, <FaComments />],
      color: "#f7df1e",
      gradient: "linear-gradient(135deg, #f7df1e20, #f7df1e05)",
      delay: 0.45
    }
  ]

  return (
    <section 
      id="projects" 
      className="min-vh-100 d-flex align-items-center"
      style={{
        background: '#FDF8F0',
        paddingTop: '80px'
      }}
    >
      <Container>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: false, margin: "-100px" }}
          className="text-center"
          style={{ marginBottom: '30px' }}
        >
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            style={{
              fontSize: '2.2rem',
              fontWeight: '700',
              color: '#2C1810',
              marginBottom: '10px'
            }}
          >
            Featured Projects
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            transition={{ delay: 0.4 }}
            style={{
              width: '60px',
              height: '3px',
              background: '#CD9D5C',
              margin: '0 auto',
              borderRadius: '3px'
            }}
          />
        </motion.div>

        {/* Projects Grid - 4 projects layout */}
        <Row className="justify-content-center g-3">
          {projects.map((project, idx) => (
            <Col lg={6} xl={3} md={6} key={idx}>
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ 
                  duration: 0.5,
                  delay: project.delay,
                  type: "spring",
                  stiffness: 100
                }}
                viewport={{ once: false, margin: "-50px" }}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                style={{
                  height: '100%'
                }}
              >
                <div style={{
                  background: '#FFFFFF',
                  borderRadius: '20px',
                  overflow: 'hidden',
                  boxShadow: '0 8px 20px rgba(0, 0, 0, 0.05)',
                  border: '1px solid rgba(205, 157, 92, 0.2)',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'all 0.3s ease'
                }}>
                  {/* Project Header with Gradient */}
                  <div style={{
                    background: project.gradient,
                    padding: '20px 18px 15px',
                    borderBottom: `3px solid ${project.color}`,
                    position: 'relative'
                  }}>
                    {/* Decorative Icon Background */}
                    <div style={{
                      position: 'absolute',
                      right: '12px',
                      top: '12px',
                      opacity: 0.1,
                      fontSize: '3rem'
                    }}>
                      {project.icons[0]}
                    </div>
                    
                    {/* Tech Icons Row */}
                    <div style={{
                      display: 'flex',
                      gap: '10px',
                      marginBottom: '12px',
                      flexWrap: 'wrap'
                    }}>
                      {project.icons.map((icon, i) => (
                        <motion.span
                          key={i}
                          whileHover={{ scale: 1.2, rotate: 5 }}
                          style={{
                            color: project.color,
                            fontSize: '1.1rem',
                            background: `${project.color}15`,
                            padding: '6px',
                            borderRadius: '10px',
                            display: 'inline-flex'
                          }}
                        >
                          {icon}
                        </motion.span>
                      ))}
                    </div>
                    
                    <h3 style={{
                      fontSize: '1.1rem',
                      fontWeight: '700',
                      color: '#2C1810',
                      marginBottom: '5px',
                      lineHeight: '1.3'
                    }}>
                      {project.title}
                    </h3>
                    <p style={{
                      color: '#8B7355',
                      fontSize: '0.7rem',
                      fontWeight: '500',
                      marginBottom: '0'
                    }}>
                      {project.shortDesc}
                    </p>
                  </div>

                  {/* Project Body */}
                  <div style={{
                    padding: '15px',
                    flex: 1
                  }}>
                    <p style={{
                      color: '#5a3e2b',
                      fontSize: '0.78rem',
                      lineHeight: '1.6',
                      marginBottom: '15px'
                    }}>
                      {project.description}
                    </p>

                    {/* Tech Stack Tags */}
                    <div style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: '6px',
                      marginBottom: '0'
                    }}>
                      {project.technologies.map((tech, i) => (
                        <span
                          key={i}
                          style={{
                            background: 'rgba(205, 157, 92, 0.1)',
                            color: '#8B5A2B',
                            padding: '3px 10px',
                            borderRadius: '15px',
                            fontSize: '0.6rem',
                            fontWeight: '500',
                            border: '1px solid rgba(205, 157, 92, 0.3)'
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  )
}

export default Projects