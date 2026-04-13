import { useEffect, useRef, useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, Instagram, Twitter, Linkedin, Youtube, CheckCircle } from 'lucide-react';
import SoundwaveAnimation from '../components/SoundwaveAnimation';

interface ContactProps {
  onNavigate: (page: string) => void;
}

const contactInfo = [
  { Icon: MapPin, label: 'Our Office', value: 'Level 12, TripNoise Tower, Bandra Kurla Complex, Mumbai 400051', color: '#d4a017' },
  { Icon: Phone, label: 'Call Us', value: '+91 98765 43210', color: '#00aaff' },
  { Icon: Mail, label: 'Email', value: 'hello@tripnoise.com', color: '#22c55e' },
  { Icon: Clock, label: 'Working Hours', value: 'Mon–Sat: 9AM – 8PM IST', color: '#ec4899' },
];

const socials = [
  { Icon: Instagram, label: 'Instagram', href: '#' },
  { Icon: Twitter, label: 'Twitter', href: '#' },
  { Icon: Linkedin, label: 'LinkedIn', href: '#' },
  { Icon: Youtube, label: 'YouTube', href: '#' },
];

export default function Contact({ onNavigate }: ContactProps) {
  const [formState, setFormState] = useState({ name: '', email: '', phone: '', destination: '', message: '', service: 'Custom Travel Planning' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach((el) => el.classList.add('visible')); }),
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <div ref={ref}>
      {/* Hero */}
      <section className="relative min-h-[50vh] flex items-end overflow-hidden pt-32 pb-20">
        <div
          className="absolute inset-0 animate-kenBurns"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/1285625/pexels-photo-1285625.jpeg?auto=compress&cs=tinysrgb&w=1920)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="hero-overlay absolute inset-0" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full">
          <p className="section-label mb-4" style={{ animation: 'fadeInUp 0.8s ease 0.2s both' }}>Let's Connect</p>
          <h1
            className="section-title text-white mb-4"
            style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', animation: 'fadeInUp 0.8s ease 0.35s both' }}
          >
            Start Your{' '}
            <span className="gradient-text-gold">Silent Trail</span>
          </h1>
        </div>
      </section>

      {/* Main Split Layout */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Left: Brand + Info */}
            <div className="lg:col-span-2 reveal-left">
              <SoundwaveAnimation bars={14} height={44} className="mb-8" />

              <h2 className="font-display text-white font-bold text-2xl mb-3">
                Every great journey begins with a{' '}
                <span className="gradient-text-gold">conversation.</span>
              </h2>
              <p className="text-white/50 text-sm leading-relaxed mb-10">
                Share your travel dreams with us. Whether you have a destination in mind or just a feeling you want to chase — our experts will build the perfect trail for you.
              </p>

              <div className="space-y-5 mb-10">
                {contactInfo.map(({ Icon, label, value, color }) => (
                  <div key={label} className="flex items-start gap-4">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
                      style={{ background: `${color}18`, border: `1px solid ${color}30` }}
                    >
                      <Icon size={16} style={{ color }} />
                    </div>
                    <div>
                      <p className="text-white/35 text-xs font-semibold tracking-wider uppercase mb-0.5">{label}</p>
                      <p className="text-white/75 text-sm">{value}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div>
                <p className="text-white/35 text-xs font-semibold tracking-wider uppercase mb-4">Follow the Trail</p>
                <div className="flex gap-3">
                  {socials.map(({ Icon, label, href }) => (
                    <a
                      key={label}
                      href={href}
                      aria-label={label}
                      className="w-10 h-10 glass rounded-full flex items-center justify-center text-white/50 hover:text-amber-400 transition-all hover:border-amber-400/30"
                    >
                      <Icon size={16} />
                    </a>
                  ))}
                </div>
              </div>

              {/* Map placeholder */}
              <div
                className="mt-10 rounded-2xl overflow-hidden relative"
                style={{ height: '180px', background: 'rgba(6,13,31,0.8)', border: '1px solid rgba(212,160,23,0.15)' }}
              >
                <img
                  src="https://images.pexels.com/photos/2693212/pexels-photo-2693212.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Mumbai office"
                  className="w-full h-full object-cover opacity-40"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="glass-gold rounded-xl px-4 py-2 flex items-center gap-2">
                    <MapPin size={14} className="text-amber-400" />
                    <span className="text-white text-xs font-semibold">Mumbai, India</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Form */}
            <div className="lg:col-span-3 reveal-right">
              <div className="glass rounded-3xl p-8 lg:p-10">
                {submitted ? (
                  <div className="flex flex-col items-center justify-center text-center py-16 gap-5">
                    <div className="w-16 h-16 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center animate-pulseBlue">
                      <CheckCircle size={32} className="text-green-400" />
                    </div>
                    <div>
                      <h3 className="text-white font-bold text-xl mb-2">You're on the Trail!</h3>
                      <p className="text-white/50 text-sm max-w-xs">
                        Your request has been received. A TripNoise expert will reach out within 24 hours.
                      </p>
                    </div>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="btn-outline text-sm mt-4"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <>
                    <h2 className="font-display text-white font-bold text-xl mb-2">Plan Your Journey</h2>
                    <p className="text-white/40 text-sm mb-8">Fill in the details and we'll get back to you within 24 hours.</p>

                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-xs font-semibold text-white/40 mb-2 tracking-wider uppercase">Full Name *</label>
                          <input
                            type="text"
                            name="name"
                            value={formState.name}
                            onChange={handleChange}
                            required
                            placeholder="Arjun Mehta"
                            className="input-glow w-full px-4 py-3 rounded-xl text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-white/40 mb-2 tracking-wider uppercase">Email *</label>
                          <input
                            type="email"
                            name="email"
                            value={formState.email}
                            onChange={handleChange}
                            required
                            placeholder="arjun@email.com"
                            className="input-glow w-full px-4 py-3 rounded-xl text-sm"
                          />
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-xs font-semibold text-white/40 mb-2 tracking-wider uppercase">Phone</label>
                          <input
                            type="tel"
                            name="phone"
                            value={formState.phone}
                            onChange={handleChange}
                            placeholder="+91 98765 43210"
                            className="input-glow w-full px-4 py-3 rounded-xl text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-white/40 mb-2 tracking-wider uppercase">Dream Destination</label>
                          <input
                            type="text"
                            name="destination"
                            value={formState.destination}
                            onChange={handleChange}
                            placeholder="Santorini, Maldives..."
                            className="input-glow w-full px-4 py-3 rounded-xl text-sm"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-white/40 mb-2 tracking-wider uppercase">Service Type</label>
                        <select
                          name="service"
                          value={formState.service}
                          onChange={handleChange}
                          className="input-glow w-full px-4 py-3 rounded-xl text-sm"
                          style={{ appearance: 'none' }}
                        >
                          <option>Custom Travel Planning</option>
                          <option>Luxury Tours</option>
                          <option>Adventure Trips</option>
                          <option>Group Tours</option>
                          <option>Corporate Travel</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-white/40 mb-2 tracking-wider uppercase">Tell Us Your Story *</label>
                        <textarea
                          name="message"
                          value={formState.message}
                          onChange={handleChange}
                          required
                          rows={5}
                          placeholder="Share your travel vision, dates, budget, and anything that makes your dream trip unique..."
                          className="input-glow w-full px-4 py-3 rounded-xl text-sm resize-none"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={loading}
                        className={`btn-gold w-full flex items-center justify-center gap-2 text-sm ${loading ? 'opacity-70' : ''}`}
                      >
                        {loading ? (
                          <>
                            <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                            Sending...
                          </>
                        ) : (
                          <>
                            Unleash My Trail
                            <Send size={15} />
                          </>
                        )}
                      </button>

                      <p className="text-center text-white/25 text-xs">
                        We respond within 24 hours. Your information is 100% secure.
                      </p>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
