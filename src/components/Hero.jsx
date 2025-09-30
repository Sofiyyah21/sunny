import React from "react";

// desktop & mobile hero images
import heroMobile from "../assets/images/mobile/image-header.jpg";
import heroDesktop from "../assets/images/desktop/image-header.jpg";

// arrow icon
import arrowDown from "../assets/images/icons/icon-arrow-down.svg";

const Hero = () => {
  return (
    <section className="hero">
      <picture>
        <source media="(max-width: 768px)" srcSet={heroMobile} />
        <source media="(min-width: 769px)" srcSet={heroDesktop} />
        <img src={heroDesktop} alt="Orange slice" className="hero-image" />
      </picture>

      <div className="container hero-content">
        <h1>We are creatives</h1>
        <div className="arrow-down">
          <img src={arrowDown} alt="Scroll down" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
