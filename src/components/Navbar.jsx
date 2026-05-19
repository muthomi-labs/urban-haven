import { NavLink } from 'react-router-dom';
import '../styles/navbar.css';

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/products', label: 'Products' },
  { to: '/admin', label: 'Admin' },
];

export default function Navbar() {
  return (
    <header className="navbar">
      <NavLink to="/" className="navbar__brand" end>
        <span className="navbar__logo" aria-hidden="true">
          UH
        </span>
        <span>
          Urban <strong>Haven</strong>
        </span>
      </NavLink>

      <nav className="navbar__links" aria-label="Main navigation">
        {links.map(({ to, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              isActive ? 'navbar__link navbar__link--active' : 'navbar__link'
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
