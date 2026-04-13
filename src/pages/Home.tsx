import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight, Star, Shield, Clock, Globe, Headphones, Award, Users, TrendingUp, ChevronLeft, ChevronRight, Play, MapPin,
} from 'lucide-react';
import { destinations, packages, testimonials } from '../data';
import AirplanePath from '../components/AirplanePath';
import SoundwaveAnimation from '../components/SoundwaveAnimation';

interface HomeProps {
  onNavigate: (page: string) => void;
}

const stats = [
  { value: '50K+', label: 'Happy Travelers' },
  { value: '120+', label: 'Destinations' },
  { value: '12+', label: 'Years Experience' },
  { value: '4.9', label: 'Avg Rating' },
];

const whyCards = [
  {
    Icon: Globe,
    title: 'Curated Globally',
    desc: 'Hand-picked destinations across 6 continents. Every route tells a story worth living.',
    color: '#00aaff',
  },
  {
    Icon: Shield,
    title: 'Zero Hassle Promise',
    desc: 'Visa, hotels, flights, transfers — we handle it all so you can stay fully present.',
    color: '#d4a017',
  },
  {
    Icon: Headphones,
    title: '24/7 Concierge',
    desc: 'Your personal travel expert is one call away, any time zone, any emergency.',
    color: '#22c55e',
  },
  {
    Icon: Award,
    title: 'Award-Winning Service',
    desc: 'Recognised globally for creating immersive, luxury travel experiences since 2012.',
    color: '#f59e0b',
  },
  {
    Icon: Clock,
    title: 'Flexible Booking',
    desc: 'Plans change. Ours adapt. Free cancellation up to 48 hours before your journey.',
    color: '#ec4899',
  },
  {
    Icon: Users,
    title: 'Community Driven',
    desc: 'Join 50,000+ explorers who share trails, tips, and transformations.',
    color: '#8b5cf6',
  },
];

