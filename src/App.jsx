import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Projects from './pages/Projects';
import About from './pages/About';
import Skills from './pages/Skills';
import NavBar from './components/NavBar';
import AtmosphericBackground from './components/AtmosphericBackground';
import { theme } from './constants/theme';
import './style.css';
import LightBackground from './components/LightBackground';

export default function App() {
  const { pathname } = useLocation();
  const page = pathname.slice(1);
  const pageIndices = { home: 0, projects: 1, skills: 2, about: 3 };

  useEffect(() => {
    const handleMouseMove = (e) => {
      document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`);
      document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div style={{ backgroundColor: theme.bg, color: theme.text, minHeight: '100vh', fontFamily: 'Inter, sans-serif' }}>
      <LightBackground pageIndex={pageIndices[page] ?? 0} style={{ zIndex: 0 }} />
      <AtmosphericBackground strength={0.1} driftSpeed={0.15} zIndex={1} />

      {/* Mouse Glow */}
      <div style={{
        position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 2,
        background: `radial-gradient(400px circle at var(--mouse-x, 0px) var(--mouse-y, 0px), rgba(133, 218, 255, 0.12), transparent 80%)`
      }} />

      <NavBar />
      <main key={pathname}
        onAnimationEnd={(e) => {
          e.currentTarget.style.animation = 'none';
        }}
        style={{
          position: 'relative',
          zIndex: 5,
          animation: 'fadeInUp 0.5s ease-out forwards'
        }}
        >
        <Routes>
          <Route path="/" element={<Navigate to="/home" replace />} />
          <Route path="/home" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<Navigate to="/home" replace />} />
        </Routes>
      </main>
    </div>
  );
}