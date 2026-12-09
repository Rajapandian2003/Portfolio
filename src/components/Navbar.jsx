import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/portfolioData';
import SocialIcons from './SocialIcons';

export default function Navbar() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <>
      <header>
        <div className="left">
          <h1>
            <span style={{ color: '#72a1de' }}>Port</span>folio
          </h1>
        </div>

        <nav aria-label="Primary Navigation">
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <SocialIcons className="box_icons" />

        <button
          type="button"
          className="menu_icon"
          aria-label="Open navigation menu"
          aria-expanded={sidebarOpen}
          onClick={() => setSidebarOpen(true)}
        >
          <Menu size={30} />
        </button>
      </header>

      <aside className={`sidebar ${sidebarOpen ? 'open-sidebar' : 'close-sidebar'}`}>
        <div className="sidebar_inner">
          <button
            type="button"
            className="close_icon"
            aria-label="Close navigation menu"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={30} />
          </button>

          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={() => setSidebarOpen(false)}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <SocialIcons className="social_icon" />
        </div>
      </aside>
    </>
  );
}
