import React from 'react';
import Header from './sections/Header';
import Hero from './sections/Hero';
import PageBoundary from './library/layouts/PageBoundary';
import Features from './sections/Features';
import Calltoaction from './sections/Calltoaction';
import Faq from './sections/Faq';
import Footer from './sections/Footer';
import Clients from './sections/Clients';
import Benefits from './sections/Benefits';

function Landingpage() {
  return (
    <PageBoundary className='bg-black'>
        <Header />
        <Hero />
        <Features />
        <Clients />
        <Benefits />
        <Calltoaction />
        <Faq />
        <Footer />
    </PageBoundary>
  )
}

export default Landingpage;