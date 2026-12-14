import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import AnisaMark from './AnisaMark.jsx';
import { Caret, MenuIcon, PlaneIcon } from './Icons.jsx';

// (A paper airplane icon for Contact is parked: PlaneIcon is in Icons.jsx; give the NAV item `icon: 'plane'` to bring it back.)
// The menu, as in 2021: Home, About, Experience (with its pages under it), Projects, Contact; Leadership is new (one page, no menu). On a
// computer a section with parts opens under its word (on hover, or from the keyboard); on a small screen the menu is a
// panel under the header with every part listed.
const NAV = [
  { label: 'Home', to: '/', end: true },
  { label: 'About', to: '/about' },
  { label: 'Experience', to: '/experience' },
  { label: 'Projects', to: '/projects', match: '/projects' },
  { label: 'Leadership', to: '/leadership' },
  { label: 'Contact', to: '/contact' },
];

export default function SiteHeader() {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false); // the whole menu, on a small screen
  const [openSub, setOpenSub] = useState(null); // which section's parts are open, on a computer
  const bar = useRef(null);

  // A new page closes whatever was open.
  useEffect(() => {
    setMenuOpen(false);
    setOpenSub(null);
  }, [pathname]);

  // Escape, or a click anywhere else, closes the parts.
  useEffect(() => {
    const away = (e) => {
      if (bar.current && !bar.current.contains(e.target)) {
        setOpenSub(null);
        setMenuOpen(false);
      }
    };
    const key = (e) => {
      if (e.key === 'Escape') {
        setOpenSub(null);
        setMenuOpen(false);
      }
    };
    document.addEventListener('pointerdown', away);
    document.addEventListener('keydown', key);
    return () => {
      document.removeEventListener('pointerdown', away);
      document.removeEventListener('keydown', key);
    };
  }, []);

  const inSection = (item) => (item.match ? pathname.startsWith(item.match) : false);

  return (
    <header className="site-header" ref={bar}>
      <div className="site-header__bar">
        <Link to="/" className="site-header__brand" aria-label="Anisa Anuar, home">
          <AnisaMark className="site-header__mark" />
        </Link>

        <button
          type="button"
          className="menu-toggle"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          onClick={() => setMenuOpen((o) => !o)}
        >
          <MenuIcon open={menuOpen} />
        </button>

        <nav id="site-nav" className={`nav${menuOpen ? ' is-open' : ''}`} aria-label="Main">
          <ul className="nav__list">
            {NAV.map((item) => (
              <li key={item.label} className="nav__item">
                {item.children ? (
                  <>
                    <button
                      type="button"
                      className={`nav__button${inSection(item) ? ' is-active' : ''}`}
                      aria-expanded={openSub === item.label}
                      aria-haspopup="true"
                      onClick={() => setOpenSub((s) => (s === item.label ? null : item.label))}
                    >
                      {item.label}
                      <Caret />
                    </button>
                    <ul className={`nav__panel${openSub === item.label ? ' is-open' : ''}`}>
                      {item.children.map((child) => (
                        <li key={child.label}>
                          <NavLink
                            to={child.to}
                            end
                            className={({ isActive }) =>
                              `nav__sub${isActive && !child.to.includes('#') ? ' is-active' : ''}`
                            }
                          >
                            {child.label}
                          </NavLink>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <NavLink
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) =>
                      `nav__link${item.icon ? ' nav__link--icon' : ''}${isActive ? ' is-active' : ''}`
                    }
                  >
                    {item.icon === 'plane' && <PlaneIcon className="nav__icon" />}
                    <span className={item.icon ? 'nav__label' : undefined}>{item.label}</span>
                  </NavLink>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
