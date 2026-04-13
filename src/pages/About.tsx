import { useEffect, useRef } from 'react';
import { Globe, Heart, Zap, Target, Linkedin, Instagram, Twitter } from 'lucide-react';
import { team } from '../data';

interface AboutProps {
  onNavigate: (page: string) => void;
}

const timeline = [
  { year: '2012', title: 'The Spark', desc: 'TripNoise was born from a solo trek in the Himalayas — a belief that travel should be felt, not just consumed.' },
  { year: '2015', title: 'First 1,000 Journeys', desc: 'Reached our first milestone of 1,000 curated trips, spanning 30 countries across 5 continents.' },
  { year: '2018', title: 'Luxury Division Launch', desc: 'Launched TripNoise Premium — ultra-luxury, hyper-personalised experiences for discerning travellers.' },
  { year: '2020', title: 'Digital Transformation', desc: 'Rebuilt the platform from the ground up, adding real-time concierge, AI itinerary planning, and digital wallets.' },
  { year: '2022', title: 'Global Recognition', desc: 'Named "Best Boutique Travel Brand" by Travel + Leisure Asia and won 3 international hospitality awards.' },
  { year: '2024', title: 'Community of 50K+', desc: 'Over 50,000 silent trail explorers. Expanded to 120+ destinations with a team across 8 countries.' },
];

const values = [
  { Icon: Globe, title: 'Global Soul', desc: 'Every destination is approached with cultural humility and deep reverence for local communities.', color: '#00aaff' },
  { Icon: Heart, title: 'Authentic Passion', desc: 'We travel because we love it. That genuine passion translates into every trip we craft.', color: '#ec4899' },
  { Icon: Zap, title: 'Relentless Innovation', desc: 'From AI itineraries to real-time concierge — we\'re always building a better journey.', color: '#f59e0b' },
  { Icon: Target, title: 'Precision Execution', desc: 'Zero details are left to chance. Every hotel, transfer, and experience is pre-vetted.', color: '#22c55e' },
];

function HeroAbout() {
  return (
    <section className="relative min-h-[60vh] flex items-end overflow-hidden pt-32 pb-20">
      <div
        className="absolute inset-0 animate-kenBurns"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/3408354/pexels-photo-3408354.jpeg?auto=compress&cs=tinysrgb&w=1920)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div className="hero-overlay absolute inset-0" />
      <div className="absolute top-0 left-0 right-0 bottom-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-64 h-64 orb-gold opacity-20 animate-floatSlow" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full">
        <p className="section-label mb-4 animate-fade-in-up" style={{ animation: 'fadeInUp 0.8s ease 0.2s both' }}>Our Story</p>
        <h1 className="section-title text-white mb-4" style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', animation: 'fadeInUp 0.8s ease 0.35s both' }}>
          We Are{' '}
          <span className="gradient-text-gold">TripNoise</span>
        </h1>
        <p className="text-white/60 max-w-xl text-sm leading-relaxed" style={{ animation: 'fadeInUp 0.8s ease 0.5s both' }}>
          Born from mountains. Shaped by oceans. Defined by the silence between destinations — and the noise of unforgettable memories.
        </p>
      </div>
    </section>
  );
}

