import { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ExternalLink, Waves, TreePine, Home as HomeIcon, Sunset, Leaf, ChevronDown, Star, Quote } from 'lucide-react';

const galleryTeaserPhotos = [
  { src: '/IMG_3601_JPG.jpeg', alt: 'Blue doors and garden pathway' },
  { src: '/IMG_3602_JPG.jpeg', alt: 'Aerial view of farmhouse' },
  { src: '/IMG_3606_JPG.jpeg', alt: 'Garden and pool' },
  { src: '/IMG_3604_JPG.jpeg', alt: 'Blue bicycle wall mural' },
  { src: '/IMG_3605_JPG.jpeg', alt: 'Red blossom tree mural' },
  { src: '/image.png',         alt: 'Full farmhouse view' },
];

const testimonials = [
  {
    name: 'Priya & Arjun',
    location: 'Delhi',
    stars: 5,
    text: 'Absolutely magical! The blue doors are even more stunning in person. We spent two nights and never wanted to leave. The pool, the garden, the machaan at night - pure bliss.',
    photo: '/IMG_3601_JPG.jpeg',
  },
  {
    name: 'Ritu Sharma',
    location: 'Mumbai',
    stars: 5,
    text: 'A hidden gem just outside Jaipur. The hosts were incredibly warm, every corner is Instagram-perfect, and the peace and quiet was exactly what we needed. Will be back!',
    photo: '/IMG_3606_JPG.jpeg',
  },
  {
    name: 'The Kapoor Family',
    location: 'Jaipur',
    stars: 5,
    text: 'We celebrated our anniversary here and it was beyond our expectations. The attention to detail in every room and garden corner is remarkable. Highly recommend.',
    photo: '/IMG_3602_JPG.jpeg',
  },
];

function StatCard({ icon, number, label }: { icon: React.ReactNode; number: string; label: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView || !number.match(/^\d+/)) return;
    const target = parseInt(number);
    let current = 0;
    const increment = Math.ceil(target / 40);
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) { setCount(target); clearInterval(timer); }
      else setCount(current);
    }, 40);
    return () => clearInterval(timer);
  }, [inView, number]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="text-center py-6"
    >
      <div className="flex justify-center mb-3 text-blue-primary">{icon}</div>
      <h3 className="font-playfair text-3xl font-bold text-blue-deep mb-1">
        {number.match(/^\d+/) ? count : number}
      </h3>
      <p className="font-lato text-sm text-blue-deep/60 uppercase tracking-wider">{label}</p>
    </motion.div>
  );
}

function AmenityCard({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <motion.div
      whileHover={{ y: -6, boxShadow: '0 16px 40px rgba(46,127,217,0.15)' }}
      className="bg-white rounded-xl p-6 shadow-md transition-all duration-300 border border-blue-primary/5"
    >
      <div className="w-12 h-12 rounded-lg bg-blue-primary/10 flex items-center justify-center mb-4 text-blue-primary">
        {icon}
      </div>
      <h3 className="font-playfair font-bold text-lg text-blue-deep mb-2">{title}</h3>
      <p className="font-lato text-sm text-blue-deep/60 leading-relaxed">{desc}</p>
    </motion.div>
  );
}

function TestimonialCard({ testimonial, index }: { testimonial: typeof testimonials[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.12, duration: 0.6 }}
      className="bg-white rounded-2xl p-7 shadow-md border border-blue-primary/5 relative flex flex-col"
    >
      <Quote size={32} className="text-blue-primary/20 absolute top-6 right-6" />
      <div className="flex gap-1 mb-4">
        {Array.from({ length: testimonial.stars }).map((_, i) => (
          <Star key={i} size={16} className="fill-amber-400 text-amber-400" />
        ))}
      </div>
      <p className="font-lato text-blue-deep/70 text-sm leading-relaxed mb-6 flex-1 italic">
        "{testimonial.text}"
      </p>
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full overflow-hidden ring-2 ring-blue-primary/20 flex-shrink-0">
          <img
            src={testimonial.photo}
            alt={testimonial.name}
            className="w-full h-full object-cover"
            onError={(e) => { (e.target as HTMLImageElement).src = '/image.png'; }}
          />
        </div>
        <div>
          <p className="font-playfair font-bold text-sm text-blue-deep">{testimonial.name}</p>
          <p className="font-lato text-xs text-blue-deep/50">{testimonial.location}</p>
        </div>
      </div>
    </motion.div>
  );
}

