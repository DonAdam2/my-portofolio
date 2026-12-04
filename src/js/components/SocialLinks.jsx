//constants
import { socialLinks } from '@/js/constants/constants';
//components
import Tooltip from '@/js/components/shared/Tooltip';
import Icon from '@/js/components/Icon';

const SocialLinks = ({ className = '', isLabelled = false }) => (
  <div className={`socials ${className}`} role="group" aria-label="Profiles">
    {socialLinks.map(({ label, href, icon }) =>
      isLabelled ? (
        <a key={icon} href={href} target="_blank" rel="noopener noreferrer" className="labelled">
          <Icon name={icon} />
          {label}
          <span className="visually-hidden"> (opens in new tab)</span>
        </a>
      ) : (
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
      )
    )}
  </div>
);

export default SocialLinks;
