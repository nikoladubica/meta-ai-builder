import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useUser } from '@stackframe/react';

const Navbar = () => {
  const user = useUser();

  const navigate = useNavigate();

  return (
    <nav>
      <div className="nav-logo">
        <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>MetaGen AI</Link>
      </div>
      <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
        <Link to="/" style={{ color: 'var(--text-main)', textDecoration: 'none', fontWeight: 600 }}>Generator</Link>
        <Link to="/setup" style={{ color: 'var(--text-main)', textDecoration: 'none', fontWeight: 600 }}>Setings</Link>
        {user ? (
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{user.primaryEmail}</span>
            <button className="secondary" onClick={() => user.signOut()}>Sign Out</button>
          </div>
        ) : (
          <button className="primary" onClick={() => navigate('/handler/login')}>Sign In</button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
