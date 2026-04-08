import React from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import { FaInstagram, FaLinkedin, FaGithub, FaEnvelope, FaHeart } from 'react-icons/fa'
import { motion } from 'framer-motion'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    {
      icon: <FaGithub size={20} />,
      link: "https://github.com/Shivtanaya-2003",
      label: "GitHub",
      color: "#ffffff"
    },
    {
      icon: <FaLinkedin size={20} />,
      link: "https://www.linkedin.com/in/shivtanaya-choudhary-172257245",
      label: "LinkedIn",
      color: "#ffffff"
    },
    {
      icon: <FaInstagram size={20} />,
      link: "https://www.instagram.com/tanaya_005?igsh=MWtwcmRxb254bWJ5Yw==",
      label: "Instagram",
      color: "#ffffff"
    },
    {
      icon: <FaEnvelope size={20} />,
      link: "mailto:Schoudharytanaya005@gmail.com",
      label: "Email",
      color: "#ffffff"
    }
  ]

  return (
    <footer 
      style={{
        background: '#2C1810',
        color: '#F5E6D3',
        padding: '2rem 0 1.5rem',
        borderTop: '1px solid rgba(205, 157, 92, 0.3)'
      }}
    >
      <Container>
        <Row className="align-items-center">
          {/* Left Side - Brand */}
          <Col lg={4} className="text-center text-lg-start mb-3 mb-lg-0">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <h5 style={{
                color: '#CD9D5C',
                fontSize: '1.3rem',
                fontWeight: '700',
                marginBottom: '5px'
              }}>
                Shivtanaya Choudhary
              </h5>
              <p style={{
                fontSize: '0.75rem',
                color: '#F5E6D3',
                opacity: 0.8,
                margin: 0
              }}>
                Java Full Stack Developer
              </p>
            </motion.div>
          </Col>

          {/* Center - Social Links */}
          <Col lg={4} className="text-center mb-3 mb-lg-0">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <p style={{
                fontSize: '0.8rem',
                marginBottom: '12px',
                color: '#CD9D5C',
                fontWeight: '500',
                letterSpacing: '1px'
              }}>
                CONNECT WITH ME
              </p>
              <div style={{
                display: 'flex',
                justifyContent: 'center',
                gap: '20px'
              }}>
                {socialLinks.map((social, idx) => (
                  <motion.a
                    key={idx}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.15, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                    style={{
                      width: '38px',
                      height: '38px',
                      borderRadius: '50%',
                      background: 'rgba(205, 157, 92, 0.15)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#F5E6D3',
                      fontSize: '1rem',
                      transition: 'all 0.3s ease',
                      textDecoration: 'none',
                      border: '1px solid rgba(205, 157, 92, 0.3)'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.background = '#CD9D5C'
                      e.target.style.color = '#2C1810'
                      e.target.style.transform = 'translateY(-3px)'
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.background = 'rgba(205, 157, 92, 0.15)'
                      e.target.style.color = '#F5E6D3'
                      e.target.style.transform = 'translateY(0)'
                    }}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </Col>

          {/* Right Side - Copyright */}
          <Col lg={4} className="text-center text-lg-end">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <p style={{
                fontSize: '0.7rem',
                color: '#F5E6D3',
                opacity: 0.7,
                margin: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                justifyContent: 'flex-end',
                gap: '4px'
              }}>
                © {currentYear} Shivtanaya Choudhary
              </p>
              <p style={{
                fontSize: '0.65rem',
                color: '#F5E6D3',
                opacity: 0.5,
                margin: '4px 0 0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-end',
                gap: '4px'
              }}>
                Made with <FaHeart size={10} style={{ color: '#CD9D5C' }} /> for innovation
              </p>
            </motion.div>
          </Col>
        </Row>

        {/* Divider Line */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          style={{
            height: '1px',
            background: 'linear-gradient(90deg, transparent, #CD9D5C, transparent)',
            marginTop: '1.5rem',
            marginBottom: '0'
          }}
        />
      </Container>
    </footer>
  )
}

export default Footer