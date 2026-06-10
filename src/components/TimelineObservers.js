'use client';

import React, { useEffect } from 'react';

export default function TimelineObservers() {
  useEffect(() => {
    // 1. Scroll-reveal (.reveal-3d) handled by GSAP ScrollTrigger
    // (Observer removed to prevent double-trigger conflicts)

    // 2. Skill progress bars animation Observer
    const skillsSection = document.getElementById('skills');
    const skillBars = document.querySelectorAll('.skill-bar');
    const skillsObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          skillBars.forEach(bar => {
            const percentage = bar.getAttribute('data-percentage');
            bar.style.width = percentage + '%';
          });
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15
    });

    if (skillsSection) {
      skillsObserver.observe(skillsSection);
    }

    // 3. Scroll spy and sticky header and back-to-top listeners
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    const backToTopBtn = document.getElementById('back-to-top');
    const header = document.querySelector('.header');

    const handleScroll = () => {
      const scrollY = window.pageYOffset;

      // Scroll Spy
      sections.forEach(current => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 120;
        const sectionId = current.getAttribute('id');

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          const navLink = document.querySelector(`.navbar a[href*="${sectionId}"]`);
          if (navLink) {
            navLinks.forEach(l => l.classList.remove('active'));
            navLink.classList.add('active');
          }
        }
      });

      // Back-to-top visibility
      if (backToTopBtn) {
        if (window.scrollY > 500) {
          backToTopBtn.classList.add('visible');
        } else {
          backToTopBtn.classList.remove('visible');
        }
      }

      // Sticky header shadow
      if (header) {
        if (window.scrollY > 20) {
          header.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.1)';
        } else {
          header.style.boxShadow = 'none';
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Trigger initial scroll check

    return () => {
      window.removeEventListener('scroll', handleScroll);
      revealObserver.disconnect();
      skillsObserver.disconnect();
    };
  }, []);

  return null; // Side-effect only component
}
