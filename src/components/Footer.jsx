import React from 'react';
import logo from "../assets/images/icons/logo.svg";
import facebook from "../assets/images/icons/icon-facebook.svg";
import instagram from "../assets/images/icons/icon-instagram.svg";
import twitter from "../assets/images/icons/icon-twitter.svg";
import pinterest from "../assets/images/icons/icon-pinterest.svg";


const Footer = () => {
  return (
    <footer>
        <div className="container">
            <a href="#" className="footer-logo">
                <img src={logo} alt="Sunnyside Creative Agency logo" />
            </a>
            <nav className="footer-nav">
                <ul>
                    <li><a href="#">About</a></li>
                    <li><a href="#">Services</a></li>
                    <li><a href="#">Projects</a></li>
                </ul>
            </nav>
            <div className="social-icons">
                <a href="#" aria-label="Facebook">
                    <img src={facebook} alt="Facebook" />
                </a>
                <a href="#" aria-label="Instagram">
                    <img src={instagram} alt="Instagram" />
                </a>
                <a href="#" aria-label="Twitter">
                    <img src={twitter} alt="Twitter" />
                </a>
                <a href="#" aria-label="Pinterest">
                    <img src={pinterest} alt="Pinterest" />
                </a>
            </div>
        </div>
    </footer>
  );
};

export default Footer;