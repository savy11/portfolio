'use client';

import React, { useState } from 'react';
import ParticleBackground from '../components/ParticleBackground';
import ThemeToggle from '../components/ThemeToggle';
import Typewriter from '../components/Typewriter';
import TiltCard from '../components/TiltCard';
import ContactForm from '../components/ContactForm';
import TimelineObservers from '../components/TimelineObservers';
import Hero3D from '../components/Hero3D';
import ScrollAnimations from '../components/ScrollAnimations';
import Magnetic from '../components/Magnetic';
import FooterShader from '../components/FooterShader';
import { motion, AnimatePresence } from 'framer-motion';

const portfolioItems = [
  {
    id: 1,
    title: "Muscle Ammo",
    categories: ["redesign", "ecommerce"],
    image: "/portfolio/img/portfolio/portfolio-1.png",
    link: "https://muscleammo.in/",
    categoryLabel: "Re-Design / E-Commerce"
  },
  {
    id: 2,
    title: "Myamall",
    categories: ["ecommerce"],
    image: "/portfolio/img/portfolio/portfolio-2.png",
    link: "http://www.myamall.com/",
    categoryLabel: "E-Commerce"
  },
  {
    id: 3,
    title: "Drring",
    categories: ["redesign"],
    image: "/portfolio/img/portfolio/portfolio-3.png",
    link: "https://drring.health/",
    categoryLabel: "Re-Design"
  },
  {
    id: 4,
    title: "Apsley Tailors",
    categories: ["development"],
    image: "/portfolio/img/portfolio/portfolio-4.png",
    link: "https://www.apsleytailors.com/",
    categoryLabel: "Development"
  },
  {
    id: 5,
    title: "JJS Tailors",
    categories: ["development"],
    image: "/portfolio/img/portfolio/portfolio-5.png",
    link: "https://www.jjstailors.com/",
    categoryLabel: "Development"
  },
  {
    id: 6,
    title: "Digital Loosers",
    categories: ["redesign"],
    image: "/portfolio/img/portfolio/portfolio-6.png",
    link: "https://www.digitalloosers.com/",
    categoryLabel: "Re-Design"
  },
  {
    id: 7,
    title: "Centex Exports",
    categories: ["redesign", "development"],
    image: "/portfolio/img/portfolio/portfolio-7.png",
    link: "http://centexexports.com/",
    categoryLabel: "Re-Design / Development"
  },
  {
    id: 8,
    title: "Didar Heart Beat",
    categories: ["redesign", "ecommerce"],
    image: "/portfolio/img/portfolio/portfolio-8.png",
    link: "https://didarheartbeat.com/",
    categoryLabel: "Re-Design / E-Commerce"
  },
  /*{
    id: 9,
    title: "Leamas Tech",
    categories: ["redesign", "ecommerce"],
    image: "/portfolio/img/portfolio/portfolio-9.png",
    link: "https://leamastech.com/",
    categoryLabel: "Re-Design / E-Commerce"
  }*/
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState('all');

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  const scrollToSection = (e, id) => {
    e.preventDefault();
    closeMenu();
    const element = document.querySelector(id);
    if (element) {
      const headerHeight = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerHeight;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <>
      {/* Dynamic Backgrounds and Observers */}
      <ParticleBackground />
      <ScrollAnimations />
      <TimelineObservers />

      {/* Background blobs for premium depth */}
      <div className="blob-container">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>

      {/* Header Navigation */}
      <header className="header">
        <div className="nav-container">
          <Magnetic>
            <a href="#home" onClick={(e) => scrollToSection(e, '#home')} className="logo">
              <span>Shubham</span>.dev
            </a>
          </Magnetic>
          
          <nav className={`navbar ${menuOpen ? 'open' : ''}`}>
            <Magnetic><a href="#home" onClick={(e) => scrollToSection(e, '#home')} className="nav-link active">Home</a></Magnetic>
            <Magnetic><a href="#about" onClick={(e) => scrollToSection(e, '#about')} className="nav-link">About</a></Magnetic>
            <Magnetic><a href="#qualification" onClick={(e) => scrollToSection(e, '#qualification')} className="nav-link">Timeline</a></Magnetic>
            <Magnetic><a href="#skills" onClick={(e) => scrollToSection(e, '#skills')} className="nav-link">Skills</a></Magnetic>
            <Magnetic><a href="#services" onClick={(e) => scrollToSection(e, '#services')} className="nav-link">Services</a></Magnetic>
            <Magnetic><a href="#portfolio" onClick={(e) => scrollToSection(e, '#portfolio')} className="nav-link">Work</a></Magnetic>
            <Magnetic><a href="#contact" onClick={(e) => scrollToSection(e, '#contact')} className="nav-link">Contact</a></Magnetic>
          </nav>

          <div className="nav-actions">
            <ThemeToggle />
            <Magnetic>
              <a href="mailto:sk21438@gmail.com?subject=Hire me enquiry" className="btn btn-primary d-none-mobile">Hire Me</a>
            </Magnetic>
            <button 
              id="menu-toggle" 
              onClick={toggleMenu} 
              aria-label="Toggle Mobile Menu" 
              className={`menu-btn ${menuOpen ? 'open' : ''}`}
            >
              <span className="bar"></span>
              <span className="bar"></span>
              <span className="bar"></span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="hero-section section-padding-large">
        <div className="container hero-grid">
          <div className="hero-content">
            <h3 className="hero-subtitle">Welcome to my universe</h3>
            <h1 className="hero-title">I&apos;m <span>Shubham Kumar</span></h1>
            <h2 className="hero-typed">
              A&nbsp;<Typewriter /><span className="cursor">&nbsp;</span>
            </h2>
            <p className="hero-description">
              Senior PHP Developer & Full Stack Architect with 9+ years of experience designing, developing, and deploying high-performance applications. Expert in Laravel, Symfony, Core PHP, Node.js, Next.js, and AWS infrastructures.
            </p>
            <div className="hero-ctas">
              <Magnetic>
                <a href="#portfolio" onClick={(e) => scrollToSection(e, '#portfolio')} className="btn btn-primary">Explore My Work</a>
              </Magnetic>
              <Magnetic>
                <a href="/portfolio/docs/CV_Shubham_Kumar.pdf" target="_blank" className="btn btn-outline">
                  Download CV <i className="fa-solid fa-download icon-right"></i>
                </a>
              </Magnetic>
            </div>
          </div>
          
          <div className="hero-image-wrapper">
            <Hero3D />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about-section section-padding">
        <div className="container">
          <div className="section-header reveal-3d">
            <h2 className="section-title">About Me</h2>
            <div className="section-subtitle">9+ years of driving web innovation and solid backend engineering</div>
          </div>
          
          <div className="about-grid">
            <div className="about-stats-container reveal-3d">
              <TiltCard className="stat-card">
                <div className="tilt-card-inner">
                  <span className="stat-number">9+</span>
                  <span className="stat-label">Years Experience</span>
                </div>
              </TiltCard>
              <TiltCard className="stat-card">
                <div className="tilt-card-inner">
                  <span className="stat-number">50+</span>
                  <span className="stat-label">Projects Completed</span>
                </div>
              </TiltCard>
              <TiltCard className="stat-card">
                <div className="tilt-card-inner">
                  <span className="stat-number">AWS</span>
                  <span className="stat-label">Cloud Infrastructure</span>
                </div>
              </TiltCard>
            </div>

            <div className="about-content reveal-3d">
              <h3 className="about-heading">Transforming enterprise concepts into secure, fast, and scalable backend platforms</h3>
              <p className="about-description">
                I specialize in building secure authentication systems, modular backend workflows, and optimized RESTful APIs. I have a proven track record of refactoring legacy architectures into scalable systems, improving application response times by up to 90%. I am also passionate about mentoring junior engineers, running thorough code reviews, and collaborating in agile teams.
              </p>
              
              <div className="personal-details-grid">
                <div className="detail-item">
                  <i className="fa-solid fa-user"></i>
                  <div>
                    <span className="detail-label">Name</span>
                    <span className="detail-value">Shubham Kumar</span>
                  </div>
                </div>
                <div className="detail-item">
                  <i className="fa-solid fa-cake-candles"></i>
                  <div>
                    <span className="detail-label">Birthday</span>
                    <span className="detail-value">11 April 1997</span>
                  </div>
                </div>
                <div className="detail-item">
                  <i className="fa-solid fa-graduation-cap"></i>
                  <div>
                    <span className="detail-label">Degree</span>
                    <span className="detail-value">Bachelors (BCA)</span>
                  </div>
                </div>
                <div className="detail-item">
                  <i className="fa-solid fa-location-dot"></i>
                  <div>
                    <span className="detail-label">Location</span>
                    <span className="detail-value">Punjab, India</span>
                  </div>
                </div>
                <div className="detail-item">
                  <i className="fa-solid fa-envelope"></i>
                  <div>
                    <span className="detail-label">Email</span>
                    <span className="detail-value"><a href="mailto:sk21438@gmail.com">sk21438@gmail.com</a></span>
                  </div>
                </div>
                <div className="detail-item">
                  <i className="fa-solid fa-phone"></i>
                  <div>
                    <span className="detail-label">Phone</span>
                    <span className="detail-value"><a href="tel:+916239539616">+91 62395 39616</a></span>
                  </div>
                </div>
              </div>

              <div className="about-ctas">
                <a href="#contact" onClick={(e) => scrollToSection(e, '#contact')} className="btn btn-primary">Let&apos;s Collaborate</a>
                <span className="freelance-status available">
                  <span className="status-indicator"></span> Available for Freelance & Remote Contract
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timelines Section */}
      <section id="qualification" className="qualification-section section-padding">
        <div className="container">
          <div className="section-header reveal-3d">
            <h2 className="section-title">My Journey</h2>
            <div className="section-subtitle">Education and professional background timeline</div>
          </div>

          <div className="timeline-container">
            {/* Education Timeline */}
            <div className="timeline-col reveal-3d">
              <h3 className="timeline-title-icon"><i className="fa-solid fa-graduation-cap"></i> Education & Credentials</h3>
              <div className="timeline">
                <div className="timeline-item">
                  <div className="timeline-dot"></div>
                  <div className="timeline-date">2016 - 2019</div>
                  <TiltCard className="timeline-card">
                    <div className="tilt-card-inner">
                      <h4 className="timeline-card-title">Bachelor of Computer Applications (BCA)</h4>
                      <p className="timeline-card-subtitle">Lovely Professional University</p>
                      <p className="timeline-card-desc">Graduated with a focus on database management, software design, and object-oriented backend programming. GPA: 6.10/10.</p>
                    </div>
                  </TiltCard>
                </div>
                
                <div className="timeline-item">
                  <div className="timeline-dot"></div>
                  <div className="timeline-date">Professional Certification</div>
                  <TiltCard className="timeline-card">
                    <div className="tilt-card-inner">
                      <h4 className="timeline-card-title">Certified Front-End Developer & UI/UX Specialist</h4>
                      <p className="timeline-card-subtitle">Industry Credential</p>
                      <p className="timeline-card-desc">Specialized training in wireframing, reactive UI development using React, state architectures, and responsive layout styling rules.</p>
                    </div>
                  </TiltCard>
                </div>
              </div>
            </div>

            {/* Experience Timeline */}
            <div className="timeline-col reveal-3d">
              <h3 className="timeline-title-icon"><i className="fa-solid fa-briefcase"></i> Experience</h3>
              <div className="timeline">
                <div className="timeline-item">
                  <div className="timeline-dot"></div>
                  <div className="timeline-date">Jan 2024 – Present</div>
                  <TiltCard className="timeline-card">
                    <div className="tilt-card-inner">
                      <h4 className="timeline-card-title">Senior PHP Developer</h4>
                      <p className="timeline-card-subtitle">SmartData Enterprises Ltd. <span className="badge">Remote</span></p>
                      <p className="timeline-card-desc">Develop and maintain scalable web applications using Core PHP, Laravel and MySQL. Build secure modules for user authentication and reporting workflows. Integrated third-party payment gateways and SMS gateways. Managed application deployment on AWS (EC2, S3), refactored legacy systems into modular formats, and optimized slow database queries, improving performance by up to 90%.</p>
                    </div>
                  </TiltCard>
                </div>
                
                <div className="timeline-item">
                  <div className="timeline-dot"></div>
                  <div className="timeline-date">Mar 2022 – Nov 2022</div>
                  <TiltCard className="timeline-card">
                    <div className="tilt-card-inner">
                      <h4 className="timeline-card-title">Associate – Projects</h4>
                      <p className="timeline-card-subtitle">Cognizant Technology Solutions Pvt. Ltd. <span className="badge">Gurgaon, India</span></p>
                      <p className="timeline-card-desc">Developed enterprise web applications for Banking & Financial Services (BFS) and Booking systems. Coded high-performance backend modules, integrated internal APIs, optimized query response times, and collaborated in a strict Agile/Scrum environment.</p>
                    </div>
                  </TiltCard>
                </div>

                <div className="timeline-item">
                  <div className="timeline-dot"></div>
                  <div className="timeline-date">Dec 2018 – Dec 2020</div>
                  <TiltCard className="timeline-card">
                    <div className="tilt-card-inner">
                      <h4 className="timeline-card-title">Full Stack Developer</h4>
                      <p className="timeline-card-subtitle">Slashcode Software Pvt. Ltd. <span className="badge">Ludhiana, India</span></p>
                      <p className="timeline-card-desc">Built backend web layers using Laravel, CodeIgniter, and PHP. Designed robust RESTful APIs. Designed frontend templates using ReactJS, NextJS, jQuery, HTML5, and CSS3. Managed security integrations and third-party API configurations.</p>
                    </div>
                  </TiltCard>
                </div>

                <div className="timeline-item">
                  <div className="timeline-dot"></div>
                  <div className="timeline-date">Jun 2015 – Nov 2018</div>
                  <TiltCard className="timeline-card">
                    <div className="tilt-card-inner">
                      <h4 className="timeline-card-title">Web Developer</h4>
                      <p className="timeline-card-subtitle">Skywebzone <span className="badge">Ludhiana, India</span></p>
                      <p className="timeline-card-desc">Coded dynamic PHP sites and built custom e-commerce shopping engines, Content Management Systems (CMS), and Customer Relationship Management (CRM) portals. Programmed database structures and connected standard payment gateways.</p>
                    </div>
                  </TiltCard>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="skills-section section-padding">
        <div className="container">
          <div className="section-header reveal-3d">
            <h2 className="section-title">My Skillset</h2>
            <div className="section-subtitle">Detailed breakdown of technologies and tools I utilize</div>
          </div>

          <div className="skills-grid">
            {/* Backend skills */}
            <div className="skills-col reveal-3d">
              <h3 className="skills-col-title">Backend, Database & Cloud</h3>
              <div className="skills-list">
                <div className="skill-item">
                  <div className="skill-info">
                    <span className="skill-name"><i className="fa-brands fa-laravel text-orange"></i> Laravel & Symfony</span>
                    <span className="skill-percentage">90%</span>
                  </div>
                  <div className="skill-bar-container">
                    <div className="skill-bar" data-percentage="90"></div>
                  </div>
                </div>
                <div className="skill-item">
                  <div className="skill-info">
                    <span className="skill-name"><i className="fa-brands fa-php text-purple"></i> Core PHP & CodeIgniter</span>
                    <span className="skill-percentage">95%</span>
                  </div>
                  <div className="skill-bar-container">
                    <div className="skill-bar" data-percentage="95"></div>
                  </div>
                </div>
                <div className="skill-item">
                  <div className="skill-info">
                    <span className="skill-name"><i className="fa-brands fa-node-js text-teal"></i> Node.js & REST APIs</span>
                    <span className="skill-percentage">75%</span>
                  </div>
                  <div className="skill-bar-container">
                    <div className="skill-bar" data-percentage="75"></div>
                  </div>
                </div>
                <div className="skill-item">
                  <div className="skill-info">
                    <span className="skill-name"><i className="fa-solid fa-database text-cyan"></i> MySQL, MariaDB & MongoDB</span>
                    <span className="skill-percentage">90%</span>
                  </div>
                  <div className="skill-bar-container">
                    <div className="skill-bar" data-percentage="90"></div>
                  </div>
                </div>
                <div className="skill-item">
                  <div className="skill-info">
                    <span className="skill-name"><i className="fa-brands fa-aws text-orange-dark"></i> Cloud Deployments (AWS EC2/S3, CI/CD)</span>
                    <span className="skill-percentage">80%</span>
                  </div>
                  <div className="skill-bar-container">
                    <div className="skill-bar" data-percentage="80"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Frontend & AI skills */}
            <div className="skills-col reveal-3d">
              <h3 className="skills-col-title">Frontend & AI tools</h3>
              <div className="skills-list">
                <div className="skill-item">
                  <div className="skill-info">
                    <span className="skill-name"><i className="fa-brands fa-react text-cyan"></i> ReactJS & NextJS</span>
                    <span className="skill-percentage">65%</span>
                  </div>
                  <div className="skill-bar-container">
                    <div className="skill-bar" data-percentage="65"></div>
                  </div>
                </div>
                <div className="skill-item">
                  <div className="skill-info">
                    <span className="skill-name"><i className="fa-brands fa-js-square text-yellow"></i> JavaScript & jQuery</span>
                    <span className="skill-percentage">85%</span>
                  </div>
                  <div className="skill-bar-container">
                    <div className="skill-bar" data-percentage="85"></div>
                  </div>
                </div>
                <div className="skill-item">
                  <div className="skill-info">
                    <span className="skill-name"><i className="fa-brands fa-sass text-pink"></i> HTML5, CSS3, SCSS & Bootstrap</span>
                    <span className="skill-percentage">90%</span>
                  </div>
                  <div className="skill-bar-container">
                    <div className="skill-bar" data-percentage="90"></div>
                  </div>
                </div>
                <div className="skill-item">
                  <div className="skill-info">
                    <span className="skill-name"><i className="fa-solid fa-robot text-teal"></i> AI Tools (ChatGPT, ClaudeCode, Cursor, Copilot)</span>
                    <span className="skill-percentage">95%</span>
                  </div>
                  <div className="skill-bar-container">
                    <div className="skill-bar" data-percentage="95"></div>
                  </div>
                </div>
                <div className="skill-item">
                  <div className="skill-info">
                    <span className="skill-name"><i className="fa-brands fa-git-alt text-orange"></i> Git, Jira & Agile / SCRUM</span>
                    <span className="skill-percentage">85%</span>
                  </div>
                  <div className="skill-bar-container">
                    <div className="skill-bar" data-percentage="85"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services-section section-padding">
        <div className="container">
          <div className="section-header reveal-3d">
            <h2 className="section-title">My Services</h2>
            <div className="section-subtitle">High-quality professional services customized for your needs</div>
          </div>

          <div className="services-grid">
            <div className="reveal-3d">
              <TiltCard className="service-card">
                <div className="tilt-card-inner">
                  <div className="service-icon-wrapper">
                    <i className="fa-solid fa-palette"></i>
                  </div>
                  <h3 className="service-card-title">Web Design</h3>
                  <p className="service-card-desc">
                    Creating visually captivating, modern, and user-centric designs customized to express your unique brand identity. Responsive layouts that look stunning on any screen.
                  </p>
                  <a href="mailto:sk21438@gmail.com?subject=Inquiry for Web Design Service" className="service-link">
                    Inquire Now <i className="fa-solid fa-arrow-right-long"></i>
                  </a>
                </div>
              </TiltCard>
            </div>

            <div className="reveal-3d">
              <TiltCard className="service-card">
                <div className="tilt-card-inner">
                  <div className="service-icon-wrapper">
                    <i className="fa-solid fa-code"></i>
                  </div>
                  <h3 className="service-card-title">Web Development</h3>
                  <p className="service-card-desc">
                    Engineering dynamic, fast, and feature-rich websites with neat code architecture. Specializing in modern technologies to build scalable infrastructures.
                  </p>
                  <a href="mailto:sk21438@gmail.com?subject=Inquiry for Web Development Service" className="service-link">
                    Inquire Now <i className="fa-solid fa-arrow-right-long"></i>
                  </a>
                </div>
              </TiltCard>
            </div>

            <div className="reveal-3d">
              <TiltCard className="service-card">
                <div className="tilt-card-inner">
                  <div className="service-icon-wrapper">
                    <i className="fa-solid fa-desktop"></i>
                  </div>
                  <h3 className="service-card-title">UI/UX Development</h3>
                  <p className="service-card-desc">
                    Wireframing, prototyping, and coding responsive user experiences. Building clean, high-performance UI systems with micro-animations that maximize user satisfaction.
                  </p>
                  <a href="mailto:sk21438@gmail.com?subject=Inquiry for UI/UX Development Service" className="service-link">
                    Inquire Now <i className="fa-solid fa-arrow-right-long"></i>
                  </a>
                </div>
              </TiltCard>
            </div>

            <div className="reveal-3d">
              <TiltCard className="service-card">
                <div className="tilt-card-inner">
                  <div className="service-icon-wrapper">
                    <i className="fa-solid fa-laptop-code"></i>
                  </div>
                  <h3 className="service-card-title">Web App Development</h3>
                  <p className="service-card-desc">
                    Building bespoke, high-performance web applications using robust logic (React, PHP, Node). Delivering secure systems for booking, calculations, and data processing.
                  </p>
                  <a href="mailto:sk21438@gmail.com?subject=Inquiry for Web App Development Service" className="service-link">
                    Inquire Now <i className="fa-solid fa-arrow-right-long"></i>
                  </a>
                </div>
              </TiltCard>
            </div>

            <div className="reveal-3d">
              <TiltCard className="service-card">
                <div className="tilt-card-inner">
                  <div className="service-icon-wrapper">
                    <i className="fa-solid fa-magnifying-glass-chart"></i>
                  </div>
                  <h3 className="service-card-title">SEO Optimization</h3>
                  <p className="service-card-desc">
                    Fine-tuning pages, indexing headers, and implementing structured schema metadata to drive consistent organic traffic and rank your business high on major engines.
                  </p>
                  <a href="mailto:sk21438@gmail.com?subject=Inquiry for SEO Service" className="service-link">
                    Inquire Now <i className="fa-solid fa-arrow-right-long"></i>
                  </a>
                </div>
              </TiltCard>
            </div>

            <div className="reveal-3d">
              <TiltCard className="service-card">
                <div className="tilt-card-inner">
                  <div className="service-icon-wrapper">
                    <i className="fa-solid fa-arrows-spin"></i>
                  </div>
                  <h3 className="service-card-title">Website Re-Design</h3>
                  <p className="service-card-desc">
                    Revamping deprecated interfaces into fast, mobile-friendly websites. Modernizing CSS systems, visual structure, and overall navigation flow.
                  </p>
                  <a href="mailto:sk21438@gmail.com?subject=Inquiry for Web Re-Design Service" className="service-link">
                    Inquire Now <i className="fa-solid fa-arrow-right-long"></i>
                  </a>
                </div>
              </TiltCard>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="portfolio-section section-padding">
        <div className="container">
          <div className="section-header reveal-3d">
            <h2 className="section-title">My Portfolio</h2>
            <div className="section-subtitle">A showcase of projects featuring custom design and engineering</div>
          </div>

          {/* Portfolio Filters */}
          <div className="portfolio-filters-wrapper reveal-3d">
            <ul className="portfolio-filters">
              <Magnetic><li className={`filter-btn ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>All</li></Magnetic>
              <Magnetic><li className={`filter-btn ${filter === 'redesign' ? 'active' : ''}`} onClick={() => setFilter('redesign')}>Re-Design</li></Magnetic>
              <Magnetic><li className={`filter-btn ${filter === 'development' ? 'active' : ''}`} onClick={() => setFilter('development')}>Development</li></Magnetic>
              <Magnetic><li className={`filter-btn ${filter === 'ecommerce' ? 'active' : ''}`} onClick={() => setFilter('ecommerce')}>E-Commerce</li></Magnetic>
            </ul>
          </div>

          {/* Portfolio Grid */}
          <motion.div layout className="portfolio-grid">
            <AnimatePresence mode="popLayout">
              {portfolioItems
                .filter((item) => filter === 'all' || item.categories.includes(filter))
                .map((item) => {
                  const isWide = item.id === 1 || item.id === 5 || item.id === 9;
                  return (
                    <motion.div
                      layout
                      initial={{ opacity: 0, scale: 0.9, y: 15 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.9, y: 15 }}
                      transition={{ duration: 0.35, ease: 'easeInOut' }}
                      key={item.id}
                      className={`reveal-3d active ${isWide ? 'portfolio-bento-wide' : ''}`}
                    >
                      <TiltCard className="portfolio-item-card">
                        <div className="tilt-card-inner portfolio-card-inner">
                          {/* Browser Window Header Mockup */}
                          <div className="portfolio-card-header">
                            <div className="browser-dots">
                              <span className="dot dot-red"></span>
                              <span className="dot dot-yellow"></span>
                              <span className="dot dot-green"></span>
                            </div>
                            <span className="browser-url">
                              {item.link.replace('https://', '').replace('http://', '').replace('www.', '').replace(/\/$/, '')}
                            </span>
                          </div>

                          {/* Screenshot Content Box */}
                          <div className="portfolio-img-box">
                            <img src={item.image} alt={item.title} className="portfolio-image" />
                            <div className="portfolio-img-overlay"></div>
                          </div>

                          {/* Glass Details Footer */}
                          <div className="portfolio-card-details">
                            <div className="portfolio-meta">
                              <div className="portfolio-category-tags">
                                {item.categories.map((cat, idx) => (
                                  <span key={idx} className={`category-tag tag-${cat}`}>
                                    {cat === 'redesign' ? 'Re-Design' : cat === 'ecommerce' ? 'E-Commerce' : 'Development'}
                                  </span>
                                ))}
                              </div>
                              <h4 className="portfolio-item-title">{item.title}</h4>
                            </div>
                            <div className="portfolio-actions">
                              <a href={item.link} target="_blank" rel="noopener noreferrer" className="portfolio-link-btn" aria-label={`Visit ${item.title}`}>
                                <span>Visit Site</span>
                                <i className="fa-solid fa-arrow-right-long arrow-icon"></i>
                              </a>
                            </div>
                          </div>
                        </div>
                      </TiltCard>
                    </motion.div>
                  );
                })
              }
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section section-padding">
        <div className="container">
          <div className="section-header reveal-3d">
            <h2 className="section-title">Get In Touch</h2>
            <div className="section-subtitle">Let&apos;s discuss how we can work together on your next project</div>
          </div>

          <div className="contact-grid">
            <div className="reveal-3d">
              <TiltCard className="contact-info-wrapper">
                <div className="tilt-card-inner">
                  <h3 className="contact-info-title">Contact Information</h3>
                  <p className="contact-info-desc">Feel free to reach out via the form, directly by phone, or email. I look forward to connecting!</p>
                  
                  <div className="info-links-list">
                    <div className="info-link-card">
                      <div className="info-card-icon"><i className="fa-solid fa-envelope"></i></div>
                      <div className="info-card-details">
                        <span className="info-card-label">Email Me</span>
                        <a href="mailto:sk21438@gmail.com" className="info-card-value">sk21438@gmail.com</a>
                      </div>
                    </div>

                    <div className="info-link-card">
                      <div className="info-card-icon"><i className="fa-solid fa-phone"></i></div>
                      <div className="info-card-details">
                        <span className="info-card-label">Call Me</span>
                        <a href="tel:+916239539616" className="info-card-value">+91 62395 39616</a>
                      </div>
                    </div>

                    <div className="info-link-card">
                      <div className="info-card-icon"><i className="fa-solid fa-location-dot"></i></div>
                      <div className="info-card-details">
                        <span className="info-card-label">Location</span>
                        <span className="info-card-value">Ludhiana, Punjab, India</span>
                      </div>
                    </div>
                  </div>

                  <div className="social-wrapper">
                    <span className="social-title">Follow Me</span>
                    <div className="social-links">
                      <a href="https://www.linkedin.com/in/shubham-kumar-5694a5142" target="_blank" aria-label="LinkedIn"><i className="fa-brands fa-linkedin-in"></i></a>
                      <a href="https://github.com/savy11/" target="_blank" aria-label="GitHub"><i className="fa-brands fa-github"></i></a>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </div>

            <ContactForm />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <FooterShader />
        <div className="container footer-container">
          <p className="footer-copy">&copy; {new Date().getFullYear()} Shubham Kumar. All Rights Reserved.</p>
          <div className="footer-bottom-links">
            <Magnetic><a href="#home" onClick={(e) => scrollToSection(e, '#home')}>Home</a></Magnetic>
            <Magnetic><a href="#about" onClick={(e) => scrollToSection(e, '#about')}>About</a></Magnetic>
            <Magnetic><a href="#portfolio" onClick={(e) => scrollToSection(e, '#portfolio')}>Projects</a></Magnetic>
            <Magnetic><a href="#contact" onClick={(e) => scrollToSection(e, '#contact')}>Contact</a></Magnetic>
          </div>
        </div>
      </footer>

      {/* Back to Top Button */}
      <Magnetic>
        <button 
          id="back-to-top" 
          onClick={scrollToTop} 
          className="back-to-top-btn" 
          aria-label="Back to Top"
        >
          <i className="fa-solid fa-chevron-up"></i>
        </button>
      </Magnetic>
    </>
  );
}
