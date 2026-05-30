import { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { Instagram, Waves, Leaf, Home, Sunset } from 'lucide-react';

function StatItem({ icon, number, label }: { icon: React.ReactNode; number: string; label: string }) {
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
      className="text-center p-8 bg-white rounded-2xl shadow-md"
    >
      <div className="flex justify-center mb-3 text-blue-primary">{icon}</div>
      <h3 className="font-playfair text-3xl font-bold text-blue-primary mb-1">
        {number.match(/^\d+/) ? count : number}
      </h3>
      <p className="font-lato text-blue-deep/60 text-sm uppercase tracking-wider">{label}</p>
    </motion.div>
  );
}

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <main className="min-h-screen bg-cream">

      {/* Hero Banner */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(/IMG_3601_JPG.jpeg)' }}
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
          <p className="font-lato text-white/70 text-sm uppercase tracking-widest mb-2">About Us</p>
          <h1 className="font-playfair font-bold text-5xl text-white">Our Story</h1>
        </motion.div>
      </section>

      {/* Story Section */}
      <section ref={ref} className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7 }}
            >
              <img
                src="/IMG_3606_JPG.jpeg"
                alt="The Blue Door farmhouse full view"
                loading="lazy"
                className="rounded-2xl shadow-xl w-full"
                onError={(e) => { (e.target as HTMLImageElement).src = '/image.png'; }}
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              <p className="font-lato text-blue-primary text-sm uppercase tracking-widest mb-3 font-medium">
                Est. 2026
              </p>
              <h2 className="font-playfair font-bold text-4xl text-blue-deep mb-6 leading-snug">
                The Story Behind The Blue Door
              </h2>
              <div className="space-y-4 font-lato text-blue-deep/70 text-base leading-relaxed">
                <p>
                  Step through our iconic blue door and enter a world apart. Nestled in the heart of Jaipur, The Blue Door - Farm by Divine - is an aesthetic mud-house farmhouse retreat.
                </p>
                <p>
                  White-washed walls, bright blue arched windows and doors, lush tropical gardens, and a private pool make this one of Jaipur's most unique stays. Established in 2026, we created this space as a sanctuary - away from city noise, close to nature.
                </p>
                <p>
                  Every corner has been thoughtfully designed - from the stone pathways winding through the garden to the elevated bamboo machaan where you can count the stars.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Photo Cards */}
      <section className="py-24 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="font-playfair font-bold text-4xl text-blue-deep text-center mb-14"
          >
            The Space
          </motion.h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                src: '/IMG_3601_JPG.jpeg',
                fallback: '/image.png',
                title: 'Iconic Blue Doors',
                desc: 'Our signature entrance - blue arched doors on white-washed walls',
              },
              {
                src: '/IMG_3602_JPG.jpeg',
                fallback: '/image.png',
                title: 'The Machaan',
                desc: 'Aerial bamboo platform with a view of the whole property',
              },
              {
                src: '/IMG_3603_JPG.jpeg',
                fallback: '/image.png',
                title: 'Evening Magic',
                desc: 'The farmhouse glowing beautifully under the night sky',
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.12 }}
                className="rounded-2xl overflow-hidden shadow-lg group"
              >
                <div className="overflow-hidden h-64">
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => { (e.target as HTMLImageElement).src = item.fallback; }}
                  />
                </div>
                <div className="p-5 bg-white">
                  <h3 className="font-playfair font-bold text-lg text-blue-deep mb-1">{item.title}</h3>
                  <p className="font-lato text-sm text-blue-deep/60">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <StatItem icon={<Waves size={24} />} number="1" label="Private Pool" />
            <StatItem icon={<Home size={24} />} number="1" label="Open Machaan" />
            <StatItem icon={<Leaf size={24} />} number="1" label="Acre Garden" />
            <StatItem icon={<Sunset size={24} />} number="2026" label="Est. Year" />
          </div>
        </div>
      </section>

      {/* Wall Art Showcase */}
      <section className="py-24 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="font-playfair font-bold text-4xl text-blue-deep text-center mb-4"
          >
            Art on Every Wall
          </motion.h2>
          <p className="font-lato text-blue-deep/60 text-center mb-14">
            Unique hand-painted murals that make every corner Instagram-worthy
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              className="rounded-2xl overflow-hidden shadow-xl h-80 group"
            >
              <img
                src="/IMG_3604_JPG.jpeg"
                alt="Red blossom tree mural"
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                onError={(e) => { (e.target as HTMLImageElement).src = '/image.png'; }}
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              className="rounded-2xl overflow-hidden shadow-xl h-80 group"
            >
              <img
                src="/IMG_3605_JPG.jpeg"
                alt="Blue bicycle wall mural"
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                onError={(e) => { (e.target as HTMLImageElement).src = '/image.png'; }}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Instagram Section */}
      <section className="py-20 bg-blue-deep text-center">
        <div className="max-w-2xl mx-auto px-6">
          <h2 className="font-playfair font-bold text-4xl text-white mb-4">Follow Our Journey</h2>
          <p className="font-lato text-white/70 mb-8">
            Get daily glimpses of life at The Blue Door on Instagram
          </p>
          <a
            href="https://www.instagram.com/thebluedoor_farmbydivine/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-white hover:bg-cream text-blue-deep font-lato font-bold px-8 py-3.5 rounded-xl transition-all hover:-translate-y-0.5 shadow-lg"
          >
            <Instagram size={20} />
            @thebluedoor_farmbydivine
          </a>
        </div>
      </section>
    </main>
  );
}
