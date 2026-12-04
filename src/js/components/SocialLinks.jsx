//constants
import { socialLinks } from '@/js/constants/constants';
//components
import Icon from '@/js/components/Icon';

const SocialLinks = ({ className = '' }) => (
  <div className={`socials ${className}`} role="group" aria-label="Profiles">
    {socialLinks.map(({ label, href, icon }) => (
      <a key={icon} href={href} target="_blank" rel="noopener noreferrer">
        <Icon name={icon} />
        {label}
        <span className="visually-hidden"> (opens in new tab)</span>
      </a>
    ))}
  </div>
);

export default SocialLinks;
