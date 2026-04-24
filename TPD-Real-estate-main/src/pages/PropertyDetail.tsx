import { MapPin, TrendingUp, Image as ImageIcon, Ruler, Bed, Car, HardHat, Activity, ArrowRight, Calendar } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

export default function PropertyDetail() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow max-w-[1440px] mx-auto px-4 md:px-8 py-12 w-full">
        {/* Hero Title Section */}
        <div className="mb-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-6 pt-16">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="bg-tertiary text-on-tertiary text-[10px] font-bold px-3 py-1 tracking-widest uppercase font-headline border border-outline/30">Off-Market Exclusive</span>
              <span className="text-secondary text-sm flex items-center gap-1 font-body uppercase tracking-wider">
                <MapPin className="w-4 h-4" /> Worli, Mumbai
              </span>
            </div>
            <h1 className="font-headline font-light uppercase tracking-wide text-5xl md:text-7xl text-on-surface mb-4 leading-[1.1]">
              The Oberoi<br/><span className="copper-gradient font-bold">Three Sixty West</span>
            </h1>
            <p className="font-body text-on-surface-variant text-lg max-w-2xl leading-relaxed">
              A rare, high-floor simplex offering unobstructed views of the Arabian Sea and the Bandra-Worli Sea Link. A prime asset for high-net-worth portfolios.
            </p>
          </div>
          <div className="bg-surface border border-outline/30 card-shadow p-6 flex flex-col items-center min-w-[200px] relative">
            <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-primary"></div>
            <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-primary"></div>
            <span className="font-label text-[10px] text-secondary uppercase tracking-[0.2em] mb-2">Intelligence Score</span>
            <div className="text-5xl font-headline font-light text-primary mb-1 mt-2">94<span className="text-2xl text-outline font-medium">/100</span></div>
            <div className="flex items-center gap-1 text-primary text-sm mt-2 font-body">
              <TrendingUp className="w-4 h-4" /> Strong Appreciation
            </div>
          </div>
        </div>

        {/* Main Content & Sidebar Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 relative">
          {/* Left Canvas (Content) */}
          <div className="lg:col-span-8 space-y-20">
            {/* 1. High-Res Gallery (Asymmetric Bento) */}
            <section className="grid grid-cols-2 md:grid-cols-3 gap-4 h-[600px]">
              <div className="col-span-2 row-span-2 overflow-hidden relative group border border-outline/30 card-shadow p-1 bg-surface">
                <img alt="Main Living Area" className="w-full h-full object-cover grayscale opacity-80 transition-all duration-700 group-hover:grayscale-0 group-hover:opacity-100" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDT8bWGnJzzCjV6gGhKag9OHFZp3S7tXqzc3d13naygAVCu74HI01t1gTygQFOZhFRx-R9BA9FkAYRKAsiFYi1hSFVCZ9h_BIxcJ3KXdAa-eVpG6dkjUUmIwVupibPLcGNFJgSHRll_e_vMFpCbGcV87yXB6fRChpBrP6r4iNa1TOcksy0hv4mGlWglCTKclOG2p87uVvb-b9mRX-WxhxDGhB_UH2aU6ORZTs7d27jF0U4i--ZUw6_8Dfuk842YLEZ8eeNOnVQ7PJU" referrerPolicy="no-referrer" />
                <div className="absolute bottom-4 left-4 bg-tertiary px-4 py-2 text-xs font-headline uppercase tracking-widest flex items-center gap-2 border border-outline/30 text-on-tertiary">
                  <ImageIcon className="w-4 h-4 text-primary" /> Double-Height Living
                </div>
              </div>
              <div className="overflow-hidden relative group hidden md:block border border-outline/30 card-shadow p-1 bg-surface">
                <img alt="Kitchen" className="w-full h-full object-cover grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAPICjl7-Iq01VyUDzdmH_M5yMa80QrJH82UTC24LuR0665tahQ5sOgqY750h7cmuhojePGwwBVJk3W6Mh_zF2f8Zpp4cQ4EKb8QDztwxsewUPiFSHxK686eII-8_QsUzuD2quSlRFr6f9Ytm735Qp0jh3KD3aB6zFKLt8_YckOfkzS0ezTb0rfem4WYvY2oblTkFlN9PFjMTguIjwitgytytwaVNY-uBc-NZ-_KW2XSQO2ifnRaZ2PyiqvFNtNusAtqQxfnhjex8k" referrerPolicy="no-referrer" />
              </div>
              <div className="overflow-hidden relative group border border-outline/30 card-shadow p-1 bg-surface">
                <img alt="Master Suite" className="w-full h-full object-cover grayscale opacity-80 transition-all duration-700 group-hover:grayscale-0 group-hover:opacity-100" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC8qsC9OG0TuEKNJThVwGHWPdOZ7HPa6GfNcES9EHoh2LGVcUVIgDBVrKC9kWgohW4JPYg7t_Q9Z2sxXbXmbkXJMLnYOaA9pWqSsh93nq1QJ84HBtSz14WFvcjqz-Nmzbkj_YkBuHhER9ftP3N9y8jm-BJ_zItW1kAmqaa0k88spp3V3a9CJ_VbaRKbZ4Lmq0mKf5svw9VeKcBazymc7RuOX1C3K-9fYrc6Qsed3-CuGzrYrVapeREhK2NJYZ3i2le71oB-NcZ4WWg" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-surface-variant/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button className="bg-tertiary px-6 py-3 font-headline font-semibold text-primary uppercase text-xs tracking-widest flex items-center gap-2 cursor-pointer transition-transform border border-primary hover:bg-primary hover:text-on-primary">
                    <Activity className="w-4 h-4" /> View All 24 Photos
                  </button>
                </div>
              </div>
            </section>

            {/* 2. Price Breakdown & Specs */}
            <section className="bg-surface p-8 md:p-12 relative overflow-hidden card-shadow border border-outline/30">
              <h2 className="font-headline text-3xl font-light uppercase tracking-wide text-on-surface mb-8 relative z-10 border-b border-primary/20 pb-4">Financial Overview</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 relative z-10">
                <div>
                  <div className="text-[10px] font-headline text-secondary uppercase tracking-[0.2em] mb-2">Asking Price</div>
                  <div className="text-5xl font-headline font-light text-primary mb-2">₹125 Cr</div>
                  <div className="text-outline font-body text-sm mb-8">~ $15.1M USD</div>
                  <div className="space-y-4 font-body">
                    <div className="flex justify-between items-center py-3 border-b border-outline/10">
                      <span className="text-on-surface-variant text-sm">Price per Sq.Ft.</span>
                      <span className="font-semibold text-on-surface">₹1,56,250</span>
                    </div>
                    <div className="flex justify-between items-center py-3 border-b border-outline/10">
                      <span className="text-on-surface-variant text-sm">Estimated Registration</span>
                      <span className="font-semibold text-on-surface">₹7.5 Cr <span className="text-outline text-xs block text-right">(6%)</span></span>
                    </div>
                    <div className="flex justify-between items-center py-3 border-b border-outline/10">
                      <span className="text-on-surface-variant text-sm">Maintenance (Monthly)</span>
                      <span className="font-semibold text-on-surface">₹1.2 L</span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col justify-center">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-surface-variant p-6 border border-outline/30 flex flex-col gap-2">
                      <Ruler className="text-primary w-5 h-5 mb-1" />
                      <div className="text-[10px] text-outline uppercase font-headline tracking-[0.2em]">Carpet Area</div>
                      <div className="text-lg font-headline font-bold text-on-tertiary">8,000 sq.ft.</div>
                    </div>
                    <div className="bg-surface-variant p-6 border border-outline/30 flex flex-col gap-2">
                      <Bed className="text-primary w-5 h-5 mb-1" />
                      <div className="text-[10px] text-outline uppercase font-headline tracking-[0.2em]">Configuration</div>
                      <div className="text-lg font-headline font-bold text-on-tertiary">5 Bed + Staff</div>
                    </div>
                    <div className="bg-surface-variant p-6 border border-outline/30 flex flex-col gap-2">
                      <Car className="text-primary w-5 h-5 mb-1" />
                      <div className="text-[10px] text-outline uppercase font-headline tracking-[0.2em]">Parking</div>
                      <div className="text-lg font-headline font-bold text-on-tertiary">6 Slots</div>
                    </div>
                    <div className="bg-surface-variant p-6 border border-outline/30 flex flex-col gap-2">
                      <HardHat className="text-primary w-5 h-5 mb-1" />
                      <div className="text-[10px] text-outline uppercase font-headline tracking-[0.2em]">Status</div>
                      <div className="text-lg font-headline font-bold text-on-tertiary">Ready to Move</div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 3. The Decoder's Take */}
            <section className="bg-tertiary p-8 md:p-12 relative card-shadow border border-primary blueprint-grid-dark">
              <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-primary"></div>
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-primary"></div>
              
              <div className="flex items-center gap-4 mb-8 relative z-10">
                <h2 className="font-headline text-2xl font-light uppercase tracking-widest text-on-tertiary"><span className="font-bold text-primary">The Decoder's</span> Take</h2>
                <div className="h-px bg-outline/30 flex-grow"></div>
              </div>
              
              <p className="font-body text-lg text-outline leading-relaxed mb-10 pl-6 border-l w-[calc(100%-1.5rem)] border-primary relative z-10">
                Three Sixty West represents the apex of Mumbai's luxury real estate market. The premium here is not just for the square footage, but for the curation of neighbors, the unparalleled Ritz-Carlton management, and the scarcity of such large lateral spaces in South Mumbai. 
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
                <div className="bg-surface-variant/80 p-6 border border-outline/30">
                  <div className="flex items-start gap-4 mb-3">
                    <TrendingUp className="text-primary w-5 h-5 mt-1" />
                    <div>
                      <h4 className="font-headline font-semibold uppercase tracking-widest text-xs text-on-tertiary mb-2">Yield Potential</h4>
                      <p className="font-body text-sm text-outline leading-relaxed">Rental yields in this specific tower have historically outperformed the Worli micro-market average by 1.2%, driven by expatriate corporate demand.</p>
                    </div>
                  </div>
                </div>
                <div className="bg-surface-variant/80 p-6 border border-outline/30">
                  <div className="flex items-start gap-4 mb-3">
                    <Activity className="text-primary w-5 h-5 mt-1" />
                    <div>
                      <h4 className="font-headline font-semibold uppercase tracking-widest text-xs text-on-tertiary mb-2">Asset Liquidity</h4>
                      <p className="font-body text-sm text-outline leading-relaxed">While ticket sizes above ₹100 Cr are inherently less liquid, the specific 5-bed configuration with direct sea views holds its value and sells 30% faster than lower-floor units.</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* Right Sidebar (Sticky Contact) */}
          <div className="lg:col-span-4 relative">
            <div className="sticky top-32 bg-surface p-8 card-shadow border border-outline/30 flex flex-col">
              <div className="mb-8 border-b border-outline/10 pb-6">
                <h3 className="font-headline text-xl uppercase tracking-wider font-light text-on-surface mb-2">Interested in this <span className="font-semibold text-primary">asset?</span></h3>
                <p className="font-body text-sm text-outline leading-relaxed">Connect with our dedicated intelligence agent for a private viewing or detailed data pack.</p>
              </div>
              <div className="flex items-center gap-4 mb-8">
                <img alt="Agent" className="w-14 h-14 object-cover border border-outline/30 p-1 grayscale" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAQNzKMmqwlSrVhb3_l2oVkPlyRWsQWKkfLKvu70jxxFLY0_DpNw6LzGHYgZGNYU9L9nwmE2sYcyllK_NhpShRz4gy5NI6_Y_zFFP5huNlJ3c_FaDVLAU07wYf1Hxr9d2qoIFEcg9XvZq-F8pWl-kOYEPIsCI15Uq4APeU3TR6ThX9p5sDKfDV6YCsHlUglR89CpxVyQMXqRVGwNf4wvJIuvUjDs-wwHRaEfCrzNqGMxui4gWQOO175eHSgOv6QIqwusPpa5Hl877E" referrerPolicy="no-referrer" />
                <div>
                  <div className="font-headline font-bold text-on-surface uppercase tracking-wider text-sm mb-1">Vikram Singhania</div>
                  <div className="font-body text-[10px] text-secondary uppercase tracking-[0.2em]">Senior Analyst, Luxury</div>
                </div>
              </div>
              <form className="space-y-6 mb-8">
                <div>
                  <label className="block font-headline text-[10px] text-secondary uppercase tracking-[0.2em] mb-2">Full Name</label>
                  <input className="w-full bg-surface-variant border border-outline/30 px-4 py-3 text-on-tertiary focus:border-primary transition-colors outline-none font-body text-sm" placeholder="John Doe" type="text" />
                </div>
                <div>
                  <label className="block font-headline text-[10px] text-secondary uppercase tracking-[0.2em] mb-2">Email Address</label>
                  <input className="w-full bg-surface-variant border border-outline/30 px-4 py-3 text-on-tertiary focus:border-primary transition-colors outline-none font-body text-sm" placeholder="john@company.com" type="email" />
                </div>
                <div>
                  <label className="block font-headline text-[10px] text-secondary uppercase tracking-[0.2em] mb-2">Intent</label>
                  <select className="w-full bg-surface-variant border border-outline/30 px-4 py-3 text-on-tertiary focus:border-primary transition-colors appearance-none outline-none font-body text-sm cursor-pointer">
                    <option className="bg-surface-variant text-on-tertiary">Book a Private Site Visit</option>
                    <option className="bg-surface-variant text-on-tertiary">Request Financial Data Sheet</option>
                    <option className="bg-surface-variant text-on-tertiary">General Inquiry</option>
                  </select>
                </div>
              </form>
              <div className="space-y-4 mt-auto">
                <button className="w-full bg-primary text-on-primary font-headline uppercase tracking-[0.1em] text-xs font-semibold py-4 hover:bg-primary-fixed-dim transition-all duration-300 flex justify-center items-center gap-2 scale-95 active:scale-100">
                  Request Intelligence Pack <ArrowRight className="w-4 h-4" />
                </button>
                <button className="w-full bg-surface border border-outline/30 text-on-surface font-headline uppercase tracking-[0.1em] text-xs font-semibold py-4 hover:border-outline transition-colors flex justify-center items-center gap-2 scale-95 active:scale-100">
                  <Calendar className="w-4 h-4 text-primary" /> Schedule Viewing
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
