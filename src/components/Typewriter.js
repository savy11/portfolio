'use client';

import React, { useEffect, useState } from 'react';

const phrases = ["Senior PHP Developer", "Full Stack Architect", "Laravel Specialist", "Backend Engineer"];

export default function Typewriter() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer;
    const currentPhrase = phrases[phraseIndex];

    const tick = () => {
      if (isDeleting) {
        if (charIndex > 0) {
          setText(currentPhrase.substring(0, charIndex - 1));
          setCharIndex(charIndex - 1);
        } else {
          // Word fully deleted, transition to typing next word
          setIsDeleting(false);
          setPhraseIndex((prev) => (prev + 1) % phrases.length);
        }
      } else {
        if (charIndex < currentPhrase.length) {
          setText(currentPhrase.substring(0, charIndex + 1));
          setCharIndex(charIndex + 1);
        } else {
          // Word fully typed, set deleting state to true
          setIsDeleting(true);
        }
      }
    };

    // Determine the next tick delay
    let delay = 100; // typing speed
    
    if (isDeleting) {
      delay = 50; // deleting speed is faster
    }

    if (!isDeleting && charIndex === currentPhrase.length) {
      delay = 2000; // pause at full word
    } else if (isDeleting && charIndex === 0) {
      delay = 500; // pause after deleting before next word
    }

    timer = setTimeout(tick, delay);

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, phraseIndex]);

  return (
    <span className="typed-text">{text}</span>
  );
}
