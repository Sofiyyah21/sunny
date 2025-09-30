import React from 'react'
import logo from "../assets/images/icons/logo.svg";


const Header = () => {
  return (
    <header>
        <div className="container header-container">
            <a href="#" className="logo">
            <img src={logo} alt="Sunnyside Creative Agency logo" />
            </a>
            <nav className="nav-desktop">
                <ul>
                    <li><a href="#">About</a></li>
                    <li><a href="#">Services</a></li>
                    <li><a href="#">Projects</a></li>
                    <li><a href="#" className="btn">Contact</a></li>
                </ul>
            </nav>
            <button className="mobile-menu-btn" id="mobileMenuBtn" aria-label="Toggle mobile menu">
                <svg width="24" height="18" xmlns="http://www.w3.org/2000/svg">
                    <path d="M24 16v2H0v-2h24zm0-8v2H0V8h24zm0-8v2H0V0h24z" fill="#FFF" fill-rule="evenodd"/>
                </svg>
            </button>
            <div className="mobile-menu" id="mobileMenu">
                <ul>
                    <li><a href="#">About</a></li>
                    <li><a href="#">Services</a></li>
                    <li><a href="#">Projects</a></li>
                    <li><a href="#" className="btn">Contact</a></li>
                </ul>
            </div>
        </div>
    </header>
  );
};

export default Header;