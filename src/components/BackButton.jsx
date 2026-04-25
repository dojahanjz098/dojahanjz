import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const BackButton = ({ title }) => {
  const navigate = useNavigate();
  const [isMounted, setIsMounted] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    // Trigger entry animation
    setIsMounted(true);

    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleBack = () => {
    // If history length is 2 or less, it usually means we're at the start of the session
    if (window.history.length > 2) {
      navigate(-1);
    } else {
      navigate('/');
    }
  };

  return (
    <div 
      className={`sticky top-[64px] md:static z-30 mb-6 -mx-1 flex items-center gap-3 py-2 px-1 transition-all duration-700 ease-out md:mb-8 md:bg-transparent md:py-0 md:backdrop-none
        ${isMounted ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}
        ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100' : 'bg-transparent backdrop-blur-none border-transparent'}
      `}
    >
      <button
        onClick={handleBack}
        className="flex h-9 w-9 md:h-10 md:w-10 items-center justify-center rounded-full border border-gray-200 bg-white shadow-sm transition-all hover:border-black hover:shadow-md active:scale-95"
        aria-label="Go back"
      >
        <svg className="h-5 w-5 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      {title && (
        <h1 className="text-xl md:text-3xl font-heading font-semibold text-black">
          {title}
        </h1>
      )}
    </div>
  );
};

export default BackButton;