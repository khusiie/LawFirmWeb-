import React from 'react';
import { useCookieContent } from '../context/CookieContext';
import CookieContent from '../components/CookiesContent';

import Navbar from '../components/Navbar';
import TopHeader from '../components/topNavbar';
import Footer from '../components/Footer';
import EndFooter from '../components/EndFooter';
import HeroSection from '../components/service/HeroSection';
import LawServicesPage from '../components/service/LawServices';

const Service = () => {
  const { hasConsented, showPopup, acceptCookies } = useCookieContent();

  return (
    <div>
      <div className="fixed top-0 left-0 w-full z-50">
        <TopHeader />
        <Navbar />
      </div>

      <div className={`pt-[150px] md:pt-[120px] ${!hasConsented ? 'blur-sm pointer-events-none select-none' : ''}`}>
        <HeroSection isBlurred={!hasConsented} />
        <LawServicesPage />

        <Footer />
        <EndFooter />
      </div>

      {showPopup && <CookieContent onAccept={acceptCookies} />}
    </div>
  );
};

export default Service;
