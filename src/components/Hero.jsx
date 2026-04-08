import React, { useState, useEffect } from 'react'
import { Container, Row, Col, Button } from 'react-bootstrap'
import { motion } from 'framer-motion'
import { 
  FaGithub, 
  FaLinkedin, 
  FaEnvelope,
  FaDownload
} from 'react-icons/fa'

const Hero = () => {
  const [currentRole, setCurrentRole] = useState('')
  const [roleIndex, setRoleIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  const roles = [
    "Java Fullstack Developer",
    "React.js Developer",
    "Backend Developer",
    "Frontend Developer",
    "Java Developer"
  ]

  useEffect(() => {
    const currentText = roles[roleIndex]
    
    if (isDeleting) {
      if (charIndex > 0) {
        const timeout = setTimeout(() => {
          setCurrentRole(currentText.substring(0, charIndex - 1))
          setCharIndex(charIndex - 1)
        }, 50)
        return () => clearTimeout(timeout)
      } else {
        setIsDeleting(false)
        setRoleIndex((prev) => (prev + 1) % roles.length)
      }
    } else {
      if (charIndex < currentText.length) {
        const timeout = setTimeout(() => {
          setCurrentRole(currentText.substring(0, charIndex + 1))
          setCharIndex(charIndex + 1)
        }, 100)
        return () => clearTimeout(timeout)
      } else {
        setTimeout(() => setIsDeleting(true), 2000)
      }
    }
  }, [charIndex, isDeleting, roleIndex, roles])

  const socialIcons = [
    { 
      icon: <FaGithub size={22} />, 
      link: "https://github.com/Shivtanaya-2003", 
      label: "GitHub",
      color: "#5a3e2b"
    },
    { 
      icon: <FaLinkedin size={22} />, 
      link: "https://www.linkedin.com/in/shivtanaya-choudhary-172257245", 
      label: "LinkedIn",
      color: "#5a3e2b"
    },
    { 
      icon: <FaEnvelope size={22} />, 
      link: "mailto:Schoudharytanaya005@gmail.com", 
      label: "Email",
      color: "#5a3e2b"
    }
  ]

  return (
    <section 
      id="home" 
      className="min-vh-100 d-flex align-items-center"
      style={{
        background: '#FDF8F0',
        paddingTop: '80px',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Decorative Background Elements */}
      <div style={{ position: 'absolute', top: '10%', left: '5%', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(205, 157, 92, 0.05) 0%, transparent 70%)', borderRadius: '50%' }} />
      <div style={{ position: 'absolute', bottom: '10%', right: '5%', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(205, 157, 92, 0.05) 0%, transparent 70%)', borderRadius: '50%' }} />
      
      <Container>
        <Row className="align-items-center gy-5">
          {/* Left Side - Portrait with Organic Blob Effect */}
          <Col lg={6} className="text-center text-lg-start">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="position-relative d-inline-block"
              style={{ margin: '0 auto' }}
            >
              {/* Outer Blob/Border Effect */}
              <div style={{
                position: 'relative',
                width: '380px',
                height: '380px',
                margin: '0 auto',
                borderRadius: '60% 40% 50% 50% / 45% 40% 60% 55%',
                background: 'linear-gradient(135deg, #CD9D5C 0%, #8B5A2B 100%)',
                animation: 'blobMove 8s ease-in-out infinite',
                boxShadow: '0 25px 45px -12px rgba(139, 90, 43, 0.3)'
              }}>
                {/* Inner Circle */}
                <div style={{
                  position: 'absolute',
                  top: '12px',
                  left: '12px',
                  right: '12px',
                  bottom: '12px',
                  borderRadius: '60% 40% 50% 50% / 45% 40% 60% 55%',
                  background: '#FDF8F0',
                  overflow: 'hidden',
                  boxShadow: 'inset 0 0 20px rgba(139, 90, 43, 0.1)'
                }}>
                  {/* Image Container */}
                  <div style={{
                    width: '100%',
                    height: '100%',
                    backgroundImage: 'url(/Shivtanaya.jpg)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center center',
                    backgroundRepeat: 'no-repeat',
                    borderRadius: '60% 40% 50% 50% / 45% 40% 60% 55%',
                    position: 'relative',
                    zIndex: 1,
                    transform: 'scale(1.05)'
                  }} />
                </div>

                {/* Decorative Rings */}
                <div style={{
                  position: 'absolute',
                  top: '-15px',
                  left: '-15px',
                  right: '-15px',
                  bottom: '-15px',
                  borderRadius: '60% 40% 50% 50% / 45% 40% 60% 55%',
                  border: '2px solid rgba(205, 157, 92, 0.3)',
                  pointerEvents: 'none'
                }} />
                <div style={{
                  position: 'absolute',
                  top: '-30px',
                  left: '-30px',
                  right: '-30px',
                  bottom: '-30px',
                  borderRadius: '60% 40% 50% 50% / 45% 40% 60% 55%',
                  border: '2px solid rgba(205, 157, 92, 0.15)',
                  pointerEvents: 'none'
                }} />
              </div>
            </motion.div>
          </Col>

          {/* Right Side - Content */}
          <Col lg={6}>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {/* Greeting */}
              <motion.h5
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                style={{
                  color: '#050505',
                  fontWeight: '500',
                  letterSpacing: '1px',
                  marginBottom: '1rem',
                  fontSize: '1.1rem'
                }}
              >
                Hi, Welcome to my portfolio 👋
              </motion.h5>

              {/* Name Heading - All in Gold Color */}
              <motion.h1
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                style={{
                  fontSize: '3.5rem',
                  fontWeight: '700',
                  color: '#CD9D5C',
                  marginBottom: '0.5rem',
                  lineHeight: '1.2'
                }}
              >
                Shivtanaya Choudhary
              </motion.h1>

              {/* Animated Role */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                style={{
                  fontSize: '1.5rem',
                  fontWeight: '500',
                  color: '#5a3e2b',
                  marginBottom: '1.5rem',
                  minHeight: '4rem'
                }}
              >
                I'm a{' '}
                <span style={{
                  color: '#CD9D5C',
                  fontWeight: '600',
                  borderBottom: '3px solid #CD9D5C',
                  display: 'inline-block',
                  paddingBottom: '4px'
                }}>
                  {currentRole}
                </span>
                <span style={{
                  animation: 'blink 0.7s step-end infinite',
                  marginLeft: '2px'
                }}>|</span>
              </motion.div>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                style={{
                  color: '#6B4E3A',
                  lineHeight: '1.7',
                  fontSize: '1.05rem',
                  marginBottom: '2rem',
                  maxWidth: '500px'
                }}
              >
                Passionate Java Fullstack Developer with expertise in building 
                scalable web applications using Spring Boot, React.js, and modern 
                technologies. I transform ideas into elegant, functional solutions 
                that deliver real value.
              </motion.p>

              {/* Social Icons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                style={{
                  display: 'flex',
                  gap: '1rem',
                  marginBottom: '2rem',
                  flexWrap: 'wrap'
                }}
              >
                {socialIcons.map((social, idx) => (
                  <motion.a
                    key={idx}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                    style={{
                      width: '52px',
                      height: '52px',
                      borderRadius: '50%',
                      background: '#FFFFFF',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#5a3e2b',
                      fontSize: '1.3rem',
                      transition: 'all 0.3s ease',
                      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
                      border: '1px solid rgba(205, 157, 92, 0.2)',
                      textDecoration: 'none'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.background = '#CD9D5C'
                      e.target.style.color = '#FFFFFF'
                      e.target.style.transform = 'translateY(-5px)'
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.background = '#FFFFFF'
                      e.target.style.color = '#5a3e2b'
                      e.target.style.transform = 'translateY(0)'
                    }}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </motion.div>

              {/* Download CV Button - Updated with resume path */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
              >
                <Button
                  href="/Shivtanaya.Choudhary.pdf"
                  download
                  className="d-inline-flex align-items-center gap-2"
                  style={{
                    background: 'linear-gradient(135deg, #8B5A2B 0%, #CD9D5C 100%)',
                    border: 'none',
                    padding: '12px 32px',
                    borderRadius: '50px',
                    fontWeight: '600',
                    fontSize: '1rem',
                    color: '#FFFFFF',
                    boxShadow: '0 8px 20px rgba(139, 90, 43, 0.2)',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.transform = 'translateY(-3px)'
                    e.target.style.boxShadow = '0 12px 25px rgba(139, 90, 43, 0.3)'
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = 'translateY(0)'
                    e.target.style.boxShadow = '0 8px 20px rgba(139, 90, 43, 0.2)'
                  }}
                >
                  <FaDownload /> Download CV
                </Button>
              </motion.div>
            </motion.div>
          </Col>
        </Row>
      </Container>

      <style>{`
        @keyframes blobMove {
          0%, 100% {
            border-radius: 60% 40% 50% 50% / 45% 40% 60% 55%;
          }
          50% {
            border-radius: 45% 55% 40% 60% / 55% 50% 50% 45%;
          }
        }
        
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>
    </section>
  )
}

export default Hero