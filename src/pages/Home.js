import React from 'react';
import { useCookieContent } from '../context/CookieContext';  // Import your context hook
import CookieContent from '../components/CookiesContent';

import HeroSection from '../components/HeroSection';
import Navbar from '../components/Navbar';
import TopNavbar from '../components/topNavbar';
import About from '../components/About';
import EndFooter from '../components/EndFooter';
import Services from '../components/Services';
import Experience from '../components/Experience';
import Footer from '../components/Footer';
import Process from '../components/Process';
import Team from '../components/Team';

export default function Home() {
  const { hasConsented, showPopup, acceptCookies } = useCookieContent();

  return (
    <div>
      {/* Fixed nav wrapper */}
      <div className="fixed top-0 left-0 w-full z-50">
        <TopNavbar />
        <Navbar />
      </div>

      {/* Add top padding to avoid overlap */}
      <div className={`pt-[150px] md:pt-[120px] ${!hasConsented ? 'blur-sm pointer-events-none select-none' : ''}`}>
        <HeroSection isBlurred={!hasConsented} />
        <About />
        <Services />
        <Experience />
        <Process />
        <Team />
        <Footer />
        <EndFooter />
      </div>

      {/* Show cookie popup if consent not given */}
      {showPopup && <CookieContent onAccept={acceptCookies} />}
    </div>
  );
}
