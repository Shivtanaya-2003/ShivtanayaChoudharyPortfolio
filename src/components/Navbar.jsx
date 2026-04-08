import React, { useState, useEffect } from 'react'
import { Navbar as BSNavbar, Nav, Container } from 'react-bootstrap'

const Navbar = () => {
  const [activeLink, setActiveLink] = useState('home')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
      
      const sections = ['home', 'about', 'education', 'projects', 'skills', 'certifications', 'contact']
      const scrollPosition = window.scrollY + 100
      
      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveLink(section)
            break
          }
        }
      }
    }
    
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLinkClick = (link) => {
    setActiveLink(link)
    const element = document.getElementById(link)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const navItems = ['home', 'about', 'education', 'projects', 'skills', 'certifications', 'contact']

  return (
    <BSNavbar 
      expand="lg" 
      fixed="top" 
      className={scrolled ? 'py-2 shadow-sm' : 'py-3'}
      style={{
        background: scrolled 
          ? 'rgba(44, 24, 16, 0.95)' 
          : 'rgba(44, 24, 16, 0.88)',
        backdropFilter: 'blur(10px)',
        transition: 'all 0.3s ease',
        borderBottom: '1px solid rgba(205, 157, 92, 0.25)'
      }}
    >
      <Container>
        <BSNavbar.Brand 
          href="#home" 
          className="fw-bold"
          style={{
            fontSize: '1.6rem',
            color: '#CD9D5C',
            letterSpacing: '-0.5px',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => {
            e.target.style.color = '#E8B86B'
            e.target.style.transform = 'scale(1.02)'
          }}
          onMouseLeave={(e) => {
            e.target.style.color = '#CD9D5C'
            e.target.style.transform = 'scale(1)'
          }}
        >
          Shivtanaya
        </BSNavbar.Brand>
        
        <BSNavbar.Toggle 
          aria-controls="basic-navbar-nav"
          style={{
            border: '1px solid #CD9D5C',
            backgroundColor: 'transparent'
          }}
        >
          <span style={{ color: '#CD9D5C' }}>☰</span>
        </BSNavbar.Toggle>
        
        <BSNavbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto" style={{ gap: '5px' }}>
            {navItems.map((item) => (
              <Nav.Link
                key={item}
                onClick={() => handleLinkClick(item)}
                className={`text-capitalize ${activeLink === item ? 'active' : ''}`}
                style={{
                  margin: '0 5px',
                  padding: '8px 20px',
                  borderRadius: '30px',
                  color: activeLink === item ? '#CD9D5C' : '#F5E6D3',
                  fontWeight: activeLink === item ? '600' : '500',
                  transition: 'all 0.3s ease',
                  background: activeLink === item ? 'rgba(205, 157, 92, 0.15)' : 'transparent'
                }}
                onMouseEnter={(e) => {
                  if (activeLink !== item) {
                    e.target.style.color = '#CD9D5C'
                    e.target.style.background = 'rgba(205, 157, 92, 0.1)'
                    e.target.style.transform = 'translateY(-2px)'
                  }
                }}
                onMouseLeave={(e) => {
                  if (activeLink !== item) {
                    e.target.style.color = '#F5E6D3'
                    e.target.style.background = 'transparent'
                    e.target.style.transform = 'translateY(0)'
                  }
                }}
              >
                {item === 'home' && '🏠 '}
                {item === 'about' && '👤 '}
                {item === 'education' && '🎓 '}
                {item === 'projects' && '🚀 '}
                {item === 'skills' && '💡 '}
                {item === 'certifications' && '📜 '}
                {item === 'contact' && '📧 '}
                {item}
              </Nav.Link>
            ))}
          </Nav>
        </BSNavbar.Collapse>
      </Container>
    </BSNavbar>
  )
}

export default Navbar