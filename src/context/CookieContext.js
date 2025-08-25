import { createContext, useEffect, useState, useContext } from 'react';
import { useLocation } from 'react-router-dom';

const CookieContext = createContext();

export const CookieProvider = ({ children }) => {
  const [hasConsented, setHasConsented] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const isDisclaimerPage = location.pathname.startsWith('/disclaimer');
    const content = localStorage.getItem('cookieContent');

    if (content === 'true') {
      setHasConsented(true);
      setShowPopup(false);
      document.body.style.overflow = 'auto';
    } else {
      setHasConsented(false);
      setShowPopup(true);

      // Prevent scroll on non-disclaimer pages
      if (!isDisclaimerPage) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = 'auto';
      }
    }

    // Cleanup: re-enable scroll on unmount
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [location]); // rerun every time route changes

  const acceptCookies = () => {
    localStorage.setItem('cookieContent', 'true');
    setHasConsented(true);
    setShowPopup(false);
    document.body.style.overflow = 'auto';
  };

  return (
    <CookieContext.Provider value={{ hasConsented, showPopup, acceptCookies }}>
      {children}
    </CookieContext.Provider>
  );
};

export const useCookieContent = () => useContext(CookieContext);
