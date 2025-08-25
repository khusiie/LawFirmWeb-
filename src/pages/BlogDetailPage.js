// pages/BlogDetailPage.js
import React from 'react';
import TopHeader from '../components/topNavbar';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import EndFooter from '../components/EndFooter';
import BlogDetail from '../components/blog/BlogDetail';
import CookieContent from '../components/CookiesContent';
import { useCookieContent } from '../context/CookieContext';

const BlogDetailPage = () => {
  const { hasConsented, showPopup, acceptCookies } = useCookieContent();

  return (
    <div>
      <div className="fixed top-0 left-0 w-full z-50">
        <TopHeader />
        <Navbar />
      </div>

      <div className={`pt-[150px] md:pt-[120px] ${!hasConsented ? 'blur-sm pointer-events-none select-none' : ''}`}>
        <BlogDetail />
        <Footer />
        <EndFooter />
      </div>

      {showPopup && <CookieContent onAccept={acceptCookies} />}
    </div>
  );
};

export default BlogDetailPage;
