import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import TopHeader from "../components/topNavbar";
import EndFooter from "../components/EndFooter";
import Abouttestimonial from "../components/Abouttestimonial";
import AboutHeroSec from "../components/AboutHeroSec";
import Aboutaboutus from "../components/Aboutaboutus";
import Aboutprogress from "../components/Aboutprogress";
import { useCookieContent } from "../context/CookieContext";
import CookieContent from "../components/CookiesContent";
const Aboutus = () => {
  const { hasConsented, showPopup, acceptCookies } = useCookieContent();
  return (
    <div>
      {/* Header */}
      <div className="fixed top-0 left-0 w-full z-50">
        <TopHeader />
        <Navbar />
      </div>

      <div className={`pt-[150px] md:pt-[120px] ${!hasConsented ? 'blur-sm pointer-events-none select-none' : ''}`} >
        <AboutHeroSec isBlurred={!hasConsented} />
        <Aboutaboutus />
   
        <Aboutprogress />
        <Abouttestimonial />
        <Footer />
        <EndFooter />
      </div>
      {showPopup && <CookieContent onAccept={acceptCookies} />}
    </div>
  );
};

export default Aboutus;
