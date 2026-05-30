import { motion } from 'framer-motion';
import { MapPin, MessageCircle, Instagram, ExternalLink } from 'lucide-react';

export default function Contact() {
  return (
    <main className="min-h-screen bg-cream">
      {/* Hero Banner */}
      <section className="relative h-80 flex items-center justify-center overflow-hidden">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 font-playfair font-bold text-5xl text-blue-deep text-center"
        >
          Get In Touch
        </motion.h1>
      </section>

      {/* Contact Info & Map */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <h2 className="font-playfair font-bold text-3xl text-blue-deep mb-8">
                Contact Information
              </h2>

              {/* Location */}
              <a
                href="https://maps.google.com/?q=26.807812,75.715012"
                target="_blank"
                rel="noopener noreferrer"
                className="flex gap-4 p-6 rounded-lg bg-cream hover:bg-blue-primary/10 transition-colors group"
              >
                <MapPin className="text-blue-primary group-hover:scale-110 transition-transform" size={24} />
                <div>
                  <h3 className="font-playfair font-bold text-lg text-blue-deep mb-1">
                    Location
                  </h3>
                  <p className="font-lato text-blue-deep/70">
                    Jaipur, Rajasthan, India<br />
                    Coordinates: 26.807812, 75.715012
                  </p>
                </div>
              </a>

              {/* WhatsApp */}
              <a
                href="https://wa.me/918696000097"
                target="_blank"
                rel="noopener noreferrer"
                className="flex gap-4 p-6 rounded-lg bg-cream hover:bg-green-garden/10 transition-colors group"
              >
                <MessageCircle className="text-green-garden group-hover:scale-110 transition-transform" size={24} />
                <div>
                  <h3 className="font-playfair font-bold text-lg text-blue-deep mb-1">
                    WhatsApp
                  </h3>
                  <p className="font-lato text-blue-deep/70">+91 86960 00097</p>
                </div>
              </a>

              {/* Instagram */}
              <a
                href="https://www.instagram.com/thebluedoor_farmbydivine/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex gap-4 p-6 rounded-lg bg-cream hover:bg-blue-primary/10 transition-colors group"
              >
                <Instagram className="text-blue-primary group-hover:scale-110 transition-transform" size={24} />
                <div>
                  <h3 className="font-playfair font-bold text-lg text-blue-deep mb-1">
                    Instagram
                  </h3>
                  <p className="font-lato text-blue-deep/70">
                    @thebluedoor_farmbydivine
                  </p>
                </div>
              </a>

              {/* Airbnb */}
              <a
                href="https://www.airbnb.co.uk/rooms/1659062092681235188"
                target="_blank"
                rel="noopener noreferrer"
                className="flex gap-4 p-6 rounded-lg bg-cream hover:bg-blue-primary/10 transition-colors group"
              >
                <ExternalLink className="text-blue-primary group-hover:scale-110 transition-transform" size={24} />
                <div>
                  <h3 className="font-playfair font-bold text-lg text-blue-deep mb-1">
                    Airbnb
                  </h3>
                  <p className="font-lato text-blue-deep/70">Book on Airbnb</p>
                </div>
              </a>
            </motion.div>

            {/* Map */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="rounded-lg overflow-hidden shadow-lg"
              style={{ height: '450px' }}
            >
              <iframe
                title="The Blue Door Location"
                src="https://maps.google.com/maps?q=26.807812,75.715012&z=15&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Booking CTA Section */}
      <section className="py-20 bg-blue-primary">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="font-playfair font-bold text-4xl text-white mb-8"
          >
            Book Your Stay
          </motion.h2>
          <div className="flex flex-col sm:flex-row gap-6 justify-center max-w-2xl mx-auto">
            <a
              href="https://www.airbnb.co.uk/rooms/1659062092681235188"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white hover:bg-cream text-blue-primary font-lato font-bold px-8 py-4 rounded-lg transition-all inline-flex items-center justify-center gap-2 flex-1"
            >
              <ExternalLink size={20} />
              Book on Airbnb
            </a>
            <a
              href="https://wa.me/918696000097"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white hover:bg-cream text-green-garden font-lato font-bold px-8 py-4 rounded-lg transition-all inline-flex items-center justify-center gap-2 flex-1"
            >
              <MessageCircle size={20} />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Instagram DM CTA */}
      <section className="py-16 bg-cream text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          <p className="font-lato text-blue-deep/70 text-lg mb-4">
            Or DM us on Instagram for booking details
          </p>
          <a
            href="https://www.instagram.com/thebluedoor_farmbydivine/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-blue-primary font-lato font-bold hover:text-blue-deep transition-colors"
          >
            <Instagram size={20} />
            @thebluedoor_farmbydivine
          </a>
        </motion.div>
      </section>
    </main>
  );
}
