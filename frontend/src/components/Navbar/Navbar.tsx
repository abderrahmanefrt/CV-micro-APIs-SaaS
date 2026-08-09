import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Eye, Menu, X, LogOut, Zap } from 'lucide-react';
import './Navbar.css';

export default function Navbar() {
  const { isAuthenticated, email, credits, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setMobileOpen(false);
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-logo" onClick={() => setMobileOpen(false)}>
          <div className="logo-icon">
            <Eye size={22} />
          </div>
          <span className="logo-text">Vision<span className="logo-accent">API</span></span>
        </Link>

        <div className={`navbar-links ${mobileOpen ? 'open' : ''}`}>
          <Link
            to="/"
            className={`nav-link ${isActive('/') ? 'active' : ''}`}
            onClick={() => setMobileOpen(false)}
          >
            Accueil
          </Link>
          <Link
            to="/docs"
            className={`nav-link ${isActive('/docs') ? 'active' : ''}`}
            onClick={() => setMobileOpen(false)}
          >
            Documentation
          </Link>
          <Link
            to="/pricing"
            className={`nav-link ${isActive('/pricing') ? 'active' : ''}`}
            onClick={() => setMobileOpen(false)}
          >
            Tarifs
          </Link>

          {isAuthenticated ? (
            <>
              <Link
                to="/dashboard"
                className={`nav-link ${isActive('/dashboard') ? 'active' : ''}`}
                onClick={() => setMobileOpen(false)}
              >
                Dashboard
              </Link>
              <Link
                to="/playground"
                className={`nav-link ${isActive('/playground') ? 'active' : ''}`}
                onClick={() => setMobileOpen(false)}
              >
                Playground
              </Link>
              <div className="nav-user-section">
                <div className="nav-credits">
                  <Zap size={14} />
                  <span>{credits} crédits</span>
                </div>
                <div className="nav-user-info">
                  <span className="nav-email">{email}</span>
                  <button className="nav-logout" onClick={handleLogout}>
                    <LogOut size={16} />
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="nav-auth-buttons">
              <Link
                to="/login"
                className="nav-btn-ghost"
                onClick={() => setMobileOpen(false)}
              >
                Connexion
              </Link>
              <Link
                to="/register"
                className="nav-btn-primary"
                onClick={() => setMobileOpen(false)}
              >
                Commencer gratuitement
              </Link>
            </div>
          )}
        </div>

        <button
          className="navbar-toggle"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </nav>
  );
}
