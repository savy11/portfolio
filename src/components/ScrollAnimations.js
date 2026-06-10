'use client';

import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function ScrollAnimations() {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Register ScrollTrigger plugin
    gsap.registerPlugin(ScrollTrigger);

    // Create animation context for clean mounting/unmounting
    let ctx = gsap.context(() => {
      // 1. Reveal elements using ScrollTrigger class toggles
      const reveals = gsap.utils.toArray('.reveal-3d');
      reveals.forEach((el) => {
        ScrollTrigger.create({
          trigger: el,
          start: 'top 88%',
          onEnter: () => el.classList.add('active'),
          onLeaveBack: () => el.classList.remove('active'),
        });
      });

      // 2. Parallax floating effect on ambient blobs
      gsap.to('.blob-1', {
        yPercent: 35,
        xPercent: -15,
        scrollTrigger: {
          trigger: 'body',
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.0,
        },
      });
      gsap.to('.blob-2', {
        yPercent: -45,
        xPercent: 20,
        scrollTrigger: {
          trigger: 'body',
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.2,
        },
      });
      gsap.to('.blob-3', {
        yPercent: -25,
        xPercent: -10,
        scrollTrigger: {
          trigger: 'body',
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.8,
        },
      });

      // 3. Hero text reveal on load
      gsap.fromTo(
        '.hero-content > *',
        { opacity: 0, y: 25 },
        {
          opacity: 1,
          y: 0,
          duration: 1.0,
          stagger: 0.12,
          ease: 'power3.out',
          delay: 0.1,
        }
      );
    });

    return () => {
      ctx.revert(); // Clean up on unmount
    };
  }, []);

  return null;
}
