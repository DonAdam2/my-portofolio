//components
import SocialLinks from '@/js/components/SocialLinks';

const Footer = () => (
  <footer className="footer">
    <div className="wrap">
      <div className="footer-content">
        <span>&copy; {new Date().getFullYear()} Adam Morsi</span>
        <SocialLinks isLabelled />
      </div>
    </div>
  </footer>
);

export default Footer;
