import { Link } from 'react-router-dom';
import { Instagram, MapPin, ExternalLink, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer style={{ background: '#F0EBE0' }}>
      {/* Top accent border */}
      <div className="h-1 bg-gradient-to-r from-blue-primary via-[#25D366] to-terracotta" />

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-10" style={{ borderBottom: '1px solid rgba(46,127,217,0.15)' }}>

          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <img
                src="/IMG_3603_JPG.jpeg"
                alt="The Blue Door Logo"
                className="h-14 w-14 rounded-full object-cover ring-2 ring-blue-primary/30 shadow-md"
              />
              <div>
                <h3 className="font-playfair font-bold text-xl text-blue-deep leading-tight">
                  The Blue Door
                </h3>
                <p className="font-lato text-blue-primary text-xs font-medium uppercase tracking-widest">
                  Farm by Divine
                </p>
              </div>
            </div>
            <p className="font-lato text-blue-deep/60 text-sm leading-relaxed">
              Behind The Blue Door - Heaven Awaits. A luxury farmhouse escape in Jaipur, Rajasthan.
            </p>
            <p className="font-lato text-blue-deep/30 text-xs mt-4">
              Est. 2026
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-playfair font-bold text-base mb-5 text-blue-deep">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { label: 'Home', path: '/' },
                { label: 'About Us', path: '/about' },
                { label: 'Amenities', path: '/amenities' },
                { label: 'Gallery', path: '/gallery' },
                { label: 'Contact', path: '/contact' },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="font-lato text-sm text-blue-deep/60 hover:text-blue-primary transition-all duration-300 flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-blue-primary/40 group-hover:w-3 group-hover:bg-blue-primary transition-all duration-300" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-playfair font-bold text-base mb-5 text-blue-deep">
              Contact
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="https://wa.me/918696000097"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 group"
                >
                  <svg
                    className="w-4 h-4 mt-0.5 text-blue-deep/40 group-hover:text-[#25D366] transition-colors flex-shrink-0"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  <div>
                    <p className="font-lato text-xs text-blue-deep/40 mb-0.5">WhatsApp</p>
                    <p className="font-lato text-sm text-blue-deep/70 group-hover:text-blue-primary transition-colors font-medium">
                      +91 86960 00097
                    </p>
                  </div>
                </a>
              </li>
              <li>
                <a
                  href="https://maps.google.com/?q=26.807812,75.715012"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 group"
                >
                  <MapPin className="w-4 h-4 mt-0.5 text-blue-deep/40 group-hover:text-blue-primary transition-colors flex-shrink-0" />
                  <div>
                    <p className="font-lato text-xs text-blue-deep/40 mb-0.5">Location</p>
                    <p className="font-lato text-sm text-blue-deep/70 group-hover:text-blue-primary transition-colors">
                      Jaipur, Rajasthan, India
                    </p>
                  </div>
                </a>
              </li>
              <li>
                <a
                  href="https://www.airbnb.co.uk/rooms/1659062092681235188"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 group"
                >
                  <ExternalLink className="w-4 h-4 mt-0.5 text-blue-deep/40 group-hover:text-blue-primary transition-colors flex-shrink-0" />
                  <div>
                    <p className="font-lato text-xs text-blue-deep/40 mb-0.5">Airbnb</p>
                    <p className="font-lato text-sm text-blue-deep/70 group-hover:text-blue-primary transition-colors">
                      Book on Airbnb
                    </p>
                  </div>
                </a>
              </li>
            </ul>
          </div>

          {/* Follow Us */}
          <div>
            <h4 className="font-playfair font-bold text-base mb-5 text-blue-deep">
              Follow Us
            </h4>
            <a
              href="https://www.instagram.com/thebluedoor_farmbydivine/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-3 rounded-xl border border-blue-primary/20 hover:border-blue-primary hover:bg-blue-primary/8 transition-all group mb-5 bg-white/60"
            >
              <Instagram className="text-blue-deep/40 group-hover:text-pink-500 transition-colors" size={18} />
              <div>
                <p className="font-lato text-xs text-blue-deep/40">Instagram</p>
                <p className="font-lato text-sm text-blue-deep/70 group-hover:text-blue-primary transition-colors">
                  @thebluedoor_farmbydivine
                </p>
              </div>
            </a>

            <div className="p-3 rounded-xl mb-4" style={{ background: 'rgba(46,127,217,0.08)', border: '1px solid rgba(46,127,217,0.2)' }}>
              <p className="font-lato text-xs text-blue-deep/60 leading-relaxed">
                DM <span className="text-blue-primary font-bold">"BLUE"</span> on Instagram to get booking details
              </p>
            </div>

            {/* Mini photo strip */}
            <div className="flex gap-2">
              {['/IMG_3601_JPG.jpeg', '/IMG_3606_JPG.jpeg', '/IMG_3602_JPG.jpeg'].map((src, i) => (
                <a
                  key={i}
                  href="https://www.instagram.com/thebluedoor_farmbydivine/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 aspect-square rounded-lg overflow-hidden opacity-75 hover:opacity-100 transition-all hover:scale-105 ring-1 ring-blue-primary/20 hover:ring-blue-primary/50"
                >
                  <img
                    src={src}
                    alt="Farm photo"
                    className="w-full h-full object-cover"
                    onError={(e) => { (e.target as HTMLImageElement).src = '/image.png'; }}
                  />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-lato text-xs text-blue-deep/40 text-center sm:text-left flex items-center gap-1.5">
            © 2026 The Blue Door Farm by Divine. Made with
            <Heart size={10} className="text-red-400 fill-red-400 inline" />
            in Jaipur.
          </p>
          <p className="font-lato text-xs text-blue-deep/30">
            Established 2026 · Jaipur, Rajasthan
          </p>
        </div>
      </div>
    </footer>
  );
}
