import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Timer } from 'lucide-react';
import { NAV_ITEMS, MOBILE_PRIMARY } from './navItems.js';
import { NavList } from './Sidebar.jsx';
import Brand from './Brand.jsx';
import Button from '../ui/Button.jsx';

export default function MobileNav() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => setOpen(false), [location.pathname]);
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const primary = NAV_ITEMS.filter((item) => MOBILE_PRIMARY.includes(item.to));
  const inMore = !MOBILE_PRIMARY.includes(location.pathname) && NAV_ITEMS.some((i) => i.to !== '/' && location.pathname.startsWith(i.to) && !MOBILE_PRIMARY.includes(i.to));

  return (
    <>
      <header className="topbar">
        <Brand />
        <Button variant="primary" size="sm" icon={Timer} to="/session">5 min</Button>
      </header>
      <nav className="bottom-nav" aria-label="Main (mobile)">
        {primary.map(({ to, short, icon: Icon, end }) => (
          <NavLink key={to} to={to} end={end} className={({ isActive }) => `bottom-link ${isActive ? 'active' : ''}`}>
            <Icon size={21} aria-hidden="true" />
            {short}
          </NavLink>
        ))}
        <button type="button" className={`bottom-link ${inMore ? 'active' : ''}`} onClick={() => setOpen(true)} aria-expanded={open} aria-controls="mobile-drawer">
          <Menu size={21} aria-hidden="true" />
          More
        </button>
      </nav>
      <div className={`drawer-backdrop ${open ? 'open' : ''}`} onClick={() => setOpen(false)} aria-hidden="true" />
      <div id="mobile-drawer" className={`drawer ${open ? 'open' : ''}`} role="dialog" aria-modal="true" aria-label="Navigation menu" hidden={!open}>
        <div className="drawer-head">
          <strong>Menu</strong>
          <button type="button" className="icon-btn" onClick={() => setOpen(false)} aria-label="Close menu"><X size={18} /></button>
        </div>
        <NavList onNavigate={() => setOpen(false)} />
      </div>
    </>
  );
}
