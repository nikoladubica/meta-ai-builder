import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav>
      <div className="nav-logo">
        <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>MetaGen AI</Link>
      </div>
      <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
        <Link to="/" style={{ color: 'var(--text-main)', textDecoration: 'none', fontWeight: 600 }}>Generator</Link>
        <Link to="/setup" style={{ color: 'var(--text-main)', textDecoration: 'none', fontWeight: 600 }}>Settings</Link>
      </div>
    </nav>
  );
};

export default Navbar;
