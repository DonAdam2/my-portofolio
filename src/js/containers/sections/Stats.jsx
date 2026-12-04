//constants
import { stats } from '@/js/constants/constants';
//components
import Reveal from '@/js/components/shared/Reveal';

const Stats = () => (
  <div className="wrap" id="stats">
    <Reveal className="stats">
      {stats.map(({ value, label }) => (
        <div className="stat" key={label}>
          <b>{value}</b>
          <span>{label}</span>
        </div>
      ))}
    </Reveal>
  </div>
);

export default Stats;
