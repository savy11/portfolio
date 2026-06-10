'use client';

import React, { useEffect, useState } from 'react';

export default function ThemeToggle() {
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    // Check saved theme or system preference
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const body = document.body;

    let activeTheme = 'dark';
    if (savedTheme === 'light') {
      body.classList.remove('dark-theme');
      body.classList.add('light-theme');
      activeTheme = 'light';
    } else if (savedTheme === 'dark') {
      body.classList.remove('light-theme');
      body.classList.add('dark-theme');
      activeTheme = 'dark';
    } else {
      if (systemPrefersDark) {
        body.classList.add('dark-theme');
        activeTheme = 'dark';
      } else {
        body.classList.remove('dark-theme');
        body.classList.add('light-theme');
        activeTheme = 'light';
      }
    }

    setTimeout(() => {
      setTheme(activeTheme);
    }, 0);
  }, []);

  const toggleTheme = () => {
    const body = document.body;
    if (body.classList.contains('light-theme')) {
      body.classList.remove('light-theme');
      body.classList.add('dark-theme');
      localStorage.setItem('theme', 'dark');
      setTheme('dark');
    } else {
      body.classList.remove('dark-theme');
      body.classList.add('light-theme');
      localStorage.setItem('theme', 'light');
      setTheme('light');
    }
  };

  return (
    <button 
      id="theme-toggle" 
      onClick={toggleTheme} 
      aria-label="Toggle Theme" 
      className="theme-btn"
    >
      <i className="fa-solid fa-moon moon-icon" style={{ display: theme === 'dark' ? 'block' : 'none' }}></i>
      <i className="fa-solid fa-sun sun-icon" style={{ display: theme === 'light' ? 'block' : 'none' }}></i>
    </button>
  );
}