function StorySection() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach((el) => el.classList.add('visible')); }),
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="reveal-left">
            <p className="section-label mb-4">Our Vision</p>
            <h2 className="section-title text-white mb-6">
              Travel Is Not a <br />
              <span className="gradient-text-gold">Checkbox.</span>
            </h2>
            <p className="text-white/60 text-sm leading-relaxed mb-5">
              The world is drowning in itineraries that look the same — the same hotels, the same crowds, the same photographs. TripNoise was built for those who reject the generic. We exist for the wanderer who craves silence over spectacle, depth over duration, and meaning over miles.
            </p>
            <p className="text-white/60 text-sm leading-relaxed mb-8">
              Every journey we craft is different. Not because we try to be different, but because every person who walks through our door is different. Your trail is yours — silently waiting to be unleashed.
            </p>
            <div className="grid grid-cols-2 gap-6">
              {[
                { val: '120+', label: 'Destinations' },
                { val: '50K+', label: 'Explorer Community' },
                { val: '12+', label: 'Years of Craft' },
                { val: '97%', label: 'Satisfaction Rate' },
              ].map(({ val, label }) => (
                <div key={label} className="glass-gold rounded-xl p-4">
                  <p className="text-2xl font-black gradient-text-gold mb-1">{val}</p>
                  <p className="text-white/50 text-xs font-medium">{label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="reveal-right relative">
            <div className="relative rounded-2xl overflow-hidden" style={{ height: '500px' }}>
              <img
                src="https://images.pexels.com/photos/1271619/pexels-photo-1271619.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="TripNoise vision"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(3,7,18,0.6) 0%, transparent 60%)' }} />
            </div>
            <div className="absolute -bottom-6 -left-6 glass-gold rounded-2xl p-5 max-w-[220px]">
              <div className="flex items-center gap-1 mb-2">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} width="12" height="12" viewBox="0 0 24 24" fill="#d4a017"><polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" /></svg>
                ))}
              </div>
              <p className="text-white text-xs leading-snug italic">"TripNoise gave me the journey I had only dreamed about."</p>
              <p className="text-amber-400 text-[10px] font-semibold mt-2">— Kavya R., Explorer</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TimelineSection() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.querySelectorAll('.reveal, .reveal-scale').forEach((el, idx) => { setTimeout(() => el.classList.add('visible'), idx * 150); }); }),
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="py-28 relative" style={{ background: 'rgba(6,13,31,0.5)' }}>
      <div className="absolute top-0 left-0 right-0 h-px shimmer-line opacity-30" />
      <div className="absolute bottom-0 left-0 right-0 h-px shimmer-line opacity-30" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16 reveal">
          <p className="section-label mb-4">Our Journey</p>
          <h2 className="section-title text-white">
            Milestones That{' '}
            <span className="gradient-text-gold">Shaped Us</span>
          </h2>
        </div>

        <div className="relative">
          <div className="absolute left-1/2 -translate-x-px top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-amber-400/30 to-transparent hidden lg:block" />

          <div className="space-y-12">
            {timeline.map(({ year, title, desc }, i) => (
              <div
                key={year}
                className={`reveal-scale flex flex-col lg:flex-row gap-6 lg:gap-12 items-start lg:items-center ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}
                style={{ transitionDelay: `${i * 0.1}s` }}
              >
                <div className={`flex-1 ${i % 2 === 0 ? 'lg:text-right' : 'lg:text-left'}`}>
                  <div className={`glass rounded-2xl p-6 card-hover ${i % 2 === 0 ? 'lg:ml-auto' : ''}`} style={{ maxWidth: '400px' }}>
                    <span className="gradient-text-gold font-black text-2xl block mb-2">{year}</span>
                    <h3 className="text-white font-bold text-base mb-2">{title}</h3>
                    <p className="text-white/50 text-sm leading-relaxed">{desc}</p>
                  </div>
                </div>
                <div className="hidden lg:flex w-6 h-6 rounded-full border-2 border-amber-400 bg-amber-400/20 flex-shrink-0 items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-amber-400" />
                </div>
                <div className="flex-1" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ValuesSection() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.querySelectorAll('.reveal, .reveal-scale').forEach((el) => el.classList.add('visible')); }),
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16 reveal">
          <p className="section-label mb-4">What We Stand For</p>
          <h2 className="section-title text-white">
            Mission &{' '}
            <span className="gradient-text-blue">Values</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map(({ Icon, title, desc, color }, i) => (
            <div
              key={title}
              className="reveal-scale card-hover glass rounded-2xl p-7 text-center"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5"
                style={{ background: `${color}18`, border: `1px solid ${color}30` }}
              >
                <Icon size={26} style={{ color }} />
              </div>
              <h3 className="text-white font-bold text-sm mb-2">{title}</h3>
              <p className="text-white/50 text-xs leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TeamSection() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.querySelectorAll('.reveal, .reveal-scale').forEach((el) => el.classList.add('visible')); }),
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const socialIcons = { linkedin: Linkedin, instagram: Instagram, twitter: Twitter };

  return (
    <section ref={ref} className="py-28 relative" style={{ background: 'rgba(6,13,31,0.5)' }}>
      <div className="absolute top-0 left-0 right-0 h-px shimmer-line opacity-30" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16 reveal">
          <p className="section-label mb-4">The People</p>
          <h2 className="section-title text-white">
            Meet The{' '}
            <span className="gradient-text-gold">Trailblazers</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, i) => (
            <div
              key={member.id}
              className="reveal-scale card-hover glass rounded-2xl overflow-hidden group"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="relative overflow-hidden" style={{ height: '240px' }}>
                <img
                  src={member.image}
                  alt={member.name}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(3,7,18,0.8) 0%, transparent 60%)' }} />
              </div>

              <div className="p-5">
                <h3 className="text-white font-bold text-sm mb-1">{member.name}</h3>
                <p className="text-amber-400 text-xs font-semibold mb-3">{member.role}</p>
                <p className="text-white/45 text-xs leading-relaxed mb-4">{member.bio}</p>

                <div className="flex gap-2">
                  {(Object.entries(member.social) as [string, string][]).map(([platform, href]) => {
                    const Icon = socialIcons[platform as keyof typeof socialIcons];
                    return Icon ? (
                      <a
                        key={platform}
                        href={href}
                        className="w-7 h-7 glass rounded-full flex items-center justify-center text-white/40 hover:text-amber-400 transition-colors"
                        aria-label={platform}
                      >
                        <Icon size={13} />
                      </a>
                    ) : null;
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function About({ onNavigate }: AboutProps) {
  return (
    <div>
      <HeroAbout />
      <StorySection />
      <TimelineSection />
      <ValuesSection />
      <TeamSection />
    </div>
  );
}
