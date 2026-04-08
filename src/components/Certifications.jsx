import React from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import { motion } from 'framer-motion'
import { FaCertificate, FaExternalLinkAlt, FaJava, FaReact, FaJs, FaHtml5, FaGoogle } from 'react-icons/fa'
import { SiUdemy } from 'react-icons/si'

const Certifications = () => {
  const certificates = [
    {
      title: "Java: Complete Java Core for Beginners with Exercises - 2025",
      issuer: "Udemy",
      icon: <FaJava size={24} />,
      color: "#f89820",
      platform: "Udemy",
      link: "/core_java.jpg" 
    },
    {
      title: "Introduction to Generative AI Studio",
      issuer: "Google Cloud",
      icon: <FaGoogle size={24} />,
      color: "#4285f4",
      platform: "Google Cloud",
      link: "/Generative_AI_Studio_By_GoogleCloud.jpg" 
    },
    {
      title: "Web Design Course with HTML, CSS and WordPress",
      issuer: "Udemy",
      icon: <FaHtml5 size={24} />,
      color: "#e34c26",
      platform: "Udemy",
      link: "/HTML_CSS.JPG" 
    },
    {
      title: "Java Certification: Foundations to Advance Concepts",
      issuer: "Udemy",
      icon: <FaJava size={24} />,
      color: "#f89820",
      platform: "Udemy",
      link: "/Java.jpg" 
    },
    {
      title: "The Complete JavaScript Course: From Zero to Expert",
      issuer: "Udemy",
      icon: <FaJs size={24} />,
      color: "#f7df1e",
      platform: "Udemy",
      link: "/javascript.jpg" 
    },
    {
      title: "React Crash Course: From Zero to Hero",
      issuer: "Udemy",
      icon: <FaReact size={24} />,
      color: "#61dafb",
      platform: "Udemy",
      link: "/React_Crash_Course.jpg" 
    }
  ]

  return (
    <section 
      id="certifications" 
      className="min-vh-100 d-flex align-items-center"
      style={{
        background: '#FDF8F0',
        paddingTop: '80px'
      }}
    >
      <Container>
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-5"
        >
          <motion.span style={{ color: '#CD9D5C', fontWeight: '600', letterSpacing: '2px', fontSize: '0.9rem' }}>
            Achievements
          </motion.span>
          <motion.h2 style={{ fontSize: '2.5rem', fontWeight: '700', color: '#2C1810' }}>
            Certifications & Credentials
          </motion.h2>
          <motion.div style={{ width: '80px', height: '3px', background: '#CD9D5C', margin: '15px auto' }} />
        </motion.div>

        {/* Timeline Layout */}
        <div style={{ position: 'relative', maxWidth: '800px', margin: '0 auto' }}>
          {/* Vertical Line */}
          <div style={{
            position: 'absolute',
            left: '30px',
            top: 0,
            bottom: 0,
            width: '2px',
            background: 'linear-gradient(180deg, #CD9D5C, #CD9D5C40, transparent)',
            borderRadius: '2px'
          }} />

          {certificates.map((cert, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: false }}
              style={{
                display: 'flex',
                gap: '20px',
                marginBottom: '40px',
                position: 'relative'
              }}
            >
              {/* Timeline Dot */}
              <div style={{
                width: '60px',
                height: '60px',
                background: '#FFFFFF',
                borderRadius: '50%',
                border: `3px solid ${cert.color}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
                zIndex: 2,
                background: '#FFFFFF'
              }}>
                <div style={{ color: cert.color, fontSize: '1.5rem' }}>
                  {cert.icon}
                </div>
              </div>

              {/* Content */}
              <div style={{
                flex: 1,
                background: '#FFFFFF',
                borderRadius: '16px',
                padding: '20px',
                boxShadow: '0 5px 15px rgba(0,0,0,0.05)',
                border: '1px solid rgba(205, 157, 92, 0.2)',
                marginLeft: '10px'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '10px', marginBottom: '10px' }}>
                  <h4 style={{ fontSize: '1.1rem', fontWeight: '700', color: '#2C1810', margin: 0 }}>
                    {cert.title}
                  </h4>
                </div>
                <p style={{ color: '#8B7355', fontSize: '0.85rem', marginBottom: '12px' }}>
                  Issued by: <strong style={{ color: '#CD9D5C' }}>{cert.issuer}</strong> • {cert.platform}
                </p>
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    color: '#CD9D5C',
                    fontSize: '0.8rem',
                    textDecoration: 'none',
                    fontWeight: '500'
                  }}
                >
                  <FaCertificate /> View Certificate <FaExternalLinkAlt size={10} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default Certifications