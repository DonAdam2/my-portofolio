//images
import darkMandala from '@/public/assets/images/mandala/home/darkHome.webp';
import lightMandala from '@/public/assets/images/mandala/home/lightHome.webp';
//constants
import { CV_URL, EMAIL, LINKEDIN_URL } from '@/js/constants/constants';
//components
import Reveal from '@/js/components/shared/Reveal';
import ThemedImage from '@/js/components/ThemedImage';
import Icon from '@/js/components/Icon';
import CopyEmail from '@/js/components/CopyEmail';

const Contact = () => (
  <section className="block" id="contact">
    <div className="wrap">
      <Reveal className="contact">
        <ThemedImage darkSrc={darkMandala} lightSrc={lightMandala} className="contact-art" />
        <ThemedImage
          darkSrc={darkMandala}
          lightSrc={lightMandala}
          className="contact-art bottom-right"
        />
        <span className="eyebrow">Contact</span>
        <h2 className="display">Let&apos;s build something intelligent</h2>
        <p>
          Open to frontend leadership and AI engineering roles, and to conversations about
          AI-powered products.
        </p>
        <div className="cta">
          <a className="btn btn-primary" href={`mailto:${EMAIL}`}>
            <Icon name="mail" /> Email me
          </a>
          <a
            className="btn btn-ghost"
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="linkedin" /> LinkedIn <Icon name="external" />
            <span className="visually-hidden"> (opens in new tab)</span>
          </a>
          <a className="btn btn-ghost" href={CV_URL} download>
            <Icon name="download" /> CV
          </a>
        </div>
        <CopyEmail email={EMAIL} />
      </Reveal>
    </div>
  </section>
);

export default Contact;
