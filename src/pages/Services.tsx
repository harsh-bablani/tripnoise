import { useEffect, useRef } from 'react';
import { Map, Crown, Mountain, Users, Briefcase, Clock, ArrowRight, Check } from 'lucide-react';

interface ServicesProps {
  onNavigate: (page: string) => void;
}

const services = [
  {
    Icon: Map,
    title: 'Custom Travel Planning',
    tagline: 'Your journey, your rules',
    desc: 'From a solo weekend escape to a multi-month expedition — we build fully bespoke itineraries around your exact preferences, pace, and budget.',
    features: ['Personalised day-by-day itineraries', 'Pre-vetted local experiences', 'Flexible booking & rescheduling', 'Dedicated trip coordinator', '24/7 on-trip support'],
    color: '#00aaff',
    gradient: 'linear-gradient(135deg, rgba(0,100,200,0.15), rgba(0,170,255,0.05))',
    image: 'https://images.pexels.com/photos/1271619/pexels-photo-1271619.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    Icon: Crown,
    title: 'Luxury Tours',
    tagline: 'Where opulence meets adventure',
    desc: 'First-class flights, private villas, yacht charters, Michelin-starred dining — for those who refuse to compromise on elegance, even in the wilderness.',
    features: ['Private jet & yacht access', '5-star curated stays', 'Personal butler service', 'Exclusive access to restricted sites', 'Premium transfers & chauffeurs'],
    color: '#d4a017',
    gradient: 'linear-gradient(135deg, rgba(212,160,23,0.15), rgba(240,192,64,0.05))',
    image: 'https://images.pexels.com/photos/1285625/pexels-photo-1285625.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    Icon: Mountain,
    title: 'Adventure Trips',
    tagline: 'Push your edges, find your trail',
    desc: 'Summit glaciers, dive into cenotes, trek uncharted rainforests. TripNoise adventure trips are engineered for thrill-seekers who want structured safety.',
    features: ['Expert adventure guides', 'Safety-certified equipment', 'Medical support on remote treks', 'Wilderness survival training', 'Custom difficulty levels'],
    color: '#22c55e',
    gradient: 'linear-gradient(135deg, rgba(34,197,94,0.15), rgba(16,185,129,0.05))',
    image: 'https://images.pexels.com/photos/3408744/pexels-photo-3408744.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    Icon: Users,
    title: 'Group Tours',
    tagline: 'Shared trails, stronger bonds',
    desc: 'Travel with like-minded explorers on curated group journeys. Pre-set departures, social itineraries, and the magic of shared wonder.',
    features: ['Curated group dynamics', 'Expert group leaders', 'Shared community events', 'Group pricing advantages', 'Pre-departure orientation'],
    color: '#ec4899',
    gradient: 'linear-gradient(135deg, rgba(236,72,153,0.15), rgba(219,39,119,0.05))',
    image: 'https://images.pexels.com/photos/2440021/pexels-photo-2440021.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    Icon: Briefcase,
    title: 'Corporate Travel',
    tagline: 'Work trips reimagined',
    desc: 'End-to-end business travel management with premium upgrades, team building retreats, MICE event planning, and executive travel policies.',
    features: ['MICE event management', 'Team building retreats', 'Business class upgrades', 'Corporate billing & reporting', 'Dedicated account manager'],
    color: '#8b5cf6',
    gradient: 'linear-gradient(135deg, rgba(139,92,246,0.15), rgba(124,58,237,0.05))',
    image: 'https://images.pexels.com/photos/2662116/pexels-photo-2662116.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
];

export default function Services({ onNavigate }: ServicesProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach((el) => el.classList.add('visible'));
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -40px 0px' }
    );
    const cards = ref.current?.querySelectorAll('section');
    cards?.forEach((c) => observer.observe(c));
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref}>
      {/* Hero */}
      <section className="relative min-h-[55vh] flex items-end overflow-hidden pt-32 pb-20">
        <div
          className="absolute inset-0 animate-kenBurns"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/1320684/pexels-photo-1320684.jpeg?auto=compress&cs=tinysrgb&w=1920)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="hero-overlay absolute inset-0" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full">
          <p className="section-label mb-4" style={{ animation: 'fadeInUp 0.8s ease 0.2s both' }}>What We Offer</p>
          <h1 className="section-title text-white mb-4" style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', animation: 'fadeInUp 0.8s ease 0.35s both' }}>
            Services Built For{' '}
            <span className="gradient-text-gold">Every Explorer</span>
          </h1>
          <p className="text-white/60 max-w-xl text-sm leading-relaxed" style={{ animation: 'fadeInUp 0.8s ease 0.5s both' }}>
            From custom solo adventures to corporate retreats — TripNoise has a service crafted for your exact ambition.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="space-y-8">
            {services.map(({ Icon, title, tagline, desc, features, color, gradient, image }, i) => (
              <div
                key={title}
                className={`reveal-scale card-hover rounded-3xl overflow-hidden`}
                style={{ background: gradient, border: `1px solid ${color}20`, transitionDelay: `${i * 0.08}s` }}
              >
                <div className="grid lg:grid-cols-5 gap-0">
                  {/* Image side */}
                  <div className={`relative overflow-hidden lg:col-span-2 ${i % 2 === 0 ? '' : 'lg:order-last'}`} style={{ minHeight: '280px' }}>
                    <img
                      src={image}
                      alt={title}
                      loading="lazy"
                      className="w-full h-full object-cover img-zoom"
                      style={{ minHeight: '280px' }}
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background: i % 2 === 0
                          ? 'linear-gradient(to right, transparent 60%, rgba(3,7,18,0.5) 100%)'
                          : 'linear-gradient(to left, transparent 60%, rgba(3,7,18,0.5) 100%)',
                      }}
                    />
                  </div>

                  {/* Content side */}
                  <div className="lg:col-span-3 p-8 lg:p-10 flex flex-col justify-center">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                      style={{ background: `${color}20`, border: `1px solid ${color}35` }}
                    >
                      <Icon size={22} style={{ color }} />
                    </div>

                    <p className="text-xs font-semibold tracking-[0.2em] uppercase mb-2" style={{ color }}>{tagline}</p>
                    <h2 className="text-white font-bold text-2xl mb-4">{title}</h2>
                    <p className="text-white/55 text-sm leading-relaxed mb-6">{desc}</p>

                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-4 mb-8">
                      {features.map((f) => (
                        <li key={f} className="flex items-center gap-2 text-xs text-white/65">
                          <Check size={13} style={{ color, flexShrink: 0 }} />
                          {f}
                        </li>
                      ))}
                    </ul>

                    <button
                      onClick={() => onNavigate('contact')}
                      className="flex items-center gap-2 text-sm font-semibold transition-all hover:gap-3"
                      style={{ color }}
                    >
                      Get Started <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-28 relative" style={{ background: 'rgba(6,13,31,0.5)' }}>
        <div className="absolute top-0 left-0 right-0 h-px shimmer-line opacity-30" />
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16 reveal">
            <p className="section-label mb-4">How We Work</p>
            <h2 className="section-title text-white">
              Your Journey In{' '}
              <span className="gradient-text-gold">4 Simple Steps</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: '01', title: 'Share Your Dream', desc: 'Tell us where you want to go, how you want to feel, and what you want to experience.' },
              { step: '02', title: 'We Design', desc: 'Our experts craft a fully personalised itinerary — with options, upgrades, and alternatives.' },
              { step: '03', title: 'You Approve', desc: 'Review your journey plan, request changes, and finalise with a clear transparent quote.' },
              { step: '04', title: 'We Execute Flawlessly', desc: 'Sit back and live the journey. We handle everything — before, during, and after.' },
            ].map(({ step, title, desc }, i) => (
              <div
                key={step}
                className="reveal-scale glass rounded-2xl p-7 relative"
                style={{ transitionDelay: `${i * 0.1}s` }}
              >
                <span className="absolute top-5 right-5 text-5xl font-black text-white/5 select-none">{step}</span>
                <div className="w-10 h-10 rounded-full flex items-center justify-center mb-5 bg-amber-400/15 border border-amber-400/30">
                  <span className="text-amber-400 font-bold text-sm">{step}</span>
                </div>
                <h3 className="text-white font-bold text-sm mb-2">{title}</h3>
                <p className="text-white/50 text-xs leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
