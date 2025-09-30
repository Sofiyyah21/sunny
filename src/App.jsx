import React from 'react';
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Features from './components/Features';
import Testimonials from './components/Testimonials';
import Gallery from './components/Gallery';
import Footer from './components/Footer';

const App = () => {
  return (
    <>
    <Header />

    <Hero></Hero>

    <Services />
    
    <Features></Features>
    
    <Testimonials />
    
    <Gallery></Gallery>

    <Footer />

    
    </>
  )
}

export default App;