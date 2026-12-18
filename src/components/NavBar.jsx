import MagneticButton from './MagneticButton';
import { useLocation } from 'react-router-dom';

export default function Navbar() {
  const { pathname } = useLocation();

  return (
    <nav style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1rem',
      position: 'relative',
      zIndex: 10,
      flexWrap: 'wrap',
      gap: '0.5rem'
    }}>
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', justifyContent: 'center' }}>
        {['home', 'projects', 'skills', 'about'].map((item) => (
          <MagneticButton 
            key={item} 
            to={`/${item}`}
            active={pathname === `/${item}`}
          >
            {item}
          </MagneticButton>
        ))}
      </div>
    </nav>
  );
}