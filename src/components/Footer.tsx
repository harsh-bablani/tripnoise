import { Instagram, Twitter, Linkedin, Youtube, MapPin, Phone, Mail, ArrowUpRight } from 'lucide-react';
import SoundwaveAnimation from './SoundwaveAnimation';

interface FooterProps {
  onNavigate: (page: string) => void;
}

const footerLinks = {
  Explore: [
    { label: 'Destinations', page: 'packages' },
    { label: 'Packages', page: 'packages' },
    { label: 'Services', page: 'services' },
    { label: 'Blog', page: 'blog' },
  ],
  Company: [
    { label: 'About Us', page: 'about' },
    { label: 'Our Team', page: 'about' },
    { label: 'Careers', page: 'about' },
    { label: 'Contact', page: 'contact' },
  ],
};

const socials = [
  { Icon: Instagram, label: 'Instagram', href: '#' },
  { Icon: Twitter, label: 'Twitter', href: '#' },
  { Icon: Linkedin, label: 'LinkedIn', href: '#' },
  { Icon: Youtube, label: 'YouTube', href: '#' },
];

export default function Footer({ onNavigate }: FooterProps) {
  const handleNav = (page: string) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden" style={{ background: '#020510', borderTop: '1px solid rgba(212,160,23,0.1)' }}>
      {/* Glow orb */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-48 orb-gold opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-20 pb-10">
        {/* Top Row */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <button onClick={() => handleNav('home')} className="flex items-center gap-3 mb-6 group">
              <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gradient-to-br from-amber-400/20 to-amber-600/10">
                <img 
                  src="/logo.png" 
                  alt="TripNoise Logo" 
                  className="w-7 h-7 object-contain group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <span className="text-2xl font-black gradient-text-gold">TripNoise</span>
            </button>
            <p className="text-white/50 text-sm leading-relaxed mb-6 max-w-xs">
              We craft journeys that transcend the ordinary — immersive experiences woven with silence, wonder, and story. Every trail is yours to own.
            </p>
            <SoundwaveAnimation />
            <div className="flex items-center gap-3 mt-8">
              {socials.map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-full glass flex items-center justify-center text-white/50 hover:text-amber-400 hover:border-amber-400/30 transition-all duration-300"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h4 className="text-xs font-semibold tracking-[0.25em] uppercase text-amber-400 mb-5">{section}</h4>
              <ul className="space-y-3">
                {links.map(({ label, page }) => (
                  <li key={label}>
                    <button
                      onClick={() => handleNav(page)}
                      className="text-sm text-white/50 hover:text-white transition-colors flex items-center gap-1 group"
                    >
                      {label}
                      <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact Info */}
        <div className="flex flex-wrap gap-6 mb-12 pb-12 border-b border-white/5">
          {[
            { Icon: MapPin, text: 'Mumbai, Maharashtra, India' },
            { Icon: Phone, text: '+91 98765 43210' },
            { Icon: Mail, text: 'hello@tripnoise.com' },
          ].map(({ Icon, text }) => (
            <div key={text} className="flex items-center gap-2 text-white/40 text-sm">
              <Icon size={14} className="text-amber-400/60" />
              {text}
            </div>
          ))}
        </div>

        {/* Bottom Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs">
            &copy; {new Date().getFullYear()} TripNoise. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-white/30 text-xs">
            <button className="hover:text-white/60 transition-colors">Privacy Policy</button>
            <button className="hover:text-white/60 transition-colors">Terms of Service</button>
            <button className="hover:text-white/60 transition-colors">Cookie Policy</button>
          </div>
        </div>
      </div>
    </footer>
  );
}
