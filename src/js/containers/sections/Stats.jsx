//constants
import { stats } from '@/js/constants/constants';
//components
import Reveal from '@/js/components/shared/Reveal';
import Tooltip from '@/js/components/shared/Tooltip';

const Stats = () => (
  <div className="wrap" id="stats">
    <Reveal className="stats">
      {stats.map(({ value, label, abbreviation }) => (
        <div className="stat" key={label}>
          <b>{value}</b>
          <span>
            {abbreviation ? (
              <>
                {label.slice(0, label.lastIndexOf(' ') + 1)}
                {/* the abbreviation stays on the line of the word before it; its full name shows
                    on hover, focus or touch, and screen readers hear it */}
                <span className="no-wrap-text">
                  {label.slice(label.lastIndexOf(' ') + 1)}{' '}
                  <Tooltip tooltipContent={abbreviation.full}>
                    <abbr className="stat-abbreviation" tabIndex={0}>
                      {abbreviation.short}
                      <span className="visually-hidden"> ({abbreviation.full})</span>
                    </abbr>
                  </Tooltip>
                </span>
              </>
            ) : (
              label
            )}
          </span>
        </div>
      ))}
    </Reveal>
  </div>
);

export default Stats;
