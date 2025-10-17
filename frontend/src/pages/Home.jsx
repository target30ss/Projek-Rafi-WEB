import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Linkedin, Phone, Mail, Award, Briefcase, ChevronRight, ExternalLink } from 'lucide-react';
import { mockData } from '../utils/mockData';
import '../styles/Home.css';

const Home = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleWhatsAppClick = () => {
    window.open(`https://wa.me/62${mockData.contact.whatsapp}`, '_blank');
  };

  const handleLinkedInClick = () => {
    window.open(mockData.contact.linkedin, '_blank');
  };

  const handleEmailClick = () => {
    window.location.href = `mailto:${mockData.contact.email}`;
  };

  return (
    <div className="portfolio-container">
      {/* Header */}
      <header className="portfolio-header">
        <div className="header-content">
          <div className="logo">
            <span className="logo-text">{mockData.name.split(' ')[0]}</span>
          </div>
          <nav className="nav-links">
            <a href="#about" className="nav-link">About</a>
            <a href="#certificates" className="nav-link">Certificates</a>
            <a href="#experience" className="nav-link">Experience</a>
            <a href="#contact" className="nav-link">Contact</a>
          </nav>
          <div className="header-social">
            <Button variant="ghost" size="icon" onClick={handleLinkedInClick} className="social-btn">
              <Linkedin size={20} />
            </Button>
            <Button variant="ghost" size="icon" onClick={handleWhatsAppClick} className="social-btn">
              <Phone size={20} />
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className={`hero-section ${isVisible ? 'visible' : ''}`}>
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">{mockData.name}</h1>
            <p className="hero-role">{mockData.role}</p>
            <p className="hero-tagline">{mockData.tagline}</p>
            <div className="hero-cta">
              <Button onClick={handleWhatsAppClick} className="cta-primary">
                <Phone size={18} className="btn-icon" />
                Get In Touch
              </Button>
              <Button variant="outline" onClick={handleLinkedInClick} className="cta-secondary">
                <Linkedin size={18} className="btn-icon" />
                View LinkedIn
              </Button>
            </div>
          </div>
          <div className="hero-image-container">
            <div className="profile-card">
              <img src={mockData.profileImage} alt={mockData.name} className="profile-image" />
              <div className="profile-badge">Available for Projects</div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about-section">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title">About Me</h2>
            <p className="section-subtitle">Passionate professional with a drive for excellence</p>
          </div>
          <div className="about-content">
            <Card className="about-card">
              <CardContent className="about-card-content">
                <p className="about-text">{mockData.bio}</p>
                <div className="stats-grid">
                  <div className="stat-item">
                    <div className="stat-number">{mockData.stats.projects}+</div>
                    <div className="stat-label">Projects</div>
                  </div>
                  <div className="stat-item">
                    <div className="stat-number">{mockData.stats.experience}+</div>
                    <div className="stat-label">Years Experience</div>
                  </div>
                  <div className="stat-item">
                    <div className="stat-number">{mockData.stats.certificates}</div>
                    <div className="stat-label">Certificates</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Certificates Section */}
      <section id="certificates" className="certificates-section">
        <div className="section-container">
          <div className="section-header">
            <Award className="section-icon" size={32} />
            <h2 className="section-title">Certificates & Achievements</h2>
            <p className="section-subtitle">Professional certifications and recognitions</p>
          </div>
          <div className="certificates-grid">
            {mockData.certificates.map((cert, index) => (
              <Card key={index} className="certificate-card">
                <div className="certificate-image-wrapper">
                  <img src={cert.image} alt={cert.title} className="certificate-image" />
                  <div className="certificate-overlay">
                    <ExternalLink size={24} />
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="certificate-title">{cert.title}</CardTitle>
                  <CardDescription className="certificate-issuer">{cert.issuer}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="certificate-date">{cert.date}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Work Experience Section */}
      <section id="experience" className="experience-section">
        <div className="section-container">
          <div className="section-header">
            <Briefcase className="section-icon" size={32} />
            <h2 className="section-title">Work Experience</h2>
            <p className="section-subtitle">My professional journey and achievements</p>
          </div>
          <div className="experience-timeline">
            {mockData.experience.map((exp, index) => (
              <Card key={index} className="experience-card">
                <div className="experience-layout">
                  <div className="experience-image-wrapper">
                    <img src={exp.image} alt={exp.company} className="experience-image" />
                  </div>
                  <CardHeader className="experience-header">
                    <CardTitle className="experience-role">{exp.role}</CardTitle>
                    <CardDescription className="experience-company">{exp.company}</CardDescription>
                    <p className="experience-period">{exp.period}</p>
                  </CardHeader>
                  <CardContent className="experience-content">
                    <p className="experience-description">{exp.description}</p>
                    <div className="experience-tags">
                      {exp.skills.map((skill, idx) => (
                        <span key={idx} className="skill-tag">{skill}</span>
                      ))}
                    </div>
                  </CardContent>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section">
        <div className="section-container">
          <div className="contact-content">
            <h2 className="contact-title">Let's Work Together</h2>
            <p className="contact-subtitle">Have a project in mind? Let's discuss how we can collaborate.</p>
            <div className="contact-methods">
              <Button onClick={handleWhatsAppClick} className="contact-btn">
                <Phone size={20} className="btn-icon" />
                WhatsApp: +62{mockData.contact.whatsapp}
              </Button>
              <Button onClick={handleLinkedInClick} variant="outline" className="contact-btn">
                <Linkedin size={20} className="btn-icon" />
                LinkedIn Profile
                <ChevronRight size={16} />
              </Button>
              <Button onClick={handleEmailClick} variant="outline" className="contact-btn">
                <Mail size={20} className="btn-icon" />
                {mockData.contact.email}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="portfolio-footer">
        <div className="footer-content">
          <p className="footer-text">© 2025 {mockData.name}. All rights reserved.</p>
          <div className="footer-social">
            <Button variant="ghost" size="icon" onClick={handleLinkedInClick}>
              <Linkedin size={18} />
            </Button>
            <Button variant="ghost" size="icon" onClick={handleWhatsAppClick}>
              <Phone size={18} />
            </Button>
            <Button variant="ghost" size="icon" onClick={handleEmailClick}>
              <Mail size={18} />
            </Button>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;