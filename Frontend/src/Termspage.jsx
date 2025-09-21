import React from 'react';
import PageBoundary from './library/layouts/PageBoundary';
import Header from './sections/Header';
import Footer from './sections/Footer';

function Termspage() {
  return (
    <PageBoundary className='bg-black text-white'>
        <Header />
        <div className='flex flex-col items-start justify-start w-full'>
            <div className='py-24'>
                <h3 className='text-4xl'>Terms of Usage</h3>
                <p className='text-base mt-8'>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
                <div className='flex flex-col gap-0'>
                  <p className='text-base mt-8'>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
                  <p className='text-base mt-8'>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
                  <p className='text-base mt-8'>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
                  <p className='text-base mt-8'>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
                  <p className='text-base mt-8'>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
                </div>
            </div>
        </div>
        <Footer />
    </PageBoundary>
  )
}

export default Termspage;
