import React from 'react';

//transform
import transformmobile from "../assets/Images/Mobile/image-transform.jpg";
import transformdesktop  from "../assets/Images/Desktop/image-transform.jpg";

//stand-out
import standoutmobile from "../assets/Images/Mobile/image-stand-out.jpg";
import standoutdesktop from "../assets/Images/Desktop/image-stand-out.jpg";
const Services = () => {
  return (
    <>
    <section className="services">
        <div className="service-text">
            <h2>Transform your brand</h2>
            <p>We are a full-service creative agency specializing in helping brands grow fast. Engage your clients through compelling visuals that do most of the marketing for you.</p>
            <a href="#" className="btn-learn btn-yellow">Learn more</a>
        </div>
        <div className="service-image">
            <picture>
                <source media="(max-width: 768px)" srcSet={transformmobile } />
                <source media="(min-width: 769px)" srcSet={transformdesktop } />
                <img src={transformdesktop} alt="Transform your brand" />
            </picture>
        </div>
    </section>

    <section className="services">
        <div className="service-image">
            <picture>
                <source media="(max-width: 768px)" srcSet={standoutmobile} />
                <source media="(min-width: 769px)" srcSet={standoutdesktop} />
                <img src={standoutdesktop} alt="Stand out to the right audience" />
            </picture>
        </div>
        <div className="service-text">
            <h2>Stand out to the right audience</h2>
            <p>Using a collaborative formula of designers, researchers, photographers, videographers, and copywriters, we'll build and extend your brand in digital places.</p>
            <a href="#" className="btn-learn btn-red">Learn more</a>
        </div>
    </section>
    </>
  );
};

export default Services;