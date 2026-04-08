import React, { useState } from 'react'
import { Container, Row, Col, Form, Button } from 'react-bootstrap'
import { motion } from 'framer-motion'
import { FaPaperPlane, FaEnvelope, FaPhone, FaMapMarkerAlt, FaGithub, FaLinkedin } from 'react-icons/fa'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const mailtoLink = `mailto:Schoudharytanaya005@gmail.com?subject=Contact from ${formData.name}&body=Name: ${formData.name}%0AEmail: ${formData.email}%0A%0AMessage:%0A${formData.message}`
    window.location.href = mailtoLink
    setIsSubmitted(true)
    setTimeout(() => setIsSubmitted(false), 3000)
  }

  const contactInfo = [
    {
      icon: <FaEnvelope size={22} />,
      title: "Email",
      value: "Schoudharytanaya005@gmail.com",
      link: "mailto:Schoudharytanaya005@gmail.com",
      color: "#f89820"
    },
    {
      icon: <FaPhone size={22} />,
      title: "Phone",
      value: "+91 9373672802",
      link: "tel:+919373672802",
      color: "#6db33f"
    },
    {
      icon: <FaMapMarkerAlt size={22} />,
      title: "Location",
      value: "Pune, Maharashtra",
      link: null,
      color: "#61dafb"
    }
  ]

  const socialLinks = [
    { icon: <FaGithub size={20} />, link: "https://github.com/Shivtanaya-2003", label: "GitHub", color: "#333" },
    { icon: <FaLinkedin size={20} />, link: "https://www.linkedin.com/in/shivtanaya-choudhary-172257245", label: "LinkedIn", color: "#0077b5" }
  ]

  return (
    <section 
      id="contact" 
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
          viewport={{ once: false }}
          className="text-center"
          style={{ marginBottom: '35px' }}
        >
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            style={{
              color: '#CD9D5C',
              fontWeight: '600',
              letterSpacing: '2px',
              fontSize: '0.85rem',
              textTransform: 'uppercase',
              display: 'inline-block',
              marginBottom: '8px'
            }}
          >
            Get In Touch
          </motion.span>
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
            Let's Connect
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

        <Row className="g-4 align-items-center">
          {/* Left Side - Contact Info Cards */}
          <Col lg={5}>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: false }}
            >
              {/* Contact Info Cards - Compact */}
              <div style={{ marginBottom: '25px' }}>
                {contactInfo.map((info, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + (idx * 0.1) }}
                    viewport={{ once: false }}
                    whileHover={{ x: 5 }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '15px',
                      background: '#FFFFFF',
                      padding: '15px 20px',
                      borderRadius: '14px',
                      marginBottom: '14px',
                      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.03)',
                      border: '1px solid rgba(205, 157, 92, 0.15)',
                      transition: 'all 0.3s ease'
                    }}
                  >
                    <div style={{
                      width: '45px',
                      height: '45px',
                      background: `linear-gradient(135deg, ${info.color}15, ${info.color}05)`,
                      borderRadius: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: info.color,
                      fontSize: '1.2rem'
                    }}>
                      {info.icon}
                    </div>
                    <div>
                      <h6 style={{
                        fontSize: '0.7rem',
                        fontWeight: '600',
                        color: '#CD9D5C',
                        marginBottom: '3px',
                        letterSpacing: '1px'
                      }}>
                        {info.title}
                      </h6>
                      {info.link ? (
                        <a
                          href={info.link}
                          style={{
                            color: '#2C1810',
                            textDecoration: 'none',
                            fontSize: '0.85rem',
                            fontWeight: '500',
                            transition: 'color 0.3s'
                          }}
                          onMouseEnter={(e) => e.target.style.color = '#CD9D5C'}
                          onMouseLeave={(e) => e.target.style.color = '#2C1810'}
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p style={{ color: '#2C1810', fontSize: '0.85rem', fontWeight: '500', margin: 0 }}>
                          {info.value}
                        </p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Social Links Card - Compact */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                viewport={{ once: false }}
                style={{
                  background: 'linear-gradient(135deg, #2C1810 0%, #3A2418 100%)',
                  borderRadius: '16px',
                  padding: '18px',
                  textAlign: 'center',
                  border: '1px solid rgba(205, 157, 92, 0.3)'
                }}
              >
                <h5 style={{ color: '#CD9D5C', marginBottom: '12px', fontWeight: '600', fontSize: '1rem' }}>
                  Connect with me
                </h5>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '16px' }}>
                  {socialLinks.map((social, idx) => (
                    <motion.a
                      key={idx}
                      href={social.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      style={{
                        width: '42px',
                        height: '42px',
                        borderRadius: '50%',
                        background: '#FFFFFF',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: social.color,
                        fontSize: '1.1rem',
                        transition: 'all 0.3s ease',
                        textDecoration: 'none'
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.background = '#CD9D5C'
                        e.target.style.color = '#FFFFFF'
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.background = '#FFFFFF'
                        e.target.style.color = social.color
                      }}
                    >
                      {social.icon}
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </Col>

          {/* Right Side - Contact Form - Compact */}
          <Col lg={7}>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: false }}
              style={{
                background: '#FFFFFF',
                borderRadius: '20px',
                padding: '28px',
                boxShadow: '0 12px 28px rgba(0, 0, 0, 0.05)',
                border: '1px solid rgba(205, 157, 92, 0.2)'
              }}
            >
              <h4 style={{
                color: '#2C1810',
                fontWeight: '700',
                marginBottom: '20px',
                fontSize: '1.3rem',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                <span style={{
                  width: '3px',
                  height: '20px',
                  background: '#CD9D5C',
                  borderRadius: '2px',
                  display: 'inline-block'
                }} />
                Send a Message
              </h4>

              <Form onSubmit={handleSubmit}>
                <Row className="g-2">
                  <Col md={6}>
                    <Form.Label style={{ color: '#5a3e2b', fontWeight: '500', fontSize: '0.8rem' }}>
                      Your Name *
                    </Form.Label>
                    <Form.Control
                      type="text"
                      name="name"
                      placeholder="Enter your name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      style={{
                        border: '1px solid rgba(205, 157, 92, 0.3)',
                        borderRadius: '10px',
                        padding: '10px 14px',
                        fontSize: '0.85rem'
                      }}
                    />
                  </Col>
                  <Col md={6}>
                    <Form.Label style={{ color: '#5a3e2b', fontWeight: '500', fontSize: '0.8rem' }}>
                      Your Email *
                    </Form.Label>
                    <Form.Control
                      type="email"
                      name="email"
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      style={{
                        border: '1px solid rgba(205, 157, 92, 0.3)',
                        borderRadius: '10px',
                        padding: '10px 14px',
                        fontSize: '0.85rem'
                      }}
                    />
                  </Col>
                  <Col xs={12}>
                    <Form.Label style={{ color: '#5a3e2b', fontWeight: '500', fontSize: '0.8rem' }}>
                      Your Message *
                    </Form.Label>
                    <Form.Control
                      as="textarea"
                      name="message"
                      rows={4}
                      placeholder="Type your message here..."
                      value={formData.message}
                      onChange={handleChange}
                      required
                      style={{
                        border: '1px solid rgba(205, 157, 92, 0.3)',
                        borderRadius: '10px',
                        padding: '10px 14px',
                        fontSize: '0.85rem',
                        resize: 'none'
                      }}
                    />
                  </Col>
                </Row>

                {isSubmitted && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{
                      background: '#6db33f20',
                      color: '#6db33f',
                      padding: '8px',
                      borderRadius: '8px',
                      textAlign: 'center',
                      marginTop: '12px',
                      fontSize: '0.8rem'
                    }}
                  >
                    ✓ Message sent! Check your email client.
                  </motion.div>
                )}

                <div className="text-center mt-3">
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    style={{
                      background: 'linear-gradient(135deg, #8B5A2B 0%, #CD9D5C 100%)',
                      border: 'none',
                      padding: '10px 30px',
                      borderRadius: '40px',
                      fontWeight: '600',
                      fontSize: '0.9rem',
                      color: '#FFFFFF',
                      boxShadow: '0 6px 15px rgba(139, 90, 43, 0.2)',
                      transition: 'all 0.3s ease',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.transform = 'translateY(-2px)'
                      e.target.style.boxShadow = '0 10px 20px rgba(139, 90, 43, 0.3)'
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = 'translateY(0)'
                      e.target.style.boxShadow = '0 6px 15px rgba(139, 90, 43, 0.2)'
                    }}
                  >
                    <FaPaperPlane size={14} /> Send Message
                  </motion.button>
                </div>
              </Form>
            </motion.div>
          </Col>
        </Row>
      </Container>
    </section>
  )
}

export default Contact