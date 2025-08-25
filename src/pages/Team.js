import React from 'react';
import { useCookieContent } from '../context/CookieContext';
import CookieContent from '../components/CookiesContent';
import TopHeader from '../components/topNavbar';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import EndFooter from '../components/EndFooter';
import HeroSection from '../components/team/HeroSection';
import Process from '../components/Process';
import OurTeam from '../components/team/Ourteam';
import Testimonials from '../components/team/testimonials';

const Team = () => {
  const { hasConsented, showPopup, acceptCookies } = useCookieContent();

  return (
    <div>
      <div className="fixed top-0 left-0 w-full z-50">
        <TopHeader />
        <Navbar />
      </div>

      <div className={`${!hasConsented ? 'blur-sm pointer-events-none select-none' : ''} pt-[150px] md:pt-[120px]`}>
        <HeroSection isBlurred={!hasConsented} />
        <OurTeam />
        <Process />
        <Testimonials />
        <Footer />
        <EndFooter />
      </div>

      {showPopup && <CookieContent onAccept={acceptCookies} />}
    </div>
  );
};

export default Team;
