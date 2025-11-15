import React from "react";
import './Footer.css';
import emailIcon from '../assets/email.png';
import instaIcon from '../assets/insta.png';
import linkedIcon from '../assets/linkedin.png';
import whatsIcon from '../assets/whatsapp.png';

const Footer = () => {
  return (
    <footer className="footer-box">
      <div className="social-card">
        <a href="mailto:exemple@email.com" className="socialContainer containerOne">
          <img src={emailIcon} alt="email" className="socialIcon" />
        </a>
        <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" className="socialContainer containerTwo">
          <img src={instaIcon} alt="instagram" className="socialIcon" />
        </a>
        <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" className="socialContainer containerThree">
          <img src={linkedIcon} alt="linkedin" className="socialIcon" />
        </a>
        <a href="https://wa.me/" target="_blank" rel="noreferrer" className="socialContainer containerFour">
          <img src={whatsIcon} alt="whatsapp" className="socialIcon" />
        </a>
       
      </div>

  
    </footer>
  );
};

export default Footer;
