import { Link } from 'react-router-dom';
import { FaInstagram, FaTiktok } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-black text-white py-10 md:py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-8 md:gap-10 grid-cols-1 md:grid-cols-4">
          <div className="space-y-3 md:space-y-4 text-center md:text-left">
            <h3 className="text-xl md:text-2xl font-heading font-semibold">Dojahan</h3>
            <p className="text-xs md:text-sm leading-6 md:leading-7 text-gray-400">
              Luxury abayas and shawls designed for elegant modest style. Discover premium materials, refined silhouettes, and thoughtful details.
            </p>
          </div>
          <div className="space-y-4 text-center md:text-left">
            <p className="text-[10px] md:text-sm uppercase tracking-[0.4em] text-gray-500">Explore</p>
            <ul className="space-y-2 text-xs md:text-sm text-gray-400">
              <li><Link to="/" className="transition hover:text-white">Home</Link></li>
              <li><Link to="/shop" className="transition hover:text-white">Shop</Link></li>
              <li><Link to="/about" className="transition hover:text-white">About</Link></li>
              <li><Link to="/contact" className="transition hover:text-white">Contact</Link></li>
            </ul>
          </div>
          <div className="space-y-4 text-center md:text-left">
            <p className="text-[10px] md:text-sm uppercase tracking-[0.4em] text-gray-500">Customer Care</p>
            <ul className="space-y-2 text-xs md:text-sm text-gray-400">
              <li><Link to="/return-policy" className="transition hover:text-white">Return Policy</Link></li>
              <li><Link to="/privacy-policy" className="transition hover:text-white">Privacy Policy</Link></li>
              <li><Link to="/terms" className="transition hover:text-white">Terms & Conditions</Link></li>
              <li><Link to="/contact" className="transition hover:text-white">Contact Us</Link></li>
            </ul>
          </div>
          <div className="space-y-4 text-center md:text-left">
            <p className="text-[10px] md:text-sm uppercase tracking-[0.4em] text-gray-500">Contact</p>
            <p className="text-xs md:text-sm text-gray-400">dojahanjz@gmail.com</p>
            <p className="text-xs md:text-sm text-gray-400">+92 333 996 8278</p>
            <div className="flex items-center justify-center md:justify-start gap-5 pt-3 text-gray-400">
              <a href="https://www.instagram.com/dojahan.official/" target="_blank" rel="noopener noreferrer" className="transition hover:text-white" aria-label="Instagram">
                <FaInstagram size={20} />
              </a>
              <a href="https://www.tiktok.com/@dojahan.official_?_r=1&_t=ZS-95lexuDJtXs" target="_blank" rel="noopener noreferrer" className="transition hover:text-white" aria-label="TikTok">
                <FaTiktok size={18} />
              </a>
            </div>
          </div>
        </div>
        <div className="mt-10 border-t border-white/10 pt-8 text-center text-sm text-gray-400">
          <p>© {new Date().getFullYear()} Dojahan. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
