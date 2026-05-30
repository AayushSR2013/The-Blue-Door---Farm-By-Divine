import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Amenities', path: '/amenities' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Contact', path: '/contact' },
];

const HERO_PHOTO_PAGES = ['/', '/about', '/amenities'];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const hasPhotoBg = HERO_PHOTO_PAGES.includes(location.pathname);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setScrolled(window.scrollY > 60);
  }, [location]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const isTransparent = hasPhotoBg && !scrolled;

  return (
    <>
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 z-50 w-full transition-all duration-400 ${
          isTransparent
            ? 'bg-black/20 backdrop-blur-sm border-b border-white/10'
            : 'bg-white shadow-md border-b border-blue-primary/10'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          <Link to="/" className="flex items-center gap-3 group">
            <motion.img
              src="/IMG_3603_JPG.jpeg"
              alt="The Blue Door Logo"
              className={`h-10 w-10 rounded-full object-cover shadow-md transition-transform duration-300 group-hover:scale-105 ${
                isTransparent ? 'ring-2 ring-white/30' : 'ring-2 ring-blue-primary/20'
              }`}
              whileHover={{ rotate: [0, -3, 3, 0] }}
              transition={{ duration: 0.4 }}
            />
            <div className="flex flex-col leading-tight">
              <span className={`font-playfair font-bold text-base transition-colors ${
                isTransparent ? 'text-white' : 'text-blue-deep'
              }`}>
                The Blue Door
              </span>
              <span className={`font-lato text-[10px] uppercase tracking-widest transition-colors ${
                isTransparent ? 'text-white/70' : 'text-blue-primary'
              }`}>
                Farm by Divine
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`font-lato font-medium text-sm tracking-wide transition-all duration-300 relative
                  after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-blue-primary after:transition-all after:duration-300
                  ${location.pathname === link.path
                    ? 'after:w-full text-blue-primary'
                    : 'after:w-0 hover:after:w-full ' + (isTransparent
                      ? 'text-white hover:text-blue-200'
                      : 'text-blue-deep hover:text-blue-primary')
                  }`}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="https://www.airbnb.co.uk/rooms/1659062092681235188"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-primary hover:bg-blue-deep text-white font-lato font-bold text-sm px-6 py-2.5 rounded-lg transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
            >
              Book Now
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`md:hidden p-2 rounded-lg transition-colors ${
              isTransparent
                ? 'text-white hover:bg-white/10'
                : 'text-blue-deep hover:bg-blue-primary/10'
            }`}
            aria-label="Toggle menu"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={mobileOpen ? 'close' : 'open'}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                {mobileOpen ? <X size={24} /> : <Menu size={24} />}
              </motion.div>
            </AnimatePresence>
          </button>
        </div>
      </motion.nav>

      {/* Spacer */}
      <div className="h-[72px]" />

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="md:hidden fixed inset-0 bg-black/40 z-30 top-[72px]"
            />
            <motion.div
              initial={{ opacity: 0, x: '100%' }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="md:hidden fixed top-[72px] right-0 bottom-0 w-72 bg-white z-40 shadow-2xl"
            >
              <div className="px-6 py-8 flex flex-col h-full">
                <div className="flex items-center gap-3 mb-8 pb-6 border-b border-blue-primary/10">
                  <img
                    src="/IMG_3603_JPG.jpeg"
                    alt="The Blue Door Logo"
                    className="h-12 w-12 rounded-full object-cover ring-2 ring-blue-primary/20"
                  />
                  <div>
                    <p className="font-playfair font-bold text-blue-deep">The Blue Door</p>
                    <p className="font-lato text-[10px] uppercase tracking-widest text-blue-primary">Farm by Divine</p>
                  </div>
                </div>

                <nav className="space-y-1 flex-1">
                  {navLinks.map((link, i) => (
                    <motion.div
                      key={link.path}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      <Link
                        to={link.path}
                        className={`flex items-center gap-3 py-3 px-4 font-lato font-medium rounded-xl transition-colors ${
                          location.pathname === link.path
                            ? 'bg-blue-primary/10 text-blue-primary'
                            : 'text-blue-deep hover:bg-cream hover:text-blue-primary'
                        }`}
                      >
                        {location.pathname === link.path && (
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-primary" />
                        )}
                        {link.label}
                      </Link>
                    </motion.div>
                  ))}
                </nav>

                <div className="pt-6 border-t border-blue-primary/10 space-y-3">
                  <a
                    href="https://www.airbnb.co.uk/rooms/1659062092681235188"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block bg-blue-primary hover:bg-blue-deep text-white font-lato font-bold px-6 py-3 rounded-xl transition-all text-center"
                  >
                    Book on Airbnb
                  </a>
                  <a
                    href="https://wa.me/918696000097"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block bg-[#25D366] hover:bg-[#1fba59] text-white font-lato font-bold px-6 py-3 rounded-xl transition-all text-center"
                  >
                    WhatsApp Us
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
