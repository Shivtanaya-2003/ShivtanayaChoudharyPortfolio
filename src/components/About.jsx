import React from 'react'
import { Container, Row, Col, Button } from 'react-bootstrap'
import { motion } from 'framer-motion'
import { FaJava, FaReact, FaDatabase, FaCode, FaAward, FaGraduationCap } from 'react-icons/fa'
import { SiSpringboot, SiMysql } from 'react-icons/si'

const About = () => {
  const statsData = [
    { 
      icon: <FaGraduationCap size={24} />, 
      value: "8.31 CGPA", 
      label: "MCA",
      delay: 0 
    },
    { 
      icon: <FaCode size={24} />, 
      value: "10+", 
      label: "Projects",
      delay: 0.2 
    },
    { 
      icon: <FaAward size={24} />, 
      value: "Full Stack", 
      label: "Specialization",
      delay: 0.4 
    }
  ]

  const techStack = [
    { name: "Java", icon: <FaJava />, color: "#f89820" },
    { name: "Spring Boot", icon: <SiSpringboot />, color: "#6db33f" },
    { name: "React.js", icon: <FaReact />, color: "#61dafb" },
    { name: "MySQL", icon: <SiMysql />, color: "#4479a1" }
  ]

  return (
    <section 
      id="about" 
      className="min-vh-100 d-flex align-items-center"
      style={{
        background: '#FDF8F0',
        paddingTop: '80px'
      }}
    >
      <Container>
        <Row className="align-items-center g-5">
          {/* Left Side - Professional Summary */}
          <Col lg={7}>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              {/* Section Title */}
              <div className="mb-4">
                <motion.span
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  style={{
                    color: '#CD9D5C',
                    fontWeight: '600',
                    letterSpacing: '2px',
                    fontSize: '0.9rem',
                    textTransform: 'uppercase'
                  }}
                >
                  About Me
                </motion.span>
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  style={{
                    fontSize: '2.5rem',
                    fontWeight: '700',
                    color: '#2C1810',
                    marginTop: '10px',
                    marginBottom: '20px'
                  }}
                >
                  Transforming Ideas into{' '}
                  <span style={{ color: '#CD9D5C' }}>Scalable Solutions</span>
                </motion.h2>
              </div>

              {/* Professional Summary Card */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                style={{
                  background: '#FFFFFF',
                  borderRadius: '24px',
                  padding: '28px',
                  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.05)',
                  border: '1px solid rgba(205, 157, 92, 0.2)',
                  marginBottom: '25px'
                }}
              >
                <h4 style={{ 
                  color: '#CD9D5C', 
                  fontWeight: '600', 
                  marginBottom: '18px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  fontSize: '1.25rem'
                }}>
                  <FaCode /> Professional Summary
                </h4>
                <p style={{
                  color: '#5a3e2b',
                  lineHeight: '1.7',
                  fontSize: '0.98rem',
                  marginBottom: '15px'
                }}>
                  <strong style={{ color: '#CD9D5C' }}>MCA Graduate (CGPA: 8.31)</strong> with demonstrated expertise in architecting and deploying 
                  <strong> enterprise-grade full-stack applications</strong> using <strong>Java, Spring Boot, React.js, and MySQL</strong>. 
                  Successfully delivered <strong>scalable solutions</strong> including a secure Online Voting System and a comprehensive 
                  Product Management Platform, implementing <strong>RESTful APIs, JDBC, and Servlet-based architectures</strong>.
                </p>
                <p style={{
                  color: '#5a3e2b',
                  lineHeight: '1.7',
                  fontSize: '0.98rem',
                  marginBottom: '0'
                }}>
                  Possesses a <strong>solid foundation in Object-Oriented Programming, Data Structures, and Database Design</strong>, 
                  with a proven ability to write <strong>clean, maintainable code</strong>. Actively seeking a <strong>Full Stack Developer role</strong> 
                  to contribute to impactful projects and collaborate with cross-functional teams.
                </p>
                
                {/* Tech Stack Tags */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '22px' }}>
                  {techStack.map((tech, idx) => (
                    <motion.span
                      key={idx}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.5 + (idx * 0.1) }}
                      style={{
                        background: 'rgba(205, 157, 92, 0.1)',
                        color: '#8B5A2B',
                        padding: '7px 18px',
                        borderRadius: '30px',
                        fontSize: '0.88rem',
                        fontWeight: '500',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        border: '1px solid rgba(205, 157, 92, 0.3)'
                      }}
                    >
                      <span style={{ color: tech.color }}>{tech.icon}</span>
                      {tech.name}
                    </motion.span>
                  ))}
                </div>
              </motion.div>

              {/* CTA Button */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                <Button 
                  href="#education" 
                  className="btn-gradient"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '12px 32px'
                  }}
                >
                  Explore My Journey →
                </Button>
              </motion.div>
            </motion.div>
          </Col>

          {/* Right Side - Stats Cards */}
          <Col lg={5}>
            <div className="d-flex flex-column gap-4">
              {/* Profile Card */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                style={{
                  background: 'linear-gradient(135deg, #FFFFFF 0%, #FDF8F0 100%)',
                  borderRadius: '24px',
                  padding: '28px',
                  textAlign: 'center',
                  border: '1px solid rgba(205, 157, 92, 0.3)',
                  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.05)'
                }}
              >
                <h3 style={{ color: '#2C1810', fontWeight: '700', marginBottom: '8px', fontSize: '1.8rem' }}>
                  Shivtanaya Choudhary
                </h3>
                <p style={{ color: '#CD9D5C', fontWeight: '500', marginBottom: '15px', fontSize: '1rem' }}>
                  Java Full Stack Developer
                </p>
                <div style={{
                  height: '3px',
                  width: '50px',
                  background: '#CD9D5C',
                  margin: '0 auto 15px',
                  borderRadius: '3px'
                }} />
                <p style={{ color: '#5a3e2b', fontSize: '0.9rem', lineHeight: '1.6', marginBottom: '0' }}>
                  Building robust, scalable applications with modern Java technologies
                </p>
              </motion.div>

              {/* Stats Row */}
              <div className="d-flex justify-content-center gap-3">
                {statsData.map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: item.delay }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.05, y: -3 }}
                    style={{
                      flex: '1',
                      background: '#FFFFFF',
                      borderRadius: '20px',
                      padding: '18px 12px',
                      textAlign: 'center',
                      border: '1px solid rgba(205, 157, 92, 0.2)',
                      boxShadow: '0 5px 15px rgba(0, 0, 0, 0.03)',
                      cursor: 'pointer'
                    }}
                  >
                    <div style={{ color: '#CD9D5C', marginBottom: '8px' }}>
                      {item.icon}
                    </div>
                    <h4 style={{ 
                      color: '#2C1810', 
                      fontWeight: '700', 
                      fontSize: '1.3rem',
                      marginBottom: '4px'
                    }}>
                      {item.value}
                    </h4>
                    <p style={{ color: '#5a3e2b', fontSize: '0.8rem', margin: 0 }}>
                      {item.label}
                    </p>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                style={{
                  background: 'linear-gradient(135deg, #2C1810 0%, #3A2418 100%)',
                  borderRadius: '20px',
                  padding: '20px',
                  border: '1px solid rgba(205, 157, 92, 0.3)'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: '15px' }}>
                  <div style={{ textAlign: 'center', flex: '1' }}>
                    <FaCode size={22} style={{ color: '#CD9D5C', marginBottom: '6px' }} />
                    <p style={{ color: '#FFFFFF', fontSize: '0.8rem', margin: 0, fontWeight: '500' }}>Clean Code</p>
                  </div>
                  <div style={{ textAlign: 'center', flex: '1' }}>
                    <FaDatabase size={22} style={{ color: '#CD9D5C', marginBottom: '6px' }} />
                    <p style={{ color: '#FFFFFF', fontSize: '0.8rem', margin: 0, fontWeight: '500' }}>DB Design</p>
                  </div>
                  <div style={{ textAlign: 'center', flex: '1' }}>
                    <FaReact size={22} style={{ color: '#CD9D5C', marginBottom: '6px' }} />
                    <p style={{ color: '#FFFFFF', fontSize: '0.8rem', margin: 0, fontWeight: '500' }}>REST APIs</p>
                  </div>
                  <div style={{ textAlign: 'center', flex: '1' }}>
                    <SiSpringboot size={22} style={{ color: '#CD9D5C', marginBottom: '6px' }} />
                    <p style={{ color: '#FFFFFF', fontSize: '0.8rem', margin: 0, fontWeight: '500' }}>Spring Boot</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  )
}

export default About