export default function Home() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonial((i) => (i + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const scrollToContent = () => {
    const el = document.getElementById('stats-strip');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main className="min-h-screen bg-cream">

      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="relative h-[calc(100vh-72px)] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center scale-105"
          style={{ backgroundImage: 'url(/IMG_3601_JPG.jpeg)' }}
        />
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(/image.png)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/60" />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="relative z-10 text-center px-6 max-w-3xl mx-auto"
        >
          <motion.img
            src="/IMG_3603_JPG.jpeg"
            alt="The Blue Door Logo"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="h-24 w-24 mx-auto mb-6 drop-shadow-lg rounded-full object-cover ring-4 ring-white/20"
            onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="font-lato text-white/80 text-sm uppercase tracking-[0.3em] mb-3"
          >
            Farm by Divine · Jaipur
          </motion.p>
          <h1 className="font-playfair font-bold text-5xl sm:text-6xl lg:text-7xl text-white mb-4 leading-tight drop-shadow-md">
            Behind The<br />
            <span className="italic text-blue-200">Blue Door</span>
          </h1>
          <p className="font-lato text-xl text-white/90 mb-10 drop-shadow">
            Heaven Awaits - A private farmhouse escape in Jaipur
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://www.airbnb.co.uk/rooms/1659062092681235188"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-primary hover:bg-blue-deep text-white font-lato font-bold px-8 py-3.5 rounded-xl transition-all duration-300 inline-flex items-center justify-center gap-2 shadow-lg hover:-translate-y-0.5"
            >
              <ExternalLink size={18} />
              Book on Airbnb
            </a>
            <a
              href="https://wa.me/918696000097"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/20 backdrop-blur-sm hover:bg-white hover:text-blue-deep text-white font-lato font-bold px-8 py-3.5 rounded-xl transition-all duration-300 inline-flex items-center justify-center gap-2 border border-white/40 hover:-translate-y-0.5"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              WhatsApp Us
            </a>
          </div>
        </motion.div>

        <motion.button
          onClick={scrollToContent}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 8, 0] }}
          transition={{ delay: 1.5, duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/70 hover:text-white transition-colors"
          aria-label="Scroll down"
        >
          <ChevronDown size={32} />
        </motion.button>
      </section>

      {/* ── STATS STRIP ──────────────────────────────────────── */}
      <section id="stats-strip" className="bg-white border-b border-blue-primary/10">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-blue-primary/10">
            <StatCard icon={<Waves size={24} />} number="1" label="Private Pool" />
            <StatCard icon={<Leaf size={24} />} number="1" label="Acre Garden" />
            <StatCard icon={<HomeIcon size={24} />} number="1" label="Open Machaan" />
            <StatCard icon={<Sunset size={24} />} number="2026" label="Est. Year" />
          </div>
        </div>
      </section>

      {/* ── WELCOME SECTION ───────────────────────────────────── */}
      <section className="py-24 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <img
                src="/IMG_3602_JPG.jpeg"
                alt="Aerial view of The Blue Door farmhouse"
                loading="lazy"
                className="rounded-2xl shadow-2xl w-full h-auto"
                onError={(e) => { (e.target as HTMLImageElement).src = '/image.png'; }}
              />
              <div className="absolute -bottom-5 -right-5 bg-blue-primary text-white font-playfair font-bold text-sm px-5 py-3 rounded-xl shadow-lg">
                Est. 2026
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <p className="font-lato text-blue-primary text-sm uppercase tracking-widest mb-3 font-medium">
                Welcome
              </p>
              <h2 className="font-playfair font-bold text-4xl text-blue-deep mb-6 leading-snug">
                Your Private Paradise in Jaipur
              </h2>
              <p className="font-lato text-blue-deep/70 text-lg mb-5 leading-relaxed">
                Step through our iconic blue door and enter a world apart. White-washed walls, bright blue arched windows, lush tropical gardens, and a private pool - all just outside Jaipur city.
              </p>
              <p className="font-lato text-blue-deep/60 mb-8">
                Whether you seek a romantic escape, a family retreat, or just peace and quiet - The Blue Door is your sanctuary.
              </p>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 bg-blue-primary hover:bg-blue-deep text-white font-lato font-bold px-8 py-3.5 rounded-xl transition-all duration-300 hover:-translate-y-0.5 shadow-md"
              >
                Our Story
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      <div className="bg-cream py-2 text-center text-2xl opacity-30 select-none">❧ ✦ ❧</div>

      {/* ── AMENITIES TEASER ─────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-14"
          >
            <p className="font-lato text-blue-primary text-sm uppercase tracking-widest mb-3 font-medium">Amenities</p>
            <h2 className="font-playfair font-bold text-4xl text-blue-deep">Everything You Need</h2>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6 mb-10">
            <AmenityCard
              icon={<Waves size={22} />}
              title="Private Pool"
              desc="Cool off in your own secluded pool surrounded by tropical greenery"
            />
            <AmenityCard
              icon={<TreePine size={22} />}
              title="Lush Garden"
              desc="Stroll through a 1-acre tropical garden with winding stone pathways"
            />
            <AmenityCard
              icon={<HomeIcon size={22} />}
              title="Open Machaan"
              desc="An elevated bamboo platform perfect for stargazing and relaxing evenings"
            />
          </div>
          <div className="text-center">
            <Link
              to="/amenities"
              className="inline-block border-2 border-blue-primary text-blue-primary hover:bg-blue-primary hover:text-white font-lato font-bold px-8 py-3 rounded-xl transition-all duration-300"
            >
              See All Amenities
            </Link>
          </div>
        </div>
      </section>

      <div className="bg-white py-2 text-center text-2xl opacity-30 select-none">❧ ✦ ❧</div>

      {/* ── GALLERY TEASER ───────────────────────────────────── */}
      <section className="py-24 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-14"
          >
            <p className="font-lato text-blue-primary text-sm uppercase tracking-widest mb-3 font-medium">Gallery</p>
            <h2 className="font-playfair font-bold text-4xl text-blue-deep">Glimpses of Paradise</h2>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-10">
            {galleryTeaserPhotos.map((photo, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.08 }}
                className="rounded-xl overflow-hidden aspect-square bg-gray-200 group cursor-pointer shadow-md hover:shadow-xl transition-shadow"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  onError={(e) => { (e.target as HTMLImageElement).src = '/image.png'; }}
                />
              </motion.div>
            ))}
          </div>
          <div className="text-center">
            <Link
              to="/gallery"
              className="inline-block bg-blue-primary hover:bg-blue-deep text-white font-lato font-bold px-8 py-3.5 rounded-xl transition-all duration-300 hover:-translate-y-0.5 shadow-md"
            >
              View Full Gallery
            </Link>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-14"
          >
            <p className="font-lato text-blue-primary text-sm uppercase tracking-widest mb-3 font-medium">Guest Reviews</p>
            <h2 className="font-playfair font-bold text-4xl text-blue-deep">What Our Guests Say</h2>
            <div className="flex items-center justify-center gap-1 mt-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={20} className="fill-amber-400 text-amber-400" />
              ))}
              <span className="font-lato text-sm text-blue-deep/60 ml-2">5.0 on Airbnb</span>
            </div>
          </motion.div>

          {/* Desktop: 3 cards */}
          <div className="hidden md:grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <TestimonialCard key={i} testimonial={t} index={i} />
            ))}
          </div>

          {/* Mobile: auto-rotating single card */}
          <div className="md:hidden relative min-h-[280px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.4 }}
              >
                <TestimonialCard testimonial={testimonials[activeTestimonial]} index={0} />
              </motion.div>
            </AnimatePresence>
            <div className="flex justify-center gap-2 mt-6">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveTestimonial(i)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    i === activeTestimonial ? 'bg-blue-primary w-6' : 'bg-blue-primary/30'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── BOOKING CTA ───────────────────────────────────────── */}
      <section className="relative py-28 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(/IMG_3606_JPG.jpeg)' }}
        />
        <div className="absolute inset-0 bg-blue-deep/75" />
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="font-playfair font-bold text-4xl text-white mb-4">
              Ready to Step Through The Blue Door?
            </h2>
            <p className="font-lato text-white/80 text-lg mb-10">
              Book your stay or chat with us directly on WhatsApp
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://www.airbnb.co.uk/rooms/1659062092681235188"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white hover:bg-cream text-blue-deep font-lato font-bold px-8 py-4 rounded-xl transition-all inline-flex items-center justify-center gap-2 hover:-translate-y-0.5 shadow-lg"
              >
                <ExternalLink size={18} />
                Book on Airbnb
              </a>
              <a
                href="https://wa.me/918696000097"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366] hover:bg-[#1fba59] text-white font-lato font-bold px-8 py-4 rounded-xl transition-all inline-flex items-center justify-center gap-2 hover:-translate-y-0.5 shadow-lg"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Chat on WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </section>

    </main>
  );
}
