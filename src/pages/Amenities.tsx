import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Waves, TreePine, Home, Camera, MapPin, Sunset } from 'lucide-react';

const amenities = [
  {
    icon: <Waves size={28} />,
    title: 'Private Pool',
    description: 'Cool off in your own secluded pool surrounded by tropical greenery - exclusively yours during your stay.',
  },
  {
    icon: <TreePine size={28} />,
    title: 'Lush Garden',
    description: 'Stroll through a sprawling 1-acre tropical garden with winding stone pathways, hibiscus, palms, and banana trees.',
  },
  {
    icon: <Home size={28} />,
    title: 'Open Machaan',
    description: 'An elevated bamboo platform - the perfect perch for stargazing, morning tea, or just watching the world slow down.',
  },
  {
    icon: <Sunset size={28} />,
    title: 'Mud-House Architecture',
    description: 'Authentic white-washed walls with bright blue arched doors and windows, terracotta roofs, and Rajasthani charm.',
  },
  {
    icon: <MapPin size={28} />,
    title: 'Peaceful Location',
    description: 'Nestled away from city noise yet close to Jaipur city. Open skies, fresh air, and complete privacy.',
  },
  {
    icon: <Camera size={28} />,
    title: 'Instagram-worthy Corners',
    description: 'Hand-painted murals, blue bicycle art, red blossom trees - every wall and corner is a photo waiting to happen.',
  },
];

export default function Amenities() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <main className="min-h-screen bg-cream">

      {/* Hero Banner */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center scale-105"
          style={{ backgroundImage: 'url(/IMG_3606_JPG.jpeg)' }}
        />
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(/image.png)' }}
        />
        <div className="absolute inset-0 bg-black/40" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 text-center"
        >
          <p className="font-lato text-white/70 text-sm uppercase tracking-widest mb-2">Amenities</p>
          <h1 className="font-playfair font-bold text-5xl text-white">What Awaits You</h1>
        </motion.div>
      </section>

      {/* Amenities Grid */}
      <section ref={ref} className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {amenities.map((amenity, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                whileHover={{ y: -8, boxShadow: '0 20px 50px rgba(46,127,217,0.15)' }}
                className="bg-cream rounded-2xl p-8 shadow-md transition-all duration-300 border border-blue-primary/5"
              >
                <div className="w-14 h-14 rounded-xl bg-blue-primary/10 flex items-center justify-center mb-6 text-blue-primary">
                  {amenity.icon}
                </div>
                <h3 className="font-playfair font-bold text-xl text-blue-deep mb-3">
                  {amenity.title}
                </h3>
                <p className="font-lato text-blue-deep/60 leading-relaxed text-sm">
                  {amenity.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Full-width CTA */}
      <section className="relative h-72 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(/IMG_3602_JPG.jpeg)' }}
        />
        <div className="absolute inset-0 bg-blue-deep/60" />
        <div className="relative z-10 h-full flex flex-col items-center justify-center gap-4 px-6 text-center">
          <h2 className="font-playfair font-bold text-3xl text-white">Ready to experience this?</h2>
          <Link
            to="/contact"
            className="bg-white hover:bg-cream text-blue-deep font-lato font-bold px-10 py-3.5 rounded-xl transition-all hover:-translate-y-0.5 shadow-lg"
          >
            Book This Stay
          </Link>
        </div>
      </section>
    </main>
  );
}
