import { NAV_LINKS } from '../data/portfolioData';
import SocialIcons from './SocialIcons';

export default function Footer() {
  return (
    <footer className="site_footer">
      <div className="footer_inner">
        <div className="footer_brand">
          <h3>
            <span style={{ color: '#72a1de' }}>Rajapandian</span> P
          </h3>
          <p>DevOps Engineer • AWS Certified Cloud Practitioner</p>
        </div>

        <nav className="footer_links" aria-label="Footer Navigation">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <SocialIcons className="box_icons footer_socials" />
      </div>

      <div className="footer_bottom">
        <span>© {new Date().getFullYear()} Rajapandian P. All Rights Reserved.</span>
      </div>
    </footer>
  );
}
