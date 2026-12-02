import { Menu, Search, X } from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

import { navigation } from '../../../data/siteContent';

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="topbar">
        <div className="container topbar-inner">
          <div className="topbar-contact"><a href="mailto:info@nshr.org">info@nshr.org</a><a href="tel:+0000000000">+000 000 0000</a></div>
          <div className="topbar-actions"><Link to="/member-login">Member login</Link><Link className="topbar-join" to="/membership/apply">Join NSHR</Link></div>
        </div>
      </div>
      <div className="container header-main">
        <Link className="brand" to="/" aria-label="NSHR home" onClick={closeMenu}>NSHR<span /></Link>
        <nav className={`primary-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
          {navigation.map((item) => <NavLink key={item.to} to={item.to} onClick={closeMenu}>{item.label}</NavLink>)}
          <Link className="mobile-join" to="/membership/apply" onClick={closeMenu}>Become a member<ArrowIcon /></Link>
        </nav>
        <div className="header-actions">
          <Link className="search-link" to="/research" aria-label="Explore research"><Search size={20} /></Link>
          <Link className="button header-join" to="/membership/apply">Become a member</Link>
          <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
    </header>
  );
}

function ArrowIcon() {
  return <span aria-hidden="true">→</span>;
}

export default Header;