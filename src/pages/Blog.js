import React from 'react';
import TopHeader from '../components/topNavbar';
import Navbar from '../components/Navbar';
import HeroSection from '../components/blog/HeroSection';
import EndFooter from '../components/EndFooter';
import Footer from '../components/Footer';
import BlogPage from '../components/blog/blogPages';
import CookieContent from '../components/CookiesContent';
import { useCookieContent } from '../context/CookieContext';

const Blog = () => {
  const { hasConsented, showPopup, acceptCookies } = useCookieContent();

  return (
    <div>
      {/* Header */}
      <div className="fixed top-0 left-0 w-full z-50">
        <TopHeader />
        <Navbar />
      </div>

      {/* Page content */}
      <div className={`pt-[150px] md:pt-[120px] ${!hasConsented ? 'blur-sm pointer-events-none select-none' : ''}`}>
        {/* Only HeroSection blurred */}
        <HeroSection isBlurred={!hasConsented} />
        <BlogPage />
        <Footer />
        <EndFooter />
      </div>

      {/* Cookie Popup */}
      {showPopup && <CookieContent onAccept={acceptCookies} />}
    </div>
  );
};

export default Blog;
