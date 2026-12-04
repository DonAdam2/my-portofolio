//custom hooks
import useTheme from '@/js/customHooks/UseTheme';
//components
import Tooltip from '@/js/components/shared/Tooltip';
import Icon from '@/js/components/Icon';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme(),
    isLight = theme === 'light';

  return (
    <Tooltip
      position="bottom"
      isDisplayTooltipIndicator={false}
      isParentFixed
      tooltipContent={isLight ? 'Switch to dark theme' : 'Switch to light theme'}
    >
      <button
        type="button"
        className="icon-button theme-toggle"
        onClick={toggleTheme}
        aria-label="Light theme"
        aria-pressed={isLight}
      >
        <Icon name={theme === 'light' ? 'moon' : 'sun'} />
      </button>
    </Tooltip>
  );
};

export default ThemeToggle;
