import React from 'react';
import { 
  Github, Linkedin, Mail, ExternalLink, 
  Code, Palette, Zap, Users, Briefcase,
  ChevronDown, Send, MapPin, Phone,
  Calendar, CheckCircle2, ArrowRight
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import './Main.css';

export default function Main({ scrollToSection }) {
  const skills = [
    { name: 'Java', level: 95, icon:''},
    { name: 'JavaScript', level: 90, icon: '📘' },
    { name: 'Node.js', level: 85, icon: '🟢' },
    { name: 'UI/UX Design', level: 88, icon: '🎨' },
    { name: 'React', level: 80, icon: '⚛️' },
    { name: 'MySQL', level: 85, icon: '🐬' }
  ];

  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'Full-stack e-commerce solution with React, Node.js, and MongoDB',
      image: 'https://images.unsplash.com/photo-1658297063569-162817482fb6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlY29tbWVyY2UlMjB3ZWJzaXRlfGVufDF8fHx8MTc2MzE4NDI0NXww&ixlib=rb-4.1.0&q=80&w=1080',
      tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      link: '#',
      github: '#'
    },
    {
      id: 2,
      title: 'Food Delivery App',
      description: 'Full-stack food ordering system enabling user authentication, menu browsing, order placement, and order history tracking. Designed with responsive UI and optimized SQL-backed data management',
      image: 'https://media.istockphoto.com/id/2198686353/photo/phone-with-food-delivery-application-screen-background-table-in-cafe.jpg?s=2048x2048&w=is&k=20&c=MjqI8n9_VQI9V_eawO-IvPOAYQZ7c8a3WoTps5zaaYQ=',
      tags: ['JAVA', 'SQL', 'HTML,CSS'],
      link: '#',
      github: 'https://github.com/narendra605/Food-Delivery-App'
    },
    {
      id: 3,
      title: 'Reusable Recipe Card',
      description: 'A React-based application demonstrating reusable card components using props and useState. Focused on component reusability, state management, and responsive UI design.',
      image: 'https://yi-files.yellowimages.com/products/1814000/1814100/2920522-full.jpg',
      tags: ['React', 'JavaScript', 'HTML', 'CSS'],
      link: '#',
      github: 'https://github.com/narendra605/recipecard'
    },
    {
      id: 4,
      title: 'Portfolio Website',
      description: 'Creative portfolio with smooth animations and interactions',
      image: 'https://images.unsplash.com/photo-1583121182724-6f84970c0e77?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMHBvcnRmb2xpb3xlbnwxfHx8fDE3NjMxNDMyNDF8MA&ixlib=rb-4.1.0&q=80&w=1080',
      tags: ['React', 'Framer Motion', 'Tailwind'],
      link: '#',
      github: 'https://github.com/narendra605/narendra-portfolio'
    },
    {
      id: 5,
      title: 'Task Management Tool',
      description: 'Collaborative project management application',
      image: 'https://images.unsplash.com/photo-1557324232-b8917d3c3dcb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXZlbG9wbWVudCUyMGNvZGluZ3xlbnwxfHx8fDE3NjMxODIxODJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      tags: ['Vue.js', 'Firebase', 'Vuex'],
      link: '#',
      github: '#'
    },
    {
      id: 6,
      title: 'Social Media Platform',
      description: 'Full-featured social networking application',
      image: 'https://images.unsplash.com/photo-1621743018966-29194999d736?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3b3Jrc3BhY2UlMjBkZXNrfGVufDF8fHx8MTc2MzE2NTk5OXww&ixlib=rb-4.1.0&q=80&w=1080',
      tags: ['React', 'GraphQL', 'Apollo', 'AWS'],
      link: '#',
      github: '#'
    }
  ];

  const experience = [
    {
      id: 1,
      role: 'Java Full-Stack Developer',
      company: 'Tap Academy as an Intern.',
      period: 'May 2025 - Present',
      description: 'Developed and maintained multiple  projects using modern web technologies.',
      achievements: ['Delivered 3+ projects', 'Implemented CI/CD pipeline', 'Reduced bugs by 60%']
    },
    {
      id: 2,
      role: 'Frontend Developer',
      description: 'Created responsive and interactive user interfaces for various projects.',
      achievements: [ 'Built 6+ websites', 'Improved UX metrics']
    }
  ];

  return (
    <main>
      {/* Hero Section */}
      <section id="home" className="hero">
        {/* Animated Background */}
        <div className="hero-bg">
          <div className="hero-blob hero-blob-1"></div>
          <div className="hero-blob hero-blob-2"></div>
          <div className="hero-blob hero-blob-3"></div>
        </div>

        {/* Grid Pattern */}
        <div className="hero-grid"></div>

        <div className="hero-content">
          <div style={{ textAlign: 'center' }}>
            {/* Profile Image */}
            <div className="hero-profile">
              <div className="hero-avatar-wrapper">
                <div className="hero-avatar">
                  <div className="hero-avatar-inner">
                    👨‍💻
                  </div>
                </div>
                <div className="hero-status">
                  <CheckCircle2 className="hero-status-icon" />
                </div>
              </div>
            </div>

            {/* Text Content */}
            <div className="hero-text">
              <p className="hero-greeting">Hello, I'm</p>
              <h1 className="hero-title">
                Narendra
              </h1>
              <p className="hero-subtitle">
                Full-Stack Developer & UI/UX Designer
              </p>
              <p className="hero-description">
                I craft beautiful and functional digital experiences. Passionate about creating innovative solutions that make a difference.
              </p>
            </div>

            {/* Social Links */}
            <div className="hero-social">
              <a href="https://github.com/narendra605" className="hero-social-link">
                <Github className="hero-social-icon" />
              </a>
              <a href="https://www.linkedin.com/in/kota-narendra-065449327/" className="hero-social-link">
                <Linkedin className="hero-social-icon" />
              </a>
              <a href="#" className="hero-social-link">
                <Mail className="hero-social-icon" />
              </a>
            </div>

            {/* CTA Buttons */}
            <div className="hero-buttons">
              <button 
                onClick={() => scrollToSection('projects')}
                className="hero-btn-primary"
              >
                <span>View My Work</span>
                <ArrowRight className="hero-social-icon" />
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="hero-btn-secondary"
              >
                <span>Get In Touch</span>
                <Send className="hero-social-icon" />
              </button>
            </div>

            {/* Scroll Indicator */}
            <div className="hero-scroll">
              <ChevronDown className="hero-scroll-icon" />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section">
        {/* Background Effects */}
        <div className="section-bg section-bg-1"></div>
        <div className="section-bg section-bg-2"></div>
        <div className="section-grid"></div>

        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title">About <span className="section-title-gradient">Me</span></h2>
            <p className="section-subtitle">Get to know me better</p>
          </div>

          <div className="about-grid">
            <div className="about-text">
              <h3>I'm a passionate developer who loves to create. </h3>
              <p>
                I have hands-on experience building end-to-end web applications. Proficient in Java, Spring Boot, React, and SQL, with a strong focus on writing clean, maintainable code and developing user-friendly interfaces.
              </p>
              <p>
                I've built real-world projects including a Food Delivery Application, an E-commerce platform, and a Recipe Card App. Currently seeking an opportunity to contribute to a dynamic team while continuing to grow as a software developer.
              </p>
            </div>

            <div className="about-stats">
              <div className="about-stat">
                <div className="about-stat-icon">
                  <Code style={{ width: '24px', height: '24px', color: 'var(--accent)' }} />
                </div>
                <div className="about-stat-content">
                  <h4 className="about-stat-title">Clean Code</h4>
                  <p className="about-stat-description">Maintainable and scalable</p>
                </div>
              </div>
              <div className="about-stat">
                <div className="about-stat-icon">
                  <Palette style={{ width: '24px', height: '24px', color: 'var(--accent)' }} />
                </div>
                <div className="about-stat-content">
                  <h4 className="about-stat-title">Great Design</h4>
                  <p className="about-stat-description">Beautiful interfaces</p>
                </div>
              </div>
              <div className="about-stat">
                <div className="about-stat-icon">
                  <Zap style={{ width: '24px', height: '24px', color: 'var(--accent)' }} />
                </div>
                <div className="about-stat-content">
                  <h4 className="about-stat-title">Fast Performance</h4>
                  <p className="about-stat-description">Optimized for speed</p>
                </div>
              </div>
              <div className="about-stat">
                <div className="about-stat-icon">
                  <Users style={{ width: '24px', height: '24px', color: 'var(--accent)' }} />
                </div>
                <div className="about-stat-content">
                  <h4 className="about-stat-title">User Focused</h4>
                  <p className="about-stat-description">Great UX always</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section">
        <div className="section-bg section-bg-1"></div>
        <div className="section-bg section-bg-2"></div>
        <div className="section-grid"></div>
        
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title">
              Skills & <span className="section-title-gradient">Expertise</span>
            </h2>
            <p className="section-subtitle">Technologies I work with</p>
          </div>

          <div className="skills-grid">
            {skills.map((skill, index) => (
              <div 
                key={skill.name} 
                className="skill-card"
              >
                {/* Gradient Glow Effect */}
                <div className="skill-card-glow"></div>
                
                <div className="skill-card-content">
                  {/* Icon with animated background */}
                  <div className="skill-icon-wrapper">
                    <span>{skill.icon}</span>
                  </div>
                  
                  <div className="skill-header">
                    <h3 className="skill-name">{skill.name}</h3>
                    <span className="skill-level">{skill.level}%</span>
                  </div>
                  
                  {/* Modern Progress Bar */}
                  <div className="skill-progress">
                    <div
                      className="skill-progress-bar"
                      style={{ width: `${skill.level}%` }}
                    >
                      {/* Animated shimmer effect */}
                      <div className="skill-progress-shimmer"></div>
                    </div>
                  </div>
                  
                  {/* Skill level indicator */}
                  <div className="skill-indicator">
                    {skill.level >= 90 ? '⭐ Expert' : skill.level >= 80 ? '🚀 Advanced' : '✨ Proficient'}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Additional Skills */}
          <div className="skills-extra">
            <h3 className="skills-extra-title">
              Also <span className="section-title-gradient">Experienced With</span>
            </h3>
            <div className="skills-extra-tags">
              {['HTML5','CSS3','JavaScript','Git','GitHub','REST API','JDBC','JSP','J2EE','Hibernate','Spring','SpringBoot','Eclipse','Maven','Figma'].filter(Boolean).map((tech) => (
                <span key={tech} className="skills-extra-tag">{tech}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section">
        {/* Background Effects */}
        <div className="section-bg section-bg-1"></div>
        <div className="section-bg section-bg-2"></div>
        <div className="section-grid"></div>

        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title">Featured <span className="section-title-gradient">Projects</span></h2>
            <p className="section-subtitle">Some of my recent work</p>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <div key={project.id} className="project-card">
                <div className="project-image">
                  <ImageWithFallback
                    src={project.image}
                    alt={project.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  <div className="project-overlay">
                    <a href={project.link} className="project-link">
                      <ExternalLink style={{ width: '20px', height: '20px' }} />
                    </a>
                    <a href={project.github} className="project-link project-link-github">
                      <Github style={{ width: '20px', height: '20px' }} />
                    </a>
                  </div>
                </div>

                <div className="project-content">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  <div className="project-tags">
                    {project.tags.map((tag) => (
                      <span key={tag} className="project-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="section">
        {/* Background Effects */}
        <div className="section-bg section-bg-1"></div>
        <div className="section-bg section-bg-2"></div>
        <div className="section-grid"></div>

        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title">Work <span className="section-title-gradient">Experience</span></h2>
            <p className="section-subtitle">My professional journey</p>
          </div>

          <div className="experience-list">
            {experience.map((exp, index) => (
              <div key={exp.id} className="experience-item">
                {/* Timeline Line */}
                {index !== experience.length - 1 && (
                  <div className="experience-timeline"></div>
                )}

                {/* Timeline Dot */}
                <div className="experience-dot">
                  <Briefcase className="experience-dot-icon" />
                </div>

                <div className="experience-card">
                  <div className="experience-header">
                    <div>
                      <h3 className="experience-role">{exp.role}</h3>
                      <p className="experience-company">{exp.company}</p>
                    </div>
                    <div className="experience-period">
                      <Calendar className="experience-period-icon" />
                      <span>{exp.period}</span>
                    </div>
                  </div>
                  <p className="experience-description">{exp.description}</p>
                  <div className="experience-achievements">
                    {exp.achievements.map((achievement, idx) => (
                      <div key={idx} className="experience-achievement">
                        <CheckCircle2 className="experience-achievement-icon" />
                        <span>{achievement}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="section-bg section-bg-1"></div>
        <div className="section-bg section-bg-2"></div>
        <div className="section-grid"></div>

        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title">Let's Work <span className="section-title-gradient">Together</span></h2>
            <p className="section-subtitle">Have a project in mind? Let's make it happen!</p>
          </div>

          <div className="contact-grid">
            {/* Contact Info */}
            <div className="contact-info">
              <h3>Get In Touch</h3>
              <p>
                I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
              </p>

              <div className="contact-details">
                <div className="contact-detail">
                  <div className="contact-detail-icon">
                    <Mail style={{ width: '24px', height: '24px' }} />
                  </div>
                  <div className="contact-detail-info">
                    <p>Email</p>
                    <p>narrikota@gmail.com</p>
                  </div>
                </div>
                <div className="contact-detail">
                  <div className="contact-detail-icon">
                    <Phone style={{ width: '24px', height: '24px' }} />
                  </div>
                  <div className="contact-detail-info">
                    <p>Phone</p>
                    <p>+91 9989410267 </p>
                  </div>
                </div>
                <div className="contact-detail">
                  <div className="contact-detail-icon">
                    <MapPin style={{ width: '24px', height: '24px' }} />
                  </div>
                  <div className="contact-detail-info">
                    <p>Location</p>
                    <p>Bengalore, India</p>
                  </div>
                </div>
              </div>

              <div className="contact-social">
                <a href="https://github.com/narendra605" className="contact-social-link">
                  <Github style={{ width: '20px', height: '20px' }} />
                </a>
                <a href="https://www.linkedin.com/in/kota-narendra-065449327/" className="contact-social-link">
                  <Linkedin style={{ width: '20px', height: '20px' }} />
                </a>
                <a href="#" className="contact-social-link">
                  <Mail style={{ width: '20px', height: '20px' }} />
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div className="contact-form">
              <form>
                <div className="contact-form-group">
                  <label className="contact-form-label">Your Name</label>
                  <input
                    type="text"
                    className="contact-form-input"
                    placeholder="Narendra"
                  />
                </div>
                <div className="contact-form-group">
                  <label className="contact-form-label">Your Email</label>
                  <input
                    type="email"
                    className="contact-form-input"
                    placeholder="narendra@example.com"
                  />
                </div>
                <div className="contact-form-group">
                  <label className="contact-form-label">Message</label>
                  <textarea
                    rows={4}
                    className="contact-form-textarea"
                    placeholder="Tell me about your project..."
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="contact-form-submit"
                >
                  <span>Send Message</span>
                  <Send style={{ width: '20px', height: '20px' }} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
