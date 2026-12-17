import { NavLink } from 'react-router-dom';
import { Timer } from 'lucide-react';
import { NAV_ITEMS } from './navItems.js';
import Brand from './Brand.jsx';
import Button from '../ui/Button.jsx';

export function NavList({ onNavigate }) {
  return (
    <nav aria-label="Main">
      <ul className="nav-list">
        {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
          <li key={to}>
            <NavLink to={to} end={end} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={onNavigate}>
              <Icon size={19} aria-hidden="true" />
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <Brand />
      <NavList />
      <div className="sidebar-cta">
        <strong>Five-minute session</strong>
        <p>Review, learn, listen and quiz, all in one short break.</p>
        <Button variant="light" size="sm" icon={Timer} to="/session" block>Start session</Button>
      </div>
    </aside>
  );
}
