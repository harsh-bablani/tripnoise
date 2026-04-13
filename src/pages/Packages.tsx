import { useEffect, useRef, useState } from 'react';
import { Star, MapPin, Clock, ArrowRight, Filter } from 'lucide-react';
import { packages } from '../data';

interface PackagesProps {
  onNavigate: (page: string) => void;
}

const categories = ['All', 'Luxury', 'Adventure', 'Cultural', 'Nature'];

export default function Packages({ onNavigate }: PackagesProps) {
  const [activeCategory, setActiveCategory] = useState('All');
  const ref = useRef<HTMLDivElement>(null);

  const filtered = activeCategory === 'All' ? packages : packages.filter((p) => p.category === activeCategory);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.querySelectorAll('.reveal, .reveal-scale').forEach((el) => el.classList.add('visible'));
          }
        });
      },
      { threshold: 0.05 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const cards = document.querySelectorAll('.pkg-card');
    cards.forEach((c) => c.classList.remove('visible'));
    setTimeout(() => {
      cards.forEach((c, idx) => {
        setTimeout(() => c.classList.add('visible'), idx * 80);
      });
    }, 50);
  }, [activeCategory]);

  return (
    <div ref={ref}>
      {/* Hero */}
      <section className="relative min-h-[55vh] flex items-end overflow-hidden pt-32 pb-20">
        <div
          className="absolute inset-0 animate-kenBurns"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/2662116/pexels-photo-2662116.jpeg?auto=compress&cs=tinysrgb&w=1920)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="hero-overlay absolute inset-0" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full">
          <p className="section-label mb-4" style={{ animation: 'fadeInUp 0.8s ease 0.2s both' }}>Explore All Packages</p>
          <h1
            className="section-title text-white mb-4"
            style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', animation: 'fadeInUp 0.8s ease 0.35s both' }}
          >
            Find Your Perfect{' '}
            <span className="gradient-text-gold">Journey</span>
          </h1>
          <p className="text-white/60 max-w-xl text-sm leading-relaxed" style={{ animation: 'fadeInUp 0.8s ease 0.5s both' }}>
            From Himalayan solitude to Maldivian luxury — every package is a masterpiece of experience design.
          </p>
        </div>
      </section>

      {/* Filter + Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Filter bar */}
          <div className="flex flex-wrap items-center gap-3 mb-12 reveal">
            <div className="flex items-center gap-2 text-white/40 text-sm mr-2">
              <Filter size={14} />
              <span>Filter by:</span>
            </div>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                  activeCategory === cat
                    ? 'btn-gold'
                    : 'glass text-white/60 hover:text-white hover:border-amber-400/30'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Results count */}
          <p className="text-white/30 text-xs mb-8 reveal">
            Showing {filtered.length} package{filtered.length !== 1 ? 's' : ''}
            {activeCategory !== 'All' ? ` in ${activeCategory}` : ''}
          </p>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((pkg, i) => (
              <div
                key={pkg.id}
                className="pkg-card reveal-scale card-hover glass rounded-2xl overflow-hidden flex flex-col"
                style={{ transitionDelay: `${i * 0.08}s` }}
              >
                {/* Image */}
                <div className="relative overflow-hidden" style={{ height: '240px' }}>
                  <img
                    src={pkg.image}
                    alt={pkg.name}
                    loading="lazy"
                    className="w-full h-full object-cover img-zoom"
                  />
                  <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(3,7,18,0.7) 0%, transparent 50%)' }} />

                  {/* Badge */}
                  {pkg.badge && (
                    <div className="absolute top-4 right-4 btn-gold text-[10px] py-1 px-3 rounded-full font-bold">
                      {pkg.badge}
                    </div>
                  )}

                  {/* Category */}
                  <div className="absolute top-4 left-4 glass rounded-full px-3 py-1">
                    <span className="text-xs font-semibold text-white/70">{pkg.category}</span>
                  </div>

                  {/* Rating overlay */}
                  <div className="absolute bottom-4 left-4 flex items-center gap-1">
                    <Star size={12} fill="#d4a017" color="#d4a017" />
                    <span className="text-white text-xs font-bold">{pkg.rating}</span>
                    <span className="text-white/50 text-xs">({pkg.reviews})</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-1 text-white/40 text-xs mb-2">
                    <MapPin size={10} />
                    {pkg.destination}, {pkg.country}
                  </div>

                  <h3 className="text-white font-bold text-base mb-3 leading-snug">{pkg.name}</h3>

                  {/* Duration */}
                  <div className="flex items-center gap-1 text-white/40 text-xs mb-4">
                    <Clock size={11} />
                    {pkg.duration}
                  </div>

                  {/* Highlights */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {pkg.highlights.slice(0, 3).map((h) => (
                      <span key={h} className="glass rounded-full px-2 py-0.5 text-[10px] text-white/50">
                        {h}
                      </span>
                    ))}
                    {pkg.highlights.length > 3 && (
                      <span className="text-[10px] text-amber-400/60">+{pkg.highlights.length - 3} more</span>
                    )}
                  </div>

                  {/* Price + CTA */}
                  <div className="mt-auto flex items-center justify-between pt-4 border-t border-white/5">
                    <div className="flex flex-col">
                      <span className="text-amber-400 font-black text-lg">{pkg.price}</span>
                      {pkg.originalPrice && (
                        <span className="text-white/25 text-xs line-through">{pkg.originalPrice}</span>
                      )}
                      <span className="text-white/30 text-[10px]">per person</span>
                    </div>
                    <button
                      onClick={() => onNavigate('contact')}
                      className="btn-gold text-xs py-2 px-5 flex items-center gap-1"
                    >
                      Book Now <ArrowRight size={12} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Empty state */}
          {filtered.length === 0 && (
            <div className="text-center py-20 text-white/30">
              <p className="text-lg">No packages found for "{activeCategory}"</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 relative" style={{ background: 'rgba(6,13,31,0.5)' }}>
        <div className="absolute top-0 left-0 right-0 h-px shimmer-line opacity-30" />
        <div className="max-w-3xl mx-auto px-6 text-center reveal">
          <p className="section-label mb-4">Can't Decide?</p>
          <h2 className="section-title text-white mb-5">
            Let Us Design Your{' '}
            <span className="gradient-text-gold">Dream Itinerary</span>
          </h2>
          <p className="text-white/50 text-sm leading-relaxed mb-8 max-w-lg mx-auto">
            Don't see exactly what you're looking for? Our expert planners can build you a completely custom journey from scratch.
          </p>
          <button onClick={() => onNavigate('contact')} className="btn-gold flex items-center gap-2 mx-auto">
            Request Custom Package <ArrowRight size={16} />
          </button>
        </div>
      </section>
    </div>
  );
}
