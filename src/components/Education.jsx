import React, { useEffect, useState } from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import { motion } from 'framer-motion'
import { FaGraduationCap, FaSchool, FaUniversity, FaCalendarAlt, FaMapMarkerAlt } from 'react-icons/fa'
import { GiGraduateCap } from 'react-icons/gi'

const Education = () => {
  const [animate, setAnimate] = useState(false)
  const [sectionKey, setSectionKey] = useState(0)

  const educationData = [
    {
      icon: <FaGraduationCap size={38} />,
      title: "Secondary School",
      institution: "Sant Janabai Vidyalay",
      location: "Gangakhed",
      year: "2019",
      marks: "89.00%",
      grade: "Distinction",
      color: "#f89820"
    },
    {
      icon: <FaSchool size={38} />,
      title: "Higher Secondary",
      institution: "Kai. Rajiv Gandhi Secondary School",
      location: "Gangakhed",
      year: "2021",
      marks: "88.50%",
      grade: "Distinction",
      color: "#61dafb"
    },
    {
      icon: <GiGraduateCap size={38} />,
      title: "Bachelor of Computer Science",
      institution: "College of Computer Science and Information Technology",
      location: "Latur",
      year: "2024",
      marks: "9.32 CGPA",
      grade: "Outstanding",
      color: "#6db33f"
    },
    {
      icon: <FaUniversity size={38} />,
      title: "Master of Computer Applications",
      institution: "Alard Institute of Management Sciences",
      location: "Pune",
      year: "2024-2026",
      marks: "Pursuing",
      grade: "Current",
      color: "#CD9D5C"
    }
  ]

  // Reset animation when section comes into view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Reset animation by toggling state
            setAnimate(false)
            setTimeout(() => {
              setAnimate(true)
              setSectionKey(prev => prev + 1)
            }, 50)
          }
        })
      },
      { threshold: 0.3 } // Trigger when 30% of section is visible
    )

    const section = document.getElementById('education')
    if (section) {
      observer.observe(section)
    }

    return () => {
      if (section) {
        observer.unobserve(section)
      }
    }
  }, [])

  return (
    <section 
      id="education" 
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
          className="text-center mb-5"
        >
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: false }}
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
            Academic Journey
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: false }}
            style={{
              fontSize: '2.5rem',
              fontWeight: '700',
              color: '#2C1810',
              marginBottom: '15px'
            }}
          >
            My Education
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            transition={{ delay: 0.4 }}
            viewport={{ once: false }}
            style={{
              width: '80px',
              height: '3px',
              background: '#CD9D5C',
              margin: '0 auto',
              borderRadius: '3px'
            }}
          />
        </motion.div>

        {/* Timeline Style Education Cards - One by One Animation (Replays Every Time) */}
        <Row className="justify-content-center g-4">
          {educationData.map((edu, idx) => (
            <Col md={6} lg={3} key={`${sectionKey}-${idx}`}>
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ 
                  duration: 0.6,
                  delay: idx * 0.15,
                  type: "spring",
                  stiffness: 100,
                  damping: 20
                }}
                viewport={{ once: false, margin: "-50px" }}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                style={{
                  background: '#FFFFFF',
                  borderRadius: '20px',
                  padding: '28px 20px',
                  textAlign: 'center',
                  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.05)',
                  border: '1px solid rgba(205, 157, 92, 0.2)',
                  height: '100%',
                  position: 'relative',
                  overflow: 'hidden',
                  cursor: 'pointer'
                }}
              >
                {/* Decorative Top Border */}
                <div style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '4px',
                  background: `linear-gradient(90deg, ${edu.color}, #CD9D5C)`,
                  borderRadius: '4px 4px 0 0'
                }} />
                
                {/* Icon with Circle Background */}
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  style={{
                    width: '80px',
                    height: '80px',
                    margin: '0 auto 20px',
                    background: `linear-gradient(135deg, ${edu.color}20, ${edu.color}10)`,
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: edu.color,
                    border: `2px solid ${edu.color}40`
                  }}
                >
                  {edu.icon}
                </motion.div>

                {/* Year Badge */}
                <div style={{
                  display: 'inline-block',
                  background: `linear-gradient(135deg, #CD9D5C20, #CD9D5C10)`,
                  padding: '4px 12px',
                  borderRadius: '20px',
                  marginBottom: '15px',
                  border: `1px solid #CD9D5C40`
                }}>
                  <span style={{ 
                    fontSize: '0.75rem', 
                    fontWeight: '600', 
                    color: '#CD9D5C',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '5px',
                    justifyContent: 'center'
                  }}>
                    <FaCalendarAlt size={10} /> {edu.year}
                  </span>
                </div>

                {/* Title - Black Color */}
                <h5 style={{
                  fontWeight: '700',
                  color: '#000000',
                  marginBottom: '8px',
                  fontSize: '1.1rem'
                }}>
                  {edu.title}
                </h5>

                {/* Institution - Black Color */}
                <p style={{
                  color: '#000000',
                  fontSize: '0.85rem',
                  fontWeight: '500',
                  marginBottom: '5px'
                }}>
                  {edu.institution}
                </p>

                {/* Location */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '4px',
                  marginBottom: '12px'
                }}>
                  <FaMapMarkerAlt size={10} style={{ color: '#CD9D5C' }} />
                  <span style={{ fontSize: '0.75rem', color: '#000000' }}>{edu.location}</span>
                </div>

                {/* Divider */}
                <div style={{
                  width: '40px',
                  height: '2px',
                  background: 'rgba(205, 157, 92, 0.3)',
                  margin: '12px auto',
                  borderRadius: '2px'
                }} />

                {/* Marks/Grade */}
                <div>
                  <span style={{
                    fontSize: '1.1rem',
                    fontWeight: '700',
                    color: '#CD9D5C',
                    display: 'block'
                  }}>
                    {edu.marks}
                  </span>
                  {edu.grade && (
                    <span style={{
                      fontSize: '0.7rem',
                      color: '#000000',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px'
                    }}>
                      {edu.grade}
                    </span>
                  )}
                </div>
              </motion.div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  )
}

export default Education