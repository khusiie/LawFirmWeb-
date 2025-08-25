import React from 'react';
import './App.css';
import { Routes, Route, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import AboutUs from './pages/About';
import Contact from './pages/Contact';
import Service from './pages/services';
import Team from './pages/Team';
import Blog from './pages/Blog';
import Disclaimer from './pages/DisclaimerPage';
import CookieContent from './components/CookiesContent';
import ScrollToTop from './components/ScrollToTop';
import TeamMemberProfile from "./components/team/TeamMemberProfile";
import { useCookieContent } from './context/CookieContext';
import BlogDetailPage from './pages/BlogDetailPage';
function App() {
  const location = useLocation();
  const {  showPopup, acceptCookies } = useCookieContent();

  const isDisclaimerPage = location.pathname.startsWith("/disclaimer");

  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/services" element={<Service />} />
        <Route path="/team" element={<Team />} />
        <Route path="/team/:slug" element={<TeamMemberProfile />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/disclaimer" element={<Disclaimer />} />
        <Route path="/blog/:slug" element={<BlogDetailPage />} />

      </Routes>

      <ScrollToTop />

      {/* Only show cookie popup on non-disclaimer pages */}
      {!isDisclaimerPage && showPopup && (
        <CookieContent onAccept={acceptCookies} />
      )}
    </>
  );
}

export default App;
