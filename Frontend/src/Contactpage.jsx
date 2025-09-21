import React from 'react';
import PageBoundary from './library/layouts/PageBoundary';
import Header from './sections/Header';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

function Contactpage() {
  return (
    <PageBoundary className='bg-black text-white'>
        <Header />
        <div className='flex flex-col items-start justify-start w-full'>
            <div className='py-24'>
                <h3 className='text-4xl'>Contact Our Team</h3>
                <p className='text-base mt-8'>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
                <div className='flex flex-row flex-wrap gap-6 py-12'>
                    <p className='text-xl'>Logo</p>
                    <p className='text-xl'>Logo</p>
                    <p className='text-xl'>Logo</p>
                    <p className='text-xl'>Logo</p>
                    <p className='text-xl'>Logo</p>
                    <p className='text-xl'>Logo</p>
                </div>
            </div>
            <Contact />
        </div>
        <Footer />
    </PageBoundary>
  )
}

export default Contactpage;
