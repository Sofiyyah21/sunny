import React from 'react';
import { Link } from 'react-router-dom';
import logo from "../assets/images/icons/logo.svg";

const Header = () => {
    return (
        <header>
            <div className="container header-container">
                {/* Logo as Link to home */}
                <Link to="/" className="logo">
                    <img src={logo} alt="Sunnyside Creative Agency logo"/>
                </Link>
                
                <nav className="nav-desktop">
                    <ul>
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/services">Services</Link></li>
                        <li><Link to="/projects">Projects</Link></li>
                        <li><Link to="/contact" className="btn">Contact</Link></li>
                    </ul>
                </nav>
                
                <button className="mobile-menu-btn" id="mobileMenuBtn" aria-label="Toggle mobile menu">
                    <svg width="24" height="18" xmlns="http://www.w3.org/2000/svg">
                        <path d="M24 16v2H0v-2h24zm0-8v2H0V8h24zm0-8v2H0V0h24z" fill="#FFF" fillRule="evenodd"/>
                    </svg>
                </button>
                
                <div className="mobile-menu" id="mobileMenu">
                    <ul>
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/services">Services</Link></li>
                        <li><Link to="/projects">Projects</Link></li>
                        <li><Link to="/contact" className="btn">Contact</Link></li>
                    </ul>
                </div>
            </div>
        </header>
    );
};

export default Header;