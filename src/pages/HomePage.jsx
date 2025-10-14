import React from 'react';
import Hero from '../components/Hero';
import Services from '../components/Services';
import Features from '../components/Features';
import Testimonials from '../components/Testimonials';
import Gallery from '../components/Gallery';

const HomePage = () => {
  return (
    <>
    <Hero />
    <Services />
    <Features />
    <Testimonials />
    <Gallery />
    </>
  );
};

export default HomePage;