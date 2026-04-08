import React from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import { motion } from 'framer-motion'
import { 
  FaJava, FaJs, FaPython, FaCode, FaDatabase, FaGitAlt, 
  FaGithub, FaReact, FaBootstrap, FaHtml5, FaCss3Alt,
  FaServer, FaNodeJs
} from 'react-icons/fa'
import { 
  SiSpringboot, SiMysql, SiC, SiCplusplus, 
  SiNetlify, SiVercel
} from 'react-icons/si'
import { GiSkills } from 'react-icons/gi'

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      icon: <FaCode size={24} />,
      skills: [
        { name: "Java", level: 90, icon: <FaJava />, color: "#f89820" },
        { name: "JavaScript/ES6+", level: 85, icon: <FaJs />, color: "#f7df1e" },
        { name: "C", level: 75, icon: <SiC />, color: "#00599c" },
        { name: "C++", level: 70, icon: <SiCplusplus />, color: "#00599c" },
        { name: "Python", level: 65, icon: <FaPython />, color: "#3776ab" }
      ]
    },
    {
      title: "Backend Technologies",
      icon: <FaServer size={24} />,
      skills: [
        { name: "Spring Boot", level: 85, icon: <SiSpringboot />, color: "#6db33f" },
        { name: "RESTful APIs", level: 88, icon: <FaCode />, color: "#61dafb" },
        { name: "JDBC", level: 82, icon: <FaDatabase />, color: "#4479a1" },
        { name: "Servlets", level: 78, icon: <FaServer />, color: "#f89820" },
        { name: "Node.js", level: 65, icon: <FaNodeJs />, color: "#68a063" }
      ]
    },
    {
      title: "Frontend Technologies",
      icon: <FaReact size={24} />,
      skills: [
        { name: "React.js", level: 85, icon: <FaReact />, color: "#61dafb" },
        { name: "React Hooks", level: 82, icon: <FaReact />, color: "#61dafb" },
        { name: "HTML5", level: 90, icon: <FaHtml5 />, color: "#e34c26" },
        { name: "CSS3", level: 88, icon: <FaCss3Alt />, color: "#264de4" },
        { name: "Bootstrap", level: 85, icon: <FaBootstrap />, color: "#7952b3" }
      ]
    },
    {
      title: "Databases",
      icon: <FaDatabase size={24} />,
      skills: [
        { name: "MySQL", level: 85, icon: <SiMysql />, color: "#4479a1" },
        { name: "SQL", level: 88, icon: <FaDatabase />, color: "#f89820" },
        { name: "Database Design", level: 82, icon: <FaDatabase />, color: "#6db33f" },
        { name: "CRUD Operations", level: 90, icon: <FaCode />, color: "#ff6b6b" }
      ]
    },
    {
      title: "Developer Tools",
      icon: <FaGitAlt size={24} />,
      skills: [
        { name: "Git", level: 85, icon: <FaGitAlt />, color: "#f34f29" },
        { name: "GitHub", level: 88, icon: <FaGithub />, color: "#333" },
        { name: "VS Code", level: 90, icon: <FaCode />, color: "#007acc" },
        { name: "Eclipse", level: 80, icon: <FaCode />, color: "#2c2255" },
        { name: "Netlify", level: 75, icon: <SiNetlify />, color: "#00c7b7" },
        { name: "Vercel", level: 75, icon: <SiVercel />, color: "#000000" }
      ]
    },
    {
      title: "Core Concepts",
      icon: <GiSkills size={24} />,
      skills: [
        { name: "OOP", level: 90, icon: <FaCode />, color: "#f89820" },
        { name: "Data Structures", level: 85, icon: <FaCode />, color: "#61dafb" },
        { name: "Algorithms", level: 82, icon: <FaCode />, color: "#6db33f" },
        { name: "DBMS", level: 85, icon: <FaDatabase />, color: "#4479a1" },
        { name: "Authentication", level: 80, icon: <FaServer />, color: "#ff6b6b" },
        { name: "Session Management", level: 78, icon: <FaServer />, color: "#f89820" }
      ]
    }
  ]

  return (
    <section 
      id="skills" 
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
          viewport={{ once: false }}
          className="text-center mb-5"
        >
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            style={{
              color: '#CD9D5C',
              fontWeight: '600',
              letterSpacing: '2px',
              fontSize: '0.9rem',
              textTransform: 'uppercase',
              display: 'inline-block',
              marginBottom: '10px'
            }}
          >
            My Expertise
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            style={{
              fontSize: '2.5rem',
              fontWeight: '700',
              color: '#2C1810',
              marginBottom: '15px'
            }}
          >
            Technical Skills
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            transition={{ delay: 0.4 }}
            style={{
              width: '80px',
              height: '3px',
              background: '#CD9D5C',
              margin: '0 auto',
              borderRadius: '3px'
            }}
          />
        </motion.div>

        {/* Skills Grid - 3 columns on desktop, 2 on tablet, 1 on mobile */}
        <Row className="g-4">
          {skillCategories.map((category, catIdx) => (
            <Col lg={4} md={6} key={catIdx}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: catIdx * 0.1 }}
                viewport={{ once: false }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                style={{
                  background: '#FFFFFF',
                  borderRadius: '20px',
                  padding: '20px',
                  boxShadow: '0 8px 20px rgba(0, 0, 0, 0.05)',
                  border: '1px solid rgba(205, 157, 92, 0.2)',
                  height: '100%',
                  transition: 'all 0.3s ease'
                }}
              >
                {/* Category Header */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  marginBottom: '20px',
                  paddingBottom: '12px',
                  borderBottom: '2px solid rgba(205, 157, 92, 0.3)'
                }}>
                  <div style={{
                    background: 'linear-gradient(135deg, #CD9D5C20, #CD9D5C05)',
                    padding: '10px',
                    borderRadius: '14px',
                    color: '#CD9D5C'
                  }}>
                    {category.icon}
                  </div>
                  <h4 style={{
                    fontSize: '1.2rem',
                    fontWeight: '700',
                    color: '#2C1810',
                    margin: 0
                  }}>
                    {category.title}
                  </h4>
                </div>

                {/* Skills List */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  {category.skills.map((skill, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -15 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.03 }}
                      viewport={{ once: false }}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px'
                      }}
                    >
                      {/* Skill Icon */}
                      <div style={{
                        width: '34px',
                        height: '34px',
                        background: `${skill.color}10`,
                        borderRadius: '10px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: skill.color,
                        fontSize: '1.1rem',
                        transition: 'all 0.2s ease'
                      }}>
                        {skill.icon}
                      </div>
                      
                      {/* Skill Info */}
                      <div style={{ flex: 1 }}>
                        <div style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          marginBottom: '5px'
                        }}>
                          <span style={{
                            fontSize: '0.85rem',
                            fontWeight: '500',
                            color: '#5a3e2b'
                          }}>
                            {skill.name}
                          </span>
                          <span style={{
                            fontSize: '0.75rem',
                            color: '#CD9D5C',
                            fontWeight: '600'
                          }}>
                            {skill.level}%
                          </span>
                        </div>
                        <div style={{
                          height: '6px',
                          background: '#F0E6D8',
                          borderRadius: '4px',
                          overflow: 'hidden'
                        }}>
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            transition={{ duration: 0.8, delay: idx * 0.03 }}
                            viewport={{ once: false }}
                            style={{
                              height: '100%',
                              background: `linear-gradient(90deg, ${skill.color}, #CD9D5C)`,
                              borderRadius: '4px'
                            }}
                          />
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  )
}

export default Skills