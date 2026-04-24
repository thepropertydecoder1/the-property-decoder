import { MapPin, List, Map, TrendingDown, Ruler, Key, ArrowRight, ChevronLeft, ChevronRight, Activity } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { useNavigate } from 'react-router-dom';

export default function Listings() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow flex flex-col md:flex-row max-w-[1440px] mx-auto w-full px-4 md:px-8 py-8 gap-12">
        {/* Sidebar Filters */}
        <aside className="w-full md:w-80 flex-shrink-0 flex flex-col gap-8">
          <div className="bg-surface border border-outline/30 p-6 card-shadow">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-headline text-xl font-light tracking-wide text-primary uppercase">Filters</h2>
              <button className="text-secondary font-label text-xs tracking-wider uppercase hover:text-primary transition-colors">Reset</button>
            </div>
            
            {/* Location */}
            <div className="mb-8">
              <label className="block font-label text-sm font-medium text-on-surface-variant mb-2">Locality</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-outline w-5 h-5" />
                <input className="w-full bg-surface-container-lowest border-none rounded-lg pl-10 pr-4 py-3 text-sm focus:ring-1 focus:ring-primary shadow-sm outline-none" placeholder="Search areas in Mumbai" type="text" />
              </div>
            </div>
            
            {/* Price Range */}
            <div className="mb-8">
              <label className="block font-label text-sm font-medium text-on-surface-variant mb-4">Price Range</label>
              <div className="flex items-center gap-4">
                <div className="flex-1 bg-surface-container-lowest rounded-lg p-2 shadow-sm text-center">
                  <span className="block text-xs text-outline mb-1">Min</span>
                  <span className="font-body text-sm text-primary font-medium">₹2 Cr</span>
                </div>
                <span className="text-outline">-</span>
                <div className="flex-1 bg-surface-container-lowest rounded-lg p-2 shadow-sm text-center">
                  <span className="block text-xs text-outline mb-1">Max</span>
                  <span className="font-body text-sm text-primary font-medium">₹15 Cr+</span>
                </div>
              </div>
              <div className="mt-4 h-1 bg-surface-variant rounded-full relative">
                <div className="absolute left-1/4 right-1/4 h-full bg-primary rounded-full"></div>
                <div className="absolute left-1/4 top-1/2 -translate-y-1/2 w-4 h-4 bg-primary rounded-full shadow-md border-2 border-surface-container-lowest cursor-pointer"></div>
                <div className="absolute right-1/4 top-1/2 -translate-y-1/2 w-4 h-4 bg-primary rounded-full shadow-md border-2 border-surface-container-lowest cursor-pointer"></div>
              </div>
            </div>
            
            {/* BHK Configuration */}
            <div className="mb-8">
              <label className="block font-label text-sm font-medium text-on-surface-variant mb-3">BHK</label>
              <div className="flex flex-wrap gap-2">
                <button className="px-4 py-2 bg-surface-container-lowest rounded-full text-sm text-on-surface font-medium hover:bg-surface-variant transition-colors border border-outline-variant/20">1 BHK</button>
                <button className="px-4 py-2 bg-primary text-on-primary rounded-full text-sm font-medium shadow-sm">2 BHK</button>
                <button className="px-4 py-2 bg-primary text-on-primary rounded-full text-sm font-medium shadow-sm">3 BHK</button>
                <button className="px-4 py-2 bg-surface-container-lowest rounded-full text-sm text-on-surface font-medium hover:bg-surface-variant transition-colors border border-outline-variant/20">4+ BHK</button>
              </div>
            </div>
            
            {/* Possession Status */}
            <div>
              <label className="block font-label text-sm font-medium text-on-surface-variant mb-3">Possession Status</label>
              <div className="flex flex-col gap-3">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input className="form-checkbox h-5 w-5 text-primary rounded border-outline-variant focus:ring-primary bg-surface-container-lowest" type="checkbox" />
                  <span className="text-sm font-body text-on-surface">Ready to Move</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input defaultChecked className="form-checkbox h-5 w-5 text-primary rounded border-outline-variant focus:ring-primary bg-surface-container-lowest" type="checkbox" />
                  <span className="text-sm font-body text-on-surface">Under Construction</span>
                </label>
              </div>
            </div>
          </div>
          
          <button className="w-full bg-primary text-on-primary py-4 rounded-full font-label font-medium hover:opacity-90 transition-opacity scale-95 active:scale-100">
            Apply Filters
          </button>
        </aside>

        {/* Listings Area */}
        <div className="flex-1 flex flex-col">
          {/* Header & Controls */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
            <div>
              <h1 className="font-headline text-3xl font-extrabold text-primary mb-1">Mumbai Projects</h1>
              <p className="font-body text-on-surface-variant">Showing 142 analytical insights</p>
            </div>
            <div className="flex items-center gap-4 bg-surface-container-low p-1 rounded-xl">
              <button className="flex items-center gap-2 px-4 py-2 bg-surface-container-lowest text-primary rounded-lg shadow-sm font-label text-sm font-medium">
                <List className="w-5 h-5" />
                List
              </button>
              <button className="flex items-center gap-2 px-4 py-2 text-on-surface-variant hover:text-primary rounded-lg font-label text-sm font-medium transition-colors">
                <Map className="w-5 h-5" />
                Map
              </button>
            </div>
          </div>

          {/* Property Cards Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
            {/* Card 1 */}
            <article className="bg-surface overflow-hidden flex flex-col group card-shadow border border-outline/30 transition-all duration-300">
              <div className="relative h-64 w-full bg-surface-variant overflow-hidden cursor-pointer p-2" onClick={() => navigate('/property/oberoi')}>
                <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-primary z-20"></div>
                <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-primary z-20"></div>
                <img alt="Modern luxury apartment exterior at twilight" className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDRNoBhtstB6-XE34ojNQxbt_gcMS74anDGVvaJCLghAiFnzR2Nv_I_IT7Tni2F8Y2h52VqAmReZHm2NjJaqNPRXSR4Q2WyPVGBJMKrveTgObZMk448Yd1LANayTSMefB0XrxWFLFK6hUjfNciQaQ8FPAY3otMgjJTpX10aXMi8A7hNy0GLtBSfRrsGYXZubt2wnYVDY-NYOsSJkDbkNZh9Oq3m3yFiKVZPx_p-Rkz2kVhK6ILOFbhYxLC_jqvBaApZyPrHKQB_ll8" referrerPolicy="no-referrer" />
                <div className="absolute top-4 left-4 bg-surface px-3 py-1 flex items-center gap-1.5 border border-outline/30 z-20">
                  <Activity className="text-primary w-4 h-4" />
                  <span className="font-label text-xs uppercase tracking-wider font-bold text-primary">Score: 92/100</span>
                </div>
                <div className="absolute bottom-4 right-4 bg-tertiary text-on-tertiary px-3 py-1 text-[10px] font-label font-bold uppercase tracking-[0.2em] z-20">
                  RERA Approved
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-headline text-xl uppercase tracking-wider font-semibold text-on-surface mb-1 cursor-pointer hover:text-primary transition-colors" onClick={() => navigate('/property/oberoi')}>Lodha Altamount</h3>
                    <p className="font-body text-xs uppercase tracking-widest text-secondary flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      Altamount Road
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-headline text-3xl font-light text-primary">₹14.5 Cr</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-surface-container-lowest p-3 rounded-lg flex items-center gap-3">
                    <Ruler className="text-secondary w-5 h-5" />
                    <div>
                      <p className="font-label text-xs text-outline mb-0.5">Carpet Area</p>
                      <p className="font-body text-sm font-semibold text-primary">1,850 - 2,400 sqft</p>
                    </div>
                  </div>
                  <div className="bg-surface-container-lowest p-3 rounded-lg flex items-center gap-3">
                    <Key className="text-secondary w-5 h-5" />
                    <div>
                      <p className="font-label text-xs text-outline mb-0.5">Possession</p>
                      <p className="font-body text-sm font-semibold text-primary">Ready to Move</p>
                    </div>
                  </div>
                </div>
                <div className="mt-auto pt-4 border-t border-surface-variant/50 flex justify-between items-center">
                  <p className="font-label text-xs text-on-surface-variant">RERA ID: P51900001339</p>
                  <button onClick={() => navigate('/property/oberoi')} className="text-primary font-label text-sm font-bold flex items-center gap-1 hover:opacity-80 transition-opacity">
                    View Intelligence <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </article>

            {/* Card 2 */}
            <article className="bg-surface overflow-hidden flex flex-col group card-shadow border border-outline/30 transition-all duration-300">
               <div className="relative h-64 w-full bg-surface-variant overflow-hidden cursor-pointer p-2" onClick={() => navigate('/property/oberoi')}>
                <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-primary z-20"></div>
                <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-primary z-20"></div>
                <img alt="Elegant interior of a luxury apartment" className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD0vJrf25m5CSDphFLsvSq5Qlu5NS_8gZFjiJ25TtjxxpzQUw2xfyj2vYuM4YTKkNM0wvzZG-uEM53PrGMOdwnY7FSyiwZh2fcWE1uH9joRXU1zzUo8uEqGF9kahzD6ncZxHeZe4z3Lgn8Fc1q5n-9cEZm02o6e7DQqARI-vdZ3lFZKi3Umxzw1sfLHr8y0aWMQHldLYSRsE0KugmsjoaAwAJ-lUu2aAFNO78nOIKU6s7gZMiIHH_1i-U96DWzklHRs3Ntc38KxH0k" referrerPolicy="no-referrer" />
                <div className="absolute top-4 left-4 bg-surface px-3 py-1 flex items-center gap-1.5 border border-outline/30 z-20">
                  <TrendingDown className="text-primary w-4 h-4" />
                  <span className="font-label text-xs uppercase tracking-wider font-bold text-primary">Score: 88/100</span>
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-headline text-xl uppercase tracking-wider font-semibold text-on-surface mb-1 cursor-pointer hover:text-primary transition-colors" onClick={() => navigate('/property/oberoi')}>Rustomjee Crown</h3>
                    <p className="font-body text-xs uppercase tracking-widest text-secondary flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      Prabhadevi
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-headline text-3xl font-light text-primary">₹8.2 Cr</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-surface-container-lowest p-3 rounded-lg flex items-center gap-3">
                     <Ruler className="text-secondary w-5 h-5" />
                    <div>
                      <p className="font-label text-xs text-outline mb-0.5">Carpet Area</p>
                      <p className="font-body text-sm font-semibold text-primary">1,200 - 1,650 sqft</p>
                    </div>
                  </div>
                  <div className="bg-surface-container-lowest p-3 rounded-lg flex items-center gap-3">
                    <Activity className="text-secondary w-5 h-5" />
                    <div>
                      <p className="font-label text-xs text-outline mb-0.5">Possession</p>
                      <p className="font-body text-sm font-semibold text-primary">Dec 2025</p>
                    </div>
                  </div>
                </div>
                <div className="mt-auto pt-4 border-t border-surface-variant/50 flex justify-between items-center">
                  <p className="font-label text-xs text-on-surface-variant">RERA ID: P51900003268</p>
                   <button onClick={() => navigate('/property/oberoi')} className="text-primary font-label text-sm font-bold flex items-center gap-1 hover:opacity-80 transition-opacity">
                    View Intelligence <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </article>
          </div>

          {/* Pagination */}
          <div className="mt-12 flex justify-center items-center gap-2">
            <button className="w-10 h-10 flex items-center justify-center rounded-full border border-surface-variant text-on-surface-variant hover:bg-surface-container-low transition-colors">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button className="w-10 h-10 flex items-center justify-center rounded-full bg-primary text-on-primary font-label text-sm font-medium">1</button>
            <button className="w-10 h-10 flex items-center justify-center rounded-full border border-surface-variant text-on-surface hover:bg-surface-container-low transition-colors font-label text-sm font-medium">2</button>
            <button className="w-10 h-10 flex items-center justify-center rounded-full border border-surface-variant text-on-surface hover:bg-surface-container-low transition-colors font-label text-sm font-medium">3</button>
            <span className="text-on-surface-variant px-2">...</span>
            <button className="w-10 h-10 flex items-center justify-center rounded-full border border-surface-variant text-on-surface-variant hover:bg-surface-container-low transition-colors">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
