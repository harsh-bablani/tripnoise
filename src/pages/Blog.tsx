import { ArrowRight, Clock, User } from 'lucide-react';

interface BlogProps {
  onNavigate: (page: string) => void;
}

const placeholderPosts = [
  { category: 'Adventure', readTime: '8 min read', title: 'The Art of Travelling Light: A Guide to One-Bag Trekking', author: 'Vikram Nair' },
  { category: 'Luxury', readTime: '6 min read', title: 'Why the Maldives Is Still the World\'s Most Romantic Destination', author: 'Priya Sharma' },
  { category: 'Culture', readTime: '10 min read', title: 'Japan\'s Hidden Trails: Beyond the Tourist Beaten Path', author: 'Kai Tanaka' },
  { category: 'Tips', readTime: '5 min read', title: 'Visa Hacks: Getting Multi-Country Access Without the Headache', author: 'Meera Iyer' },
  { category: 'Nature', readTime: '7 min read', title: 'Patagonia at the Edge of the World: A Field Report', author: 'Alex Rivera' },
  { category: 'Adventure', readTime: '9 min read', title: 'Leh Ladakh in Winter: The Road Less Taken', author: 'Vikram Nair' },
];

const gradients = [
  'https://images.pexels.com/photos/3408744/pexels-photo-3408744.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/1320684/pexels-photo-1320684.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/1440476/pexels-photo-1440476.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/1285625/pexels-photo-1285625.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/2440021/pexels-photo-2440021.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/2662116/pexels-photo-2662116.jpeg?auto=compress&cs=tinysrgb&w=600',
];

const colors: Record<string, string> = {
  Adventure: '#22c55e',
  Luxury: '#d4a017',
  Culture: '#00aaff',
  Tips: '#ec4899',
  Nature: '#f59e0b',
};

export default function Blog({ onNavigate }: BlogProps) {
  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[55vh] flex items-end overflow-hidden pt-32 pb-20">
        <div
          className="absolute inset-0 animate-kenBurns"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/1486974/pexels-photo-1486974.jpeg?auto=compress&cs=tinysrgb&w=1920)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="hero-overlay absolute inset-0" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full">
          <p className="section-label mb-4" style={{ animation: 'fadeInUp 0.8s ease 0.2s both' }}>Stories & Insights</p>
          <h1
            className="section-title text-white mb-4"
            style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', animation: 'fadeInUp 0.8s ease 0.35s both' }}
          >
            The TripNoise{' '}
            <span className="gradient-text-gold">Journal</span>
          </h1>
          <p
            className="text-white/60 max-w-xl text-sm leading-relaxed"
            style={{ animation: 'fadeInUp 0.8s ease 0.5s both' }}
          >
            Trails told through words. Insights from the road. Stories that make you pack your bags.
          </p>
        </div>
      </section>

      {/* Coming Soon Banner */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div
            className="glass-gold rounded-2xl px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4"
          >
            <div>
              <p className="text-amber-400 font-bold text-sm mb-1">New Stories Loading</p>
              <p className="text-white/50 text-xs">Our writers are out on the trails right now. Stunning content drops soon.</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex gap-1">
                {[...Array(3)].map((_, i) => (
                  <div
                    key={i}
                    className="w-2 h-2 rounded-full bg-amber-400"
                    style={{ animation: `noiseBar1 1s ease-in-out ${i * 0.3}s infinite` }}
                  />
                ))}
              </div>
              <span className="text-amber-400 text-xs font-semibold">Coming Soon</span>
            </div>
          </div>
        </div>
      </section>

      {/* Grid with placeholders */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="section-label mb-4">Preview</p>
          <h2 className="section-title text-white mb-10">
            What's <span className="gradient-text-blue">Coming</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {placeholderPosts.map((post, i) => (
              <div
                key={i}
                className="card-hover glass rounded-2xl overflow-hidden opacity-75 hover:opacity-100 transition-opacity"
              >
                <div className="relative overflow-hidden" style={{ height: '200px' }}>
                  <img
                    src={gradients[i]}
                    alt={post.title}
                    loading="lazy"
                    className="w-full h-full object-cover img-zoom"
                  />
                  <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(3,7,18,0.8) 0%, rgba(3,7,18,0.3) 100%)' }} />

                  {/* Coming soon badge */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="glass rounded-full px-4 py-1.5">
                      <span className="text-white/70 text-xs font-semibold tracking-widest uppercase">Coming Soon</span>
                    </div>
                  </div>

                  <div className="absolute top-4 left-4">
                    <span
                      className="text-[10px] font-bold px-2 py-1 rounded-full"
                      style={{ background: `${colors[post.category] || '#d4a017'}25`, color: colors[post.category] || '#d4a017', border: `1px solid ${colors[post.category] || '#d4a017'}40` }}
                    >
                      {post.category}
                    </span>
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="text-white/70 font-semibold text-sm leading-snug mb-3 line-clamp-2">{post.title}</h3>
                  <div className="flex items-center gap-4 text-white/30 text-xs">
                    <div className="flex items-center gap-1">
                      <User size={10} />
                      {post.author}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock size={10} />
                      {post.readTime}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Subscribe section */}
      <section className="py-20 relative" style={{ background: 'rgba(6,13,31,0.5)' }}>
        <div className="absolute top-0 left-0 right-0 h-px shimmer-line opacity-30" />
        <div className="max-w-2xl mx-auto px-6 text-center">
          <p className="section-label mb-4">Stay Updated</p>
          <h2 className="section-title text-white mb-5">
            Get Stories First,{' '}
            <span className="gradient-text-gold">Before Anyone</span>
          </h2>
          <p className="text-white/50 text-sm leading-relaxed mb-8">
            Subscribe to the TripNoise journal. No spam, just breathtaking stories from the trail.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="your@email.com"
              className="input-glow flex-1 px-4 py-3 rounded-xl text-sm"
            />
            <button className="btn-gold text-sm flex items-center gap-2 whitespace-nowrap">
              Subscribe <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
