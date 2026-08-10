import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { PiStarFourFill } from 'react-icons/pi';

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Projects', to: '/projects' },
  { label: 'Table Tennis', to: '/table-tennis' },
  { label: 'Contacts', to: '/contacts' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header className="navbar-shell">
      <style>{`
        .navbar-shell {
          position: sticky;
          top: 0;
          z-index: 30;
          width: 100%;
          padding: 1rem clamp(1rem, 3vw, 2.5rem);
          background: linear-gradient(180deg, rgba(8, 8, 8, 0.72), rgba(8, 8, 8, 0.38));
          backdrop-filter: blur(18px);
          border-bottom: 1px solid rgba(232, 220, 196, 0.08);
        }

        .navbar-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          width: 100%;
          margin: 0 auto;
        }

        .navbar-brand {
          display: inline-flex;
          align-items: center;
          gap: 0.75rem;
          color: #e8dcc4;
          text-decoration: none;
          font-family: "Montserrat", Inter, "SF Pro Display", "Segoe UI", sans-serif;
          font-size: clamp(1rem, 1.1vw, 1.15rem);
          font-weight: 300;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          white-space: nowrap;
        }

        .navbar-brand strong {
          font-weight: 700;
          color: #dfce9f;
        }

        .navbar-links {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .navbar-link {
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.75rem 1rem;
          border-radius: 999px;
          color: rgba(232, 220, 196, 0.78);
          text-decoration: none;
          font-family: "Montserrat", Inter, "SF Pro Display", "Segoe UI", sans-serif;
          font-size: 0.95rem;
          font-weight: 300;
          letter-spacing: 0.04em;
          transition: transform 180ms ease, color 180ms ease, background-color 180ms ease;
        }

        .navbar-link:hover {
          transform: translateY(-1px);
          color: #f3e8c9;
          background: rgba(223, 206, 159, 0.08);
        }

        .navbar-link.is-active {
          color: #f3e8c9;
          background: rgba(223, 206, 159, 0.12);
        }

        .navbar-link .navbar-star {
          opacity: 0;
          transform: scale(0.7) rotate(-18deg);
          transition: opacity 180ms ease, transform 180ms ease;
          color: #dfce9f;
        }

        .navbar-link.is-active .navbar-star {
          opacity: 1;
          transform: scale(1) rotate(0deg);
        }

        .navbar-toggle {
          display: none;
          align-items: center;
          justify-content: center;
          width: 2.75rem;
          height: 2.75rem;
          border: 1px solid rgba(232, 220, 196, 0.16);
          border-radius: 999px;
          background: rgba(232, 220, 196, 0.04);
          color: #e8dcc4;
          cursor: pointer;
        }

        .navbar-toggle svg {
          width: 1.25rem;
          height: 1.25rem;
        }

        .navbar-overlay {
          position: fixed;
          inset: 0;
          z-index: 20;
          background: rgba(0, 0, 0, 0.5);
          opacity: 0;
          pointer-events: none;
          transition: opacity 200ms ease;
        }

        .navbar-overlay.is-open {
          opacity: 1;
          pointer-events: auto;
        }

        .navbar-drawer {
          display: none;
        }

        @media (max-width: 767px) {
          .navbar-shell {
            padding: 0.85rem 1rem;
          }

          .navbar-toggle {
            display: inline-flex;
          }

          .navbar-links {
            display: none;
          }

          .navbar-drawer {
            display: flex;
            position: fixed;
            top: 0;
            right: 0;
            z-index: 25;
            width: min(82vw, 22rem);
            height: 100vh;
            padding: 1rem;
            background: linear-gradient(180deg, rgba(10, 10, 10, 0.98), rgba(8, 8, 8, 0.96));
            border-left: 1px solid rgba(232, 220, 196, 0.08);
            transform: translateX(${isOpen ? '0' : '100%'});
            transition: transform 240ms ease;
            flex-direction: column;
            gap: 1rem;
            box-shadow: -24px 0 60px rgba(0, 0, 0, 0.4);
          }

          .navbar-drawer-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 1rem;
            padding-bottom: 0.75rem;
            border-bottom: 1px solid rgba(232, 220, 196, 0.08);
          }

          .navbar-drawer-title {
            font-size: 0.72rem;
            font-weight: 700;
            letter-spacing: 0.22em;
            text-transform: uppercase;
            color: rgba(232, 220, 196, 0.72);
          }

          .navbar-close {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 2.5rem;
            height: 2.5rem;
            border: 1px solid rgba(232, 220, 196, 0.12);
            border-radius: 999px;
            background: rgba(232, 220, 196, 0.04);
            color: #e8dcc4;
            cursor: pointer;
          }

          .navbar-close svg {
            width: 1rem;
            height: 1rem;
          }

          .navbar-drawer-links {
            display: grid;
            gap: 0.35rem;
          }

          .navbar-drawer-link {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 1rem 0.9rem;
            border-radius: 1rem;
            color: rgba(232, 220, 196, 0.82);
            text-decoration: none;
            font-size: 1rem;
            letter-spacing: 0.03em;
            background: rgba(232, 220, 196, 0.03);
          }

          .navbar-drawer-link.is-active {
            color: #f3e8c9;
            background: rgba(223, 206, 159, 0.12);
          }

          .navbar-drawer-link .navbar-star {
            color: #dfce9f;
            opacity: 0;
            transform: translateX(-0.25rem) scale(0.8);
            transition: opacity 180ms ease, transform 180ms ease;
          }

          .navbar-drawer-link.is-active .navbar-star {
            opacity: 1;
            transform: translateX(0) scale(1);
          }
        }
      `}</style>

      <div className="navbar-inner">
        <Link className="navbar-brand" to="/" aria-label="Stanley Hsu Portfolio home">
          <strong>Stanley Hsu</strong>
          <span>| Portfolio</span>
        </Link>

        <nav className="navbar-links" aria-label="Primary navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                isActive ? 'navbar-link is-active' : 'navbar-link'
              }
            >
              <PiStarFourFill className="navbar-star" aria-hidden="true" />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          className="navbar-toggle"
          aria-label="Open navigation menu"
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsOpen((value) => !value)}
        >
          <span aria-hidden="true">☰</span>
        </button>
      </div>

      <div
        className={isOpen ? 'navbar-overlay is-open' : 'navbar-overlay'}
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
      />

      <aside id="mobile-navigation" className="navbar-drawer" aria-label="Mobile navigation">
        <div className="navbar-drawer-header">
          <div className="navbar-drawer-title">Navigation</div>
          <button
            type="button"
            className="navbar-close"
            aria-label="Close navigation menu"
            onClick={() => setIsOpen(false)}
          >
            <span aria-hidden="true">✕</span>
          </button>
        </div>

        <nav className="navbar-drawer-links" aria-label="Primary navigation mobile">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                isActive ? 'navbar-drawer-link is-active' : 'navbar-drawer-link'
              }
              onClick={() => setIsOpen(false)}
            >
              <span>{item.label}</span>
              <PiStarFourFill className="navbar-star" aria-hidden="true" />
            </NavLink>
          ))}
        </nav>
      </aside>
    </header>
  );
}
