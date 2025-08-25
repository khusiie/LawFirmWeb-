import React from 'react';
import { useCookieContent } from '../context/CookieContext'; 
import CookieContent from '../components/CookiesContent';

import Navbar from '../components/Navbar';
import TopHeader from '../components/topNavbar';
import Footer from '../components/Footer';
import EndFooter from '../components/EndFooter';
import HeroSection from '../components/contactus/HeroSection';
import Contactus from '../components/contactus/contactus';
import CarrierPage from '../components/contactus/carrierpage';
import Testimonials from '../components/Abouttestimonial';

const Contact = () => {
  const { hasConsented, showPopup, acceptCookies } = useCookieContent();

  return (
    <div>
      <div className="fixed top-0 left-0 w-full z-50">
        <TopHeader />
        <Navbar />
      </div>

      <div className={`pt-[150px] md:pt-[120px] ${!hasConsented ? 'blur-sm pointer-events-none select-none' : ''}`}>
        <HeroSection isBlurred={!hasConsented} />
        <Contactus />
        <CarrierPage />
        <Testimonials />
        <Footer />
        <EndFooter />
      </div>

      {/* Show cookie popup if consent not given */}
      {showPopup && <CookieContent onAccept={acceptCookies} />}
    </div>
  );
};

export default Contact;
