//custom hooks
import useInView from '@/js/customHooks/UseInView';

const Reveal = ({ as: Element = 'div', className = '', children, ...rest }) => {
  const [ref, isInView] = useInView();

  return (
    <Element ref={ref} className={`reveal ${isInView ? 'in' : ''} ${className}`} {...rest}>
      {children}
    </Element>
  );
};

export default Reveal;
