import { useRef, useState, useCallback } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Eye, Play } from 'lucide-react';

const galleryPhotos = [
  { src: '/IMG_3601_JPG.jpeg', alt: 'Blue doors and lush garden pathway' },
  { src: '/image.png',         alt: 'Full farmhouse with pool and garden' },
  { src: '/IMG_3602_JPG.jpeg', alt: 'Aerial view from the machaan' },
  { src: '/IMG_3606_JPG.jpeg', alt: 'Sunny garden and pool view' },
  { src: '/IMG_3604_JPG.jpeg', alt: 'Blue bicycle wall mural' },
  { src: '/IMG_3605_JPG.jpeg', alt: 'Red blossom tree mural on white wall' },
];

const videoThumbs = [
  { src: '/Main_video.MP4',       label: 'Main Tour',      poster: '/IMG_3601_JPG.jpeg' },
  { src: '/Garden_Tour.MP4',      label: 'Garden Tour',    poster: '/IMG_3606_JPG.jpeg' },
  { src: '/Pool_and_Machaan.MP4', label: 'Pool & Machaan', poster: '/IMG_3602_JPG.jpeg' },
];

export default function Gallery() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [activeThumb, setActiveThumb] = useState(0);

  const closeLightbox = useCallback(() => setLightbox(null), []);
  const prev = useCallback(
    () => setLightbox((i) => (i !== null ? (i - 1 + galleryPhotos.length) % galleryPhotos.length : null)),
    []
  );
  const next = useCallback(
    () => setLightbox((i) => (i !== null ? (i + 1) % galleryPhotos.length : null)),
    []
  );

  const handleKey = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'Escape') closeLightbox();
    },
    [next, prev, closeLightbox]
  );

  const handleThumbClick = (i: number) => {
    setActiveThumb(i);
    const mainVid = document.getElementById('main-video') as HTMLVideoElement;
    if (mainVid) {
      mainVid.src = videoThumbs[i].src;
      mainVid.poster = videoThumbs[i].poster;
      mainVid.load();
      mainVid.play();
      mainVid.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <main className="min-h-screen bg-cream" onKeyDown={handleKey}>

      {/* Hero Banner */}
      <section className="relative h-72 flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center scale-105"
          style={{ backgroundImage: 'url(/IMG_3605_JPG.jpeg)' }}
        />
        <div className="absolute inset-0 bg-black/50" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 text-center"
        >
          <p className="font-lato text-white/70 text-sm uppercase tracking-widest mb-2">Photos & Videos</p>
          <h1 className="font-playfair font-bold text-5xl text-white">Glimpses of Paradise</h1>
        </motion.div>
      </section>

      {/* Photo Grid */}
      <section ref={ref} className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <p className="font-lato text-blue-primary text-sm uppercase tracking-widest mb-2 font-medium">Photos</p>
            <h2 className="font-playfair font-bold text-3xl text-blue-deep">The Space in Pictures</h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {galleryPhotos.map((photo, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: i * 0.06 }}
                onClick={() => setLightbox(i)}
                className="cursor-pointer rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group bg-gray-100"
                style={{ aspectRatio: i === 0 ? '3/4' : '4/3' }}
              >
                <div className="relative w-full h-full min-h-[200px]">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    onError={(e) => { (e.target as HTMLImageElement).src = '/image.png'; }}
                  />
                  <div className="absolute inset-0 bg-blue-primary/0 group-hover:bg-blue-primary/40 transition-colors duration-300 flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-white/20 backdrop-blur-sm rounded-full p-3">
                      <Eye className="text-white" size={22} />
                    </div>
                  </div>
                  <div className="absolute top-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="bg-black/50 backdrop-blur-sm text-white text-xs font-lato px-2 py-1 rounded-full">
                      {i + 1} / {galleryPhotos.length}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <p className="text-center font-lato text-sm text-blue-deep/40 mt-6">
            Click any photo to view full size
          </p>
        </div>
      </section>

      {/* Video Section */}
      <section className="py-20 bg-cream">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-14"
          >
            <p className="font-lato text-blue-primary text-sm uppercase tracking-widest mb-3 font-medium">Videos</p>
            <h2 className="font-playfair font-bold text-4xl text-blue-deep">Experience The Blue Door</h2>
            <p className="font-lato text-blue-deep/60 mt-3">Watch and feel the magic before you arrive</p>
          </motion.div>

          {/* Main Video Player */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="mb-6 rounded-2xl overflow-hidden shadow-2xl bg-blue-deep"
          >
            <video
              id="main-video"
              controls
              poster={videoThumbs[activeThumb].poster}
              className="w-full"
              style={{ maxHeight: '520px' }}
            >
              <source src={videoThumbs[activeThumb].src} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </motion.div>

          {/* Video Thumbnails */}
          <div className="grid grid-cols-3 gap-4">
            {videoThumbs.map((thumb, i) => (
              <motion.button
                key={thumb.src}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                onClick={() => handleThumbClick(i)}
                className={`relative h-44 rounded-xl overflow-hidden group shadow-md transition-all duration-300 ${
                  activeThumb === i ? 'ring-3 ring-blue-primary ring-offset-2 scale-[1.02]' : 'hover:scale-[1.01]'
                }`}
              >
                <img
                  src={thumb.poster}
                  alt={thumb.label}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  onError={(e) => { (e.target as HTMLImageElement).src = '/image.png'; }}
                />
                <div className={`absolute inset-0 transition-colors flex items-center justify-center ${
                  activeThumb === i ? 'bg-blue-primary/50' : 'bg-black/30 group-hover:bg-black/50'
                }`}>
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform ${
                    activeThumb === i ? 'bg-blue-primary' : 'bg-white/30 backdrop-blur-sm'
                  }`}>
                    <Play size={16} className="text-white ml-1" />
                  </div>
                </div>
                <div className="absolute bottom-3 left-3">
                  <span className={`backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-lato ${
                    activeThumb === i ? 'bg-blue-primary/80' : 'bg-black/50'
                  }`}>
                    {thumb.label}
                  </span>
                </div>
                {activeThumb === i && (
                  <div className="absolute top-3 right-3">
                    <span className="bg-blue-primary text-white text-xs font-lato font-bold px-2 py-1 rounded-full">
                      Playing
                    </span>
                  </div>
                )}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          >
            <button
              onClick={closeLightbox}
              className="absolute top-5 right-5 bg-white/10 hover:bg-white/20 text-white p-2.5 rounded-full transition-colors z-10"
            >
              <X size={22} />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); prev(); }}
              className="absolute left-5 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white p-2.5 rounded-full transition-colors"
            >
              <ChevronLeft size={22} />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); next(); }}
              className="absolute right-5 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white p-2.5 rounded-full transition-colors"
            >
              <ChevronRight size={22} />
            </button>
            <motion.img
              key={lightbox}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              onClick={(e) => e.stopPropagation()}
              src={galleryPhotos[lightbox].src}
              alt={galleryPhotos[lightbox].alt}
              className="max-w-5xl max-h-[85vh] rounded-xl object-contain"
              onError={(e) => { (e.target as HTMLImageElement).src = '/image.png'; }}
            />
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2">
              {galleryPhotos.map((p, i) => (
                <button
                  key={i}
                  onClick={(e) => { e.stopPropagation(); setLightbox(i); }}
                  className={`w-10 h-10 rounded-lg overflow-hidden transition-all ${
                    i === lightbox ? 'ring-2 ring-white scale-110' : 'opacity-50 hover:opacity-80'
                  }`}
                >
                  <img src={p.src} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