function HeroSection({ onNavigate }: { onNavigate: (p: string) => void }) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image with ken burns */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0 animate-kenBurns"
          style={{
            backgroundImage:
              'url(https://images.pexels.com/photos/1486974/pexels-photo-1486974.jpeg?auto=compress&cs=tinysrgb&w=1920)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="hero-overlay absolute inset-0" />
        {/* Side vignette */}
        <div className="absolute inset-0" style={{ background: 'linear-gradient(90deg, rgba(3,7,18,0.6) 0%, transparent 30%, transparent 70%, rgba(3,7,18,0.6) 100%)' }} />
      </div>

      {/* Glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 orb-gold opacity-30 animate-floatSlow" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 orb-blue opacity-25 animate-floatSlow delay-400" />

      {/* Airplane path animation overlay */}
      <div className="absolute bottom-16 left-0 right-0 h-48 opacity-60 pointer-events-none">
        <AirplanePath />
      </div>

      {/* Hero content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-32 pb-24">
        <div className="max-w-4xl">
          {/* Badge */}
          <div
            className={`inline-flex items-center gap-2 glass-gold rounded-full px-4 py-2 mb-8 transition-all duration-800 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            style={{ transitionDelay: '0.2s' }}
          >
            <SoundwaveAnimation bars={6} height={20} />
            <span className="text-xs font-semibold tracking-[0.2em] text-amber-400 uppercase">The World Awaits</span>
          </div>

          {/* Main heading */}
          <h1
            className={`font-display font-black text-white mb-6 transition-all duration-800 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
            style={{
              fontSize: 'clamp(3rem, 8vw, 6.5rem)',
              lineHeight: 1.05,
              transitionDelay: '0.35s',
            }}
          >
            Unleash{' '}
            <span className="gradient-text-gold">Silent</span>
            <br />
            Trails
          </h1>

          {/* Subheading */}
          <p
            className={`text-lg text-white/65 max-w-xl mb-10 leading-relaxed transition-all duration-800 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            style={{ transitionDelay: '0.5s' }}
          >
            Discover journeys that speak beyond words. Curated for souls who seek the extraordinary — where every trail becomes a memory, and every destination a revelation.
          </p>

          {/* CTA buttons */}
          <div
            className={`flex flex-wrap gap-4 mb-16 transition-all duration-800 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            style={{ transitionDelay: '0.65s' }}
          >
            <button onClick={() => onNavigate('packages')} className="btn-gold flex items-center gap-2 text-sm font-bold">
              Explore Packages
              <ArrowRight size={16} />
            </button>
            <button onClick={() => onNavigate('contact')} className="btn-outline flex items-center gap-2 text-sm">
              <Play size={14} fill="currentColor" />
              Start Your Journey
            </button>
          </div>

          {/* Stats row */}
          <div
            className={`flex flex-wrap gap-8 transition-all duration-800 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            style={{ transitionDelay: '0.8s' }}
          >
            {stats.map(({ value, label }) => (
              <div key={label} className="flex flex-col">
                <span className="text-2xl font-black gradient-text-gold">{value}</span>
                <span className="text-xs text-white/40 font-medium tracking-wide">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

          </section>
  );
}

function WhySection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal, .reveal-scale').forEach((el) => el.classList.add('visible'));
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-28 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px shimmer-line opacity-40" />
      <div className="absolute top-20 right-0 w-80 h-80 orb-blue opacity-20 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 orb-gold opacity-15 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16 reveal">
          <p className="section-label mb-4">Why TripNoise</p>
          <h2 className="section-title text-white mb-5">
            Travel Redefined,{' '}
            <span className="gradient-text-gold">Experience Perfected</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto text-sm leading-relaxed">
            We don't just book trips — we architect transformative experiences that linger long after you return home.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyCards.map(({ Icon, title, desc, color }, i) => (
            <div
              key={title}
              className="reveal-scale card-hover glass rounded-2xl p-7"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                style={{ background: `${color}18`, border: `1px solid ${color}30` }}
              >
                <Icon size={22} style={{ color }} />
              </div>
              <h3 className="text-white font-bold text-base mb-2">{title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function DestinationsSection({ onNavigate }: { onNavigate: (p: string) => void }) {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal, .reveal-scale').forEach((el, idx) => {
              setTimeout(() => el.classList.add('visible'), idx * 100);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-28 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div className="reveal">
            <p className="section-label mb-4">Featured Destinations</p>
            <h2 className="section-title text-white">
              Places That{' '}
              <span className="gradient-text-blue">Call Your Name</span>
            </h2>
          </div>
          <button
            onClick={() => onNavigate('packages')}
            className="reveal flex items-center gap-2 text-amber-400 font-semibold text-sm hover:gap-3 transition-all"
          >
            View All Destinations <ArrowRight size={16} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {destinations.map((dest, i) => (
            <button
              key={dest.id}
              onClick={() => onNavigate('packages')}
              className="reveal-scale group relative overflow-hidden rounded-2xl text-left"
              style={{ transitionDelay: `${i * 0.1}s`, height: '340px' }}
            >
              <img
                src={dest.image}
                alt={dest.name}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(3,7,18,0.9) 0%, rgba(3,7,18,0.3) 50%, transparent 100%)' }} />

              {dest.badge && (
                <div className="absolute top-4 left-4 glass-gold rounded-full px-3 py-1">
                  <span className="text-xs font-semibold text-amber-400">{dest.badge}</span>
                </div>
              )}

              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="flex items-center gap-1 text-white/50 text-xs mb-1">
                  <MapPin size={10} />
                  {dest.country}
                </div>
                <h3 className="text-white font-bold text-xl mb-1 group-hover:text-amber-400 transition-colors">
                  {dest.name}
                </h3>
                <p className="text-white/50 text-xs">{dest.tagline}</p>

                <div className="mt-4 flex items-center gap-2 text-amber-400 text-xs font-semibold opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                  Explore <ArrowRight size={12} />
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function PackagesPreview({ onNavigate }: { onNavigate: (p: string) => void }) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const visible = packages.slice(0, 4);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal, .reveal-scale').forEach((el) => el.classList.add('visible'));
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-28 relative overflow-hidden" style={{ background: 'rgba(6,13,31,0.6)' }}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px shimmer-line opacity-30" />
        <div className="absolute bottom-0 left-0 right-0 h-px shimmer-line opacity-30" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div className="reveal">
            <p className="section-label mb-4">Our Packages</p>
            <h2 className="section-title text-white">
              Journeys Crafted{' '}
              <span className="gradient-text-gold">For You</span>
            </h2>
          </div>
          <button
            onClick={() => onNavigate('packages')}
            className="reveal flex items-center gap-2 text-amber-400 font-semibold text-sm hover:gap-3 transition-all"
          >
            View All Packages <ArrowRight size={16} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {visible.map((pkg, i) => (
            <div
              key={pkg.id}
              className="reveal-scale card-hover glass rounded-2xl overflow-hidden flex flex-col"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="relative overflow-hidden" style={{ height: '200px' }}>
                <img
                  src={pkg.image}
                  alt={pkg.name}
                  loading="lazy"
                  className="w-full h-full object-cover img-zoom"
                />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(3,7,18,0.7) 0%, transparent 50%)' }} />
                {pkg.badge && (
                  <div className="absolute top-3 right-3 btn-gold text-[10px] py-1 px-2 rounded-full font-bold">
                    {pkg.badge}
                  </div>
                )}
              </div>

              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-center gap-1 text-white/40 text-xs mb-1">
                  <MapPin size={9} /> {pkg.destination}, {pkg.country}
                </div>
                <h3 className="text-white font-bold text-sm mb-3 leading-snug">{pkg.name}</h3>

                <div className="flex items-center gap-3 mb-4">
                  <div className="flex items-center gap-1 text-amber-400 text-xs">
                    <Star size={11} fill="currentColor" /> {pkg.rating}
                  </div>
                  <span className="text-white/30 text-xs">({pkg.reviews} reviews)</span>
                  <span className="text-white/30 text-xs">{pkg.duration.split(' / ')[0]}</span>
                </div>

                <div className="mt-auto flex items-center justify-between">
                  <div>
                    <span className="text-amber-400 font-bold text-base">{pkg.price}</span>
                    {pkg.originalPrice && (
                      <span className="text-white/30 text-xs line-through ml-2">{pkg.originalPrice}</span>
                    )}
                  </div>
                  <button
                    onClick={() => onNavigate('packages')}
                    className="text-xs text-white/60 hover:text-amber-400 transition-colors flex items-center gap-1"
                  >
                    View <ArrowRight size={11} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((el) => el.classList.add('visible'));
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((c) => (c + 1) % testimonials.length);

  const t = testimonials[current];

  return (
    <section ref={sectionRef} className="py-28 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 orb-gold opacity-10 pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 lg:px-8 text-center">
        <div className="reveal">
          <p className="section-label mb-4">Testimonials</p>
          <h2 className="section-title text-white mb-14">
            Voices From the{' '}
            <span className="gradient-text-gold">Trail</span>
          </h2>
        </div>

        <div className="reveal relative glass-gold rounded-3xl p-10 lg:p-14">
          <div className="absolute top-8 left-10 text-6xl font-black text-amber-400 opacity-20 leading-none select-none">"</div>

          <div className="flex justify-center mb-6">
            {[...Array(t.rating)].map((_, i) => (
              <Star key={i} size={18} fill="#d4a017" color="#d4a017" />
            ))}
          </div>

          <p className="text-white/80 text-lg leading-relaxed mb-10 italic max-w-2xl mx-auto">
            "{t.quote}"
          </p>

          <div className="flex items-center justify-center gap-4">
            <img
              src={t.avatar}
              alt={t.name}
              className="w-12 h-12 rounded-full object-cover border-2 border-amber-400/40"
            />
            <div className="text-left">
              <p className="text-white font-bold text-sm">{t.name}</p>
              <p className="text-white/40 text-xs">{t.location} · {t.trip}</p>
            </div>
          </div>

          {/* Nav controls */}
          <div className="flex items-center justify-center gap-4 mt-10">
            <button
              onClick={prev}
              className="w-10 h-10 glass rounded-full flex items-center justify-center text-white/60 hover:text-amber-400 hover:border-amber-400/30 transition-all"
            >
              <ChevronLeft size={18} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2 h-2 rounded-full transition-all ${i === current ? 'bg-amber-400 w-6' : 'bg-white/20'}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-10 h-10 glass rounded-full flex items-center justify-center text-white/60 hover:text-amber-400 hover:border-amber-400/30 transition-all"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function CTABanner({ onNavigate }: { onNavigate: (p: string) => void }) {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((el) => el.classList.add('visible'));
          }
        });
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div
          className="reveal relative overflow-hidden rounded-3xl p-12 lg:p-20 text-center"
          style={{
            background: 'linear-gradient(135deg, rgba(6,13,31,0.9) 0%, rgba(15,30,70,0.9) 50%, rgba(6,13,31,0.9) 100%)',
            border: '1px solid rgba(212,160,23,0.2)',
            boxShadow: '0 0 60px rgba(212,160,23,0.08)',
          }}
        >
          {/* Decoration */}
          <div className="absolute top-0 left-0 w-64 h-64 orb-gold opacity-20 -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-64 h-64 orb-blue opacity-20 translate-x-1/2 translate-y-1/2" />
          <div className="absolute top-0 left-0 right-0 h-px shimmer-line" />

          <div className="relative z-10">
            <SoundwaveAnimation bars={16} height={36} className="justify-center mb-6" />
            <p className="section-label mb-4">Ready To Begin?</p>
            <h2 className="section-title text-white mb-5">
              Your Next Chapter{' '}
              <span className="gradient-text-gold">Starts Here</span>
            </h2>
            <p className="text-white/50 max-w-lg mx-auto text-sm leading-relaxed mb-10">
              Stop dreaming about the destinations you've pinned. Let TripNoise turn those pins into passport stamps.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button onClick={() => onNavigate('packages')} className="btn-gold flex items-center gap-2">
                Browse Packages <ArrowRight size={16} />
              </button>
              <button onClick={() => onNavigate('contact')} className="btn-outline">
                Talk to an Expert
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home({ onNavigate }: HomeProps) {
  return (
    <div>
      <HeroSection onNavigate={onNavigate} />
      <WhySection />
      <DestinationsSection onNavigate={onNavigate} />
      <PackagesPreview onNavigate={onNavigate} />
      <TestimonialsSection />
      <CTABanner onNavigate={onNavigate} />
    </div>
  );
}
