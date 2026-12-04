//custom hooks
import useTheme from '@/js/customHooks/UseTheme';
//components
import Tooltip from '@/js/components/shared/Tooltip';
import Icon from '@/js/components/Icon';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme(),
    label = theme === 'light' ? 'Dark theme' : 'Light theme';

  return (
    <Tooltip position="bottom" isDisplayTooltipIndicator={false} tooltipContent={label}>
      <button
        type="button"
        className="icon-button theme-toggle"
        onClick={toggleTheme}
        aria-label={label}
      >
        <Icon name={theme === 'light' ? 'moon' : 'sun'} />
      </button>
    </Tooltip>
  );
};

export default ThemeToggle;
