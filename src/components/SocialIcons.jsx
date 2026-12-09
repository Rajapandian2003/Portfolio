import { Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { SOCIAL_LINKS } from '../data/portfolioData';

export default function SocialIcons({ className = 'box_icons' }) {
  return (
    <div className={className}>
      <a
        href={SOCIAL_LINKS.email}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Email Rajapandian"
      >
        <Mail size={18} />
      </a>
      <a
        href={SOCIAL_LINKS.github}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub Profile"
      >
        <GithubIcon size={18} />
      </a>
      <a
        href={SOCIAL_LINKS.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn Profile"
      >
        <LinkedinIcon size={18} />
      </a>
    </div>
  );
}
