//components
import SocialLinks from '@/js/components/SocialLinks';

const Footer = () => (
  <footer className="footer">
    <div className="wrap footer-content">
      <span>&copy; {new Date().getFullYear()} Adam Morsi</span>
      <SocialLinks className="compact" />
    </div>
  </footer>
);

export default Footer;
