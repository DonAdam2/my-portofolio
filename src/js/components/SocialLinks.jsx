//constants
import { socialLinks } from '@/js/constants/constants';
//components
import Tooltip from '@/js/components/shared/Tooltip';
import Icon from '@/js/components/Icon';

const SocialLinks = ({ className = '' }) => (
  <div className={`socials ${className}`} role="group" aria-label="Profiles">
    {socialLinks.map(({ label, href, icon }) => (
      <Tooltip
        key={icon}
        position="top"
        isDisplayTooltipIndicator={false}
        tooltipContent={label}
        className="no-wrap-text"
      >
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${label} (opens in new tab)`}
        >
          <Icon name={icon} />
        </a>
      </Tooltip>
    ))}
  </div>
);

export default SocialLinks;
