import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-300" style={{
        background: 'rgba(10, 10, 10, 0.85)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.06)'
      }}>
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-white text-lg" style={{
              background: 'linear-gradient(135deg, #2E5090, #00D9FF)'
            }}>
              R
            </div>
            <span className="text-2xl font-bold text-white">რემოტ</span>
          </div>
          <div className="hidden md:flex items-center gap-10">
            <a href="#home" className="text-white/70 hover:text-white transition-colors text-sm font-medium">Home</a>
            <a href="#product" className="text-white/70 hover:text-white transition-colors text-sm font-medium">Product</a>
            <a href="#features" className="text-white/70 hover:text-white transition-colors text-sm font-medium">Features</a>
            <a href="#reviews" className="text-white/70 hover:text-white transition-colors text-sm font-medium">Reviews</a>
          </div>
          <Link href="/checkout">
            <button className="px-6 py-3 rounded-xl text-sm font-semibold text-white hover:scale-105 hover:shadow-2xl transition-all" style={{
              background: 'linear-gradient(135deg, #2E5090, #00D9FF)'
            }}>
              Shop Now
            </button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center overflow-hidden pt-20" style={{
        background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 50%, #16213e 100%)'
      }}>
        {/* Animated background orbs */}
        <div className="absolute top-20 right-10 w-96 h-96 rounded-full opacity-20 blur-3xl animate-pulse-slow" style={{
          background: '#2E5090'
        }} />
        <div className="absolute bottom-20 left-10 w-80 h-80 rounded-full opacity-15 blur-3xl animate-pulse-slow" style={{
          background: '#00D9FF',
          animationDelay: '1.5s'
        }} />
        <div className="absolute top-1/2 left-1/3 w-64 h-64 rounded-full opacity-10 blur-2xl animate-pulse-slow" style={{
          background: '#FF6B35',
          animationDelay: '3s'
        }} />

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center py-20">
          <div className="animate-fade-in-left">
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium mb-8 animate-scale-in" style={{
              background: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              color: '#fff'
            }}>
              ⭐ 10,000+ Happy Customers
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold text-white leading-tight mb-6 animate-fade-in-up delay-200">
              Control Everything, <span style={{color: '#00D9FF'}}>Effortlessly</span>
            </h1>
            <p className="text-xl text-white/70 mb-10 leading-relaxed animate-fade-in-up delay-400">
              Experience seamless smart home control with რემოტ. One intuitive device connects to everything you own, putting complete control at your fingertips.
            </p>
            <div className="flex gap-5 flex-wrap animate-fade-in-up delay-600">
              <Link href="/checkout">
                <button className="px-9 py-4 rounded-xl font-semibold text-white text-lg transition-all hover:scale-105 hover:shadow-2xl" style={{
                  background: 'linear-gradient(135deg, #2E5090, #00D9FF)'
                }}>
                  Shop Now
                </button>
              </Link>
              <a href="#product">
                <button className="px-9 py-4 rounded-xl font-semibold text-white/90 border-2 border-white/30 hover:bg-white/10 transition-all">
                  Learn More
                </button>
              </a>
            </div>
          </div>
          <div className="relative animate-fade-in-right delay-300">
            <div className="relative img-hover-scale">
              <img src="/product-1.jpeg" alt="રემოટ Smart Universal Remote" className="w-full rounded-3xl shadow-2xl" />
              <div className="absolute inset-0 rounded-3xl" style={{
                background: 'linear-gradient(to bottom, transparent 60%, rgba(0, 217, 255, 0.2))'
              }} />
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24" style={{background: '#0a0a0a'}}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20 animate-fade-in-up">
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
              Simple. Smart. <span style={{color: '#00D9FF'}}>Seamless.</span>
            </h2>
            <p className="text-white/60 text-lg max-w-2xl mx-auto">
              Get started with რემოટ in three easy steps and transform your home
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              {step: '01', title: 'Connect', desc: 'Pair რემოટ with your devices in seconds using our smart auto-detection', icon: '🔗'},
              {step: '02', title: 'Customize', desc: 'Set up your preferences and let it learn your daily routines', icon: '⚙️'},
              {step: '03', title: 'Control', desc: 'Enjoy effortless control of your entire smart home from one device', icon: '🎮'}
            ].map((item, i) => (
              <div key={i} className={`relative p-8 rounded-3xl card-elevated hover:scale-[1.02] transition-all duration-300 group animate-fade-in-up delay-${(i + 2) * 100}`} style={{
                background: 'rgba(255, 255, 255, 0.04)',
                border: '1px solid rgba(255, 255, 255, 0.08)'
              }}>
                <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{
                  background: 'linear-gradient(135deg, rgba(46, 80, 144, 0.1), rgba(0, 217, 255, 0.05))'
                }} />
                <div className="relative z-10">
                  <div className="text-6xl mb-4 animate-float">{item.icon}</div>
                  <div className="text-5xl font-bold mb-4" style={{color: '#00D9FF', opacity: 0.3}}>{item.step}</div>
                  <h3 className="text-white font-bold text-2xl mb-3">{item.title}</h3>
                  <p className="text-white/60 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Showcase Section */}
      <section id="product" className="py-24" style={{background: 'linear-gradient(180deg, #0a0a0a 0%, #0f0f1a 100%)'}}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Image Gallery */}
            <div className="space-y-4 animate-fade-in-left">
              <div className="rounded-3xl overflow-hidden aspect-square relative group img-hover-scale">
                <img src="/product-1.jpeg" alt="რემოტ Main View" className="w-full h-full object-cover" />
                <div className="absolute inset-0" style={{
                  background: 'linear-gradient(to top, rgba(0, 0, 0, 0.3), transparent)'
                }} />
              </div>
              <div className="grid grid-cols-3 gap-4">
                {['/product-2.jpeg', '/product-3.jpeg', '/product-4.jpeg'].map((src, i) => (
                  <div key={i} className="rounded-2xl overflow-hidden aspect-square cursor-pointer hover:ring-2 hover:ring-white/50 transition-all img-hover-scale">
                    <img src={src} alt={`რემოტ View ${i + 2}`} className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            </div>

            {/* Product Details */}
            <div className="text-white space-y-8 animate-fade-in-right">
              <div className="flex items-center gap-2">
                {['★', '★', '★', '★', '★'].map((star, i) => (
                  <span key={i} className="text-yellow-400 text-2xl">{star}</span>
                ))}
                <span className="text-white/50 text-sm ml-3">4.9 (2,847 reviews)</span>
              </div>
              
              <h2 className="text-4xl lg:text-5xl font-bold">
                რემოტ Smart Universal Remote
              </h2>
              
              <p className="text-white/70 text-lg leading-relaxed">
                Designed for modern homes, რემოტ connects to all your devices—TVs, lights, ACs, and more—through one sleek, intuitive interface. Its intelligent learning algorithm remembers your preferences and routines, making daily control automatic and effortless. Experience reliability you can trust with our 2-year warranty and 24/7 customer support.
              </p>

              <div className="flex items-baseline gap-5">
                <span className="text-5xl font-bold" style={{color: '#00D9FF'}}>₹2,999</span>
                <span className="text-white/40 line-through text-2xl">₹3,999</span>
                <span className="px-4 py-2 rounded-full text-sm font-bold" style={{
                  background: 'rgba(34, 197, 94, 0.2)',
                  color: '#22c55e'
                }}>
                  Save 25%
                </span>
              </div>

              {/* Key Features */}
              <div className="space-y-4">
                {[
                  'Connect to 500+ device brands instantly',
                  'Zero-lag response with advanced wireless tech',
                  'Intelligent learning adapts to your routines',
                  '2-year warranty + 24/7 customer support'
                ].map((feature, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0" style={{
                      background: 'linear-gradient(135deg, #2E5090, #00D9FF)'
                    }}>
                      <span className="text-white text-xs">✓</span>
                    </div>
                    <span className="text-white/80 text-lg">{feature}</span>
                  </div>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="flex gap-5 pt-4">
                <Link href="/checkout" className="flex-1">
                  <button className="w-full py-5 rounded-xl font-bold text-white text-lg hover:scale-105 hover:shadow-2xl transition-all" style={{
                    background: 'linear-gradient(135deg, #2E5090, #00D9FF)'
                  }}>
                    Buy Now — ₹2,999
                  </button>
                </Link>
                <button className="px-8 py-5 rounded-xl font-semibold border-2 border-white/20 text-white hover:bg-white/10 transition-all text-2xl">
                  🛒
                </button>
              </div>

              {/* Trust Signals */}
              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/10">
                {[
                  ['🚚', 'Free Delivery'],
                  ['↩️', '7-Day Returns'],
                  ['🔒', 'Secure Payment']
                ].map(([icon, text], i) => (
                  <div key={i} className="text-center">
                    <div className="text-3xl mb-2">{icon}</div>
                    <div className="text-white/50 text-sm">{text}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Benefits Section */}
      <section id="features" className="py-24" style={{background: '#0a0a0a'}}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20 animate-fade-in-up">
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-5">
              Why Choose <span style={{color: '#00D9FF'}}>რემოტ</span>
            </h2>
            <p className="text-white/50 text-xl max-w-2xl mx-auto">
              Built for people who demand the best in smart home technology
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {icon: '🔗', title: 'Seamless Connectivity', description: 'Connect to 500+ device brands and control your entire smart home from a single, intuitive remote.'},
              {icon: '⚡', title: 'Lightning-Fast Response', description: 'Experience zero-lag control with our advanced wireless technology that responds instantly to every command.'},
              {icon: '🧠', title: 'Intelligent Learning', description: 'Learns your daily routines and automates your preferences, making control truly effortless over time.'},
              {icon: '🛡️', title: 'Bank-Level Security', description: 'Your data is encrypted and protected with military-grade security, keeping your smart home safe always.'}
            ].map((benefit, i) => (
              <div key={i} className={`group p-8 rounded-3xl hover:scale-[1.03] transition-all duration-300 card-elevated animate-fade-in-up delay-${(i + 2) * 100}`} style={{
                background: 'rgba(255, 255, 255, 0.04)',
                border: '1px solid rgba(255, 255, 255, 0.08)'
              }}>
                <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{
                  background: 'linear-gradient(135deg, rgba(46, 80, 144, 0.15), rgba(0, 217, 255, 0.08))'
                }} />
                <div className="relative z-10">
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-6 animate-float" style={{
                    background: 'linear-gradient(135deg, rgba(46, 80, 144, 0.3), rgba(0, 217, 255, 0.3))'
                  }}>
                    {benefit.icon}
                  </div>
                  <h3 className="text-white font-bold text-xl mb-4">{benefit.title}</h3>
                  <p className="text-white/60 leading-relaxed">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof / Testimonials */}
      <section id="reviews" className="py-24 overflow-hidden" style={{background: 'linear-gradient(180deg, #0a0a0a 0%, #050505 100%)'}}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20 animate-fade-in-up">
            <div className="text-6xl font-bold text-white mb-3">4.9 ★</div>
            <div className="text-white/50 text-lg">From 10,000+ verified buyers across India</div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {quote: 'რემოტ completely transformed how I manage my home. Everything is so simple now—no more juggling multiple remotes!', name: 'Priya', location: 'Mumbai', rating: 5},
              {quote: 'The learning feature is incredible. After a week, it knows exactly what I want to do at different times of the day.', name: 'Rahul', location: 'Delhi', rating: 5},
              {quote: 'Finally, a remote that actually works reliably. Customer support was amazing when I had questions. Highly recommend!', name: 'Anita', location: 'Ahmedabad', rating: 5}
            ].map((testimonial, i) => (
              <div key={i} className={`p-8 rounded-3xl card-elevated hover:scale-[1.02] transition-all duration-300 animate-fade-in-up delay-${(i + 2) * 100}`} style={{
                background: 'rgba(255, 255, 255, 0.04)',
                border: '1px solid rgba(255, 255, 255, 0.08)'
              }}>
                <div className="flex mb-5">
                  {Array(5).fill('★').map((star, j) => (
                    <span key={j} className="text-yellow-400 text-xl">{star}</span>
                  ))}
                </div>
                <p className="text-white/80 mb-8 leading-relaxed italic text-lg">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-white text-lg" style={{
                    background: 'linear-gradient(135deg, #2E5090, #00D9FF)'
                  }}>
                    {testimonial.name[0]}
                  </div>
                  <div>
                    <div className="text-white font-semibold">{testimonial.name}</div>
                    <div className="text-white/40 text-sm">{testimonial.location} · Verified Buyer ✓</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-24" style={{background: 'linear-gradient(135deg, #2E5090 0%, #00D9FF 100%)'}}>
        <div className="max-w-4xl mx-auto px-6 text-center animate-fade-in-up">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Ready to Transform Your Home?
          </h2>
          <p className="text-white/90 text-xl mb-10 leading-relaxed">
            Join 10,000+ happy customers who've made the switch to effortless smart home control
          </p>
          <Link href="/checkout">
            <button className="px-12 py-5 rounded-xl font-bold text-lg transition-all hover:scale-105 hover:shadow-2xl inline-flex items-center gap-3" style={{
              background: 'white',
              color: '#2E5090'
            }}>
              Get Your რემოტ Now
              <span className="text-2xl">→</span>
            </button>
          </Link>
          <div className="mt-8 text-white/70 text-sm">
            🎉 Limited time offer: Save 25% today!
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 border-t border-white/10" style={{background: '#050505'}}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-10 mb-10">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-white text-lg" style={{
                  background: 'linear-gradient(135deg, #2E5090, #00D9FF)'
                }}>
                  R
                </div>
                <span className="text-3xl font-bold text-white">რემოტ</span>
              </div>
              <p className="text-white/50 max-w-md leading-relaxed">
                რემოტ simplifies smart home living by making technology intuitive, reliable, and effortless for every household.
              </p>
            </div>
            <div className="flex gap-10 text-sm text-white/50">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Shipping Policy</a>
              <a href="#" className="hover:text-white transition-colors">Contact Us</a>
            </div>
          </div>
          <div className="pt-8 border-t border-white/5 text-center text-white/30 text-sm">
            © {new Date().getFullYear()} რემოტ. All rights reserved. Made with ❤️ in India.
          </div>
        </div>
      </footer>
    </main>
  )
}