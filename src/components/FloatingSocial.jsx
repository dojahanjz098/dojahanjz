import { useState, useEffect } from 'react';
import { 
  FaWhatsapp, 
  FaFacebookF, 
  FaInstagram, 
  FaTiktok, 
  FaEnvelope, 
  FaShareAlt,
  FaTimes 
} from 'react-icons/fa';

const FloatingSocial = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  // Handle visibility on scroll: Hide on scroll down, show on scroll up
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        // Scrolling down
        setIsVisible(false);
        setIsOpen(false); // Close menu if it was open
      } else {
        // Scrolling up
        setIsVisible(true);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const socialLinks = [
    { icon: <FaWhatsapp />, link: 'https://wa.me/923339968278', label: 'WhatsApp' },
    { icon: <FaInstagram />, link: 'https://www.instagram.com/dojahan.official/', label: 'Instagram' },
    { icon: <FaTiktok />, link: 'https://www.tiktok.com/@dojahan.official_?_r=1&_t=ZS-95lexuDJtXs', label: 'TikTok' },
    { icon: <FaEnvelope />, link: 'mailto:dojahanjz@gmail.com', label: 'Email' },
    { icon: <FaEnvelope />, link: 'mailto:hello@dojahan.com', label: 'Email' },
  ];

  return (
    <>
      {/* Left Side: Social Menu */}
      <div
        className={`fixed bottom-4 left-4 z-[9999] flex flex-col items-start transition-all duration-500 ease-in-out md:bottom-5 md:left-5 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-24 opacity-0 pointer-events-none'
        }`}
      >
        {/* Expandable Menu Items */}
        <div
          className={`flex flex-col gap-3 mb-4 transition-all duration-300 ease-out origin-bottom ${
            isOpen ? 'scale-100 opacity-100 translate-y-0' : 'scale-0 opacity-0 pointer-events-none translate-y-10'
          }`}
        >
          {socialLinks.map((item, index) => (
            <a
              key={item.label}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-12 h-12 md:w-14 md:h-14 items-center justify-center rounded-full shadow-xl bg-white border border-gray-200 text-black transition-all hover:scale-110 active:scale-95 hover:bg-black hover:text-white"
              style={{ transitionDelay: `${isOpen ? index * 50 : 0}ms` }}
              aria-label={item.label}
            >
              <span className="text-lg md:text-xl">{item.icon}</span>
            </a>
          ))}
        </div>

        {/* Toggle Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`flex w-12 h-12 md:w-14 md:h-14 items-center justify-center rounded-full shadow-xl bg-white border border-gray-200 transition-all duration-500 hover:scale-105 active:scale-95 ${
            isOpen ? 'bg-black text-white rotate-90' : 'bg-white text-black rotate-0'
          }`}
          aria-label="Toggle Social Menu"
        >
          {isOpen ? <FaTimes size={20} /> : <FaShareAlt size={20} />}
        </button>
      </div>

      {/* Right Side: Primary WhatsApp Button */}
      <div
        className={`fixed bottom-4 right-4 z-[9999] flex transition-all duration-500 ease-in-out md:bottom-5 md:right-5 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-24 opacity-0 pointer-events-none'
        }`}
      >
        <a
          href="https://wa.me/923339968278"
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-12 h-12 md:w-14 md:h-14 items-center justify-center rounded-full shadow-xl bg-white border border-gray-200 text-black transition-all hover:scale-110 active:scale-95 group"
          aria-label="Contact on WhatsApp"
        >
          <FaWhatsapp className="w-6 h-6 md:w-7 md:h-7 transition-colors group-hover:text-[#25D366]" />
        </a>
      </div>
    </>
  );
};

export default FloatingSocial;