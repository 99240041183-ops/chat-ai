import { useEffect, useState } from 'react';

export default function ThemeToggle() {
  const [dark, setDark] = useState(() => {
    // Initialize from localStorage or system preference
    const stored = localStorage.getItem('theme');
    if (stored) return stored === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    const theme = dark ? 'dark' : 'light';
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('theme', theme);
  }, [dark]);

  return (
    <button
      className="toggle-btn"
      onClick={() => setDark((prev) => !prev)}
      aria-label="Toggle dark/light mode"
    >
      {dark ? '🌙 Dark' : '☀️ Light'}
    </button>
  );
}
