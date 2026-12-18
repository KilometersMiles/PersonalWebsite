import { useState } from 'react';
import { theme } from '../constants/theme';
import { Link } from 'react-router-dom';

const MagneticButton = ({ children, to, onClick, active }) => {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const Component = to ? Link : 'button';

  const handleMouseMove = (e) => {
    const { clientX, clientY, currentTarget } = e;
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    const x = (clientX - (left + width / 2)) * 0.15; // controls stength of pull
    const y = (clientY - (top + height / 2)) * 0.15;
    setOffset({ x, y });
  };

  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
    setIsHovered(false);
  };

  const electricBlue = "#7dd3fc"; 

  return (
    <>
      <svg style={{ position: 'absolute', width: 0, height: 0, pointerEvents: 'none' }}>
        <filter id="electric-glow">
          <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="1" seed="1">
            <animate attributeName="seed" from="1" to="100" dur="2.5s" repeatCount="indefinite" />
          </feTurbulence>
          <feDisplacementMap in="SourceGraphic" scale="5" />
        </filter>
      </svg>

      <Component
        {...(to ? { to, 'aria-current': active ? 'page' : undefined } : { onClick })}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          position: 'relative',
          transform: `translate(${offset.x}px, ${offset.y}px)`,
          transition: offset.x === 0 ? 'all 0.5s cubic-bezier(0.23, 1, 0.32, 1)' : 'none',
          background: active ? 'rgba(56, 189, 248, 0.1)' : 'transparent',
          border: `1px solid ${active ? theme.primary : 'rgba(255, 255, 255, 0.15)'}`,
          backdropFilter: 'blur(8px)',
          padding: '8px 20px',
          borderRadius: '12px',
          color: active ? theme.primary : theme.text,
          cursor: 'pointer',
          textTransform: 'capitalize',
          fontWeight: '600',
          fontSize: '0.9rem',
          outline: 'none',
          overflow: 'visible', // Critical for the bolt to be seen
          display: 'inline-block',
          textDecoration: 'none',
        }}
      >
        <span style={{ position: 'relative', zIndex: 2 }}>{children}</span>

        {/* electric layer */}
        <div
          style={{
            position: 'absolute',
            inset: '-1px',
            borderRadius: '12px',
            border: `2px solid ${electricBlue}`,
            pointerEvents: 'none',
            opacity: isHovered || active ? 1 : 0,
            filter: 'url(#electric-glow)',
            boxShadow: `0 0 10px ${theme.primary}, inset 0 0 5px ${theme.primary}`,
            transition: 'opacity 0.3s ease',
            zIndex: 1,
          }}
        />
      </Component>
    </>
  );
};

export default MagneticButton;