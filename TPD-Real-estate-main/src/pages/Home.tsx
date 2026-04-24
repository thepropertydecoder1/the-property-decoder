import { MapPin, Building, Search, TrendingUp } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative pt-32 pb-32 md:pb-48 px-4 md:px-8 overflow-hidden bg-surface-variant text-on-tertiary flex flex-col items-center justify-center min-h-[80vh] md:min-h-[921px] blueprint-grid-dark">
          {/* Asymmetric Background Elements */}
          <div className="absolute top-0 left-12 w-px h-full bg-outline/20"></div>
          <div className="absolute top-1/4 left-0 w-full h-px bg-outline/20"></div>
          
          <div className="max-w-[1440px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-16 relative z-10">
            <div className="lg:col-span-7 flex flex-col justify-center space-y-10">
              <div className="space-y-4">
                <span className="font-label text-xs uppercase tracking-[0.2em] text-secondary font-bold">Mumbai Real Estate Intelligence</span>
                <h1 className="font-headline text-5xl md:text-7xl font-light text-on-tertiary leading-[1.1] tracking-wide uppercase">
                  <span className="font-semibold">Find.</span> Decode.<br/>
                  <span className="copper-gradient font-bold">Invest.</span>
                </h1>
              </div>
              
              <p className="font-body text-xl text-secondary max-w-2xl leading-relaxed">
                Data-driven insights, zero brokerage, and expert legal consultation for premium properties in Mumbai. The high-end analytical atelier for modern real estate.
              </p>
              
              {/* Hero Search */}
              <div className="bg-tertiary border border-outline/30 p-4 max-w-3xl flex flex-col md:flex-row gap-4 relative overflow-hidden group">
                <div className="flex-1 relative">
                  <label className="block font-label text-xs uppercase tracking-wider text-outline mb-1 px-4">Location</label>
                  <div className="flex items-center px-4 py-2 border border-transparent group-hover:border-outline/50 transition-colors">
                    <MapPin className="text-primary mr-2 w-5 h-5" />
                    <input className="w-full bg-transparent border-none focus:ring-0 p-0 font-body text-on-tertiary placeholder:text-outline text-lg outline-none" placeholder="e.g., Bandra West, Worli" type="text"/>
                  </div>
                </div>
                
                <div className="flex-1 relative border-l border-outline/30 hidden md:block pl-4">
                  <label className="block font-label text-xs uppercase tracking-wider text-outline mb-1 px-4">Property Type</label>
                  <div className="flex items-center px-4 py-2 border border-transparent group-hover:border-outline/50 transition-colors">
                    <Building className="text-primary mr-2 w-5 h-5" />
                    <select className="w-full bg-transparent border-none focus:ring-0 p-0 font-body text-on-tertiary text-lg cursor-pointer appearance-none outline-none">
                      <option className="bg-surface-variant text-on-tertiary">Luxury Apartments</option>
                      <option className="bg-surface-variant text-on-tertiary">Villas</option>
                      <option className="bg-surface-variant text-on-tertiary">Penthouses</option>
                    </select>
                  </div>
                </div>
                
                <button onClick={() => navigate('/listings')} className="bg-primary text-on-primary px-8 py-4 font-headline uppercase tracking-[0.1em] text-xs font-semibold hover:bg-primary-fixed-dim transition-all duration-300 flex items-center justify-center gap-2 whitespace-nowrap h-full self-end md:self-auto scale-95 active:scale-100">
                  <Search className="w-5 h-5" />
                  ANALYZE
                </button>
              </div>
            </div>
            
            <div className="lg:col-span-5 relative hidden lg:block">
              {/* Architectural Image */}
              <div className="relative w-full aspect-[4/5] bg-surface-container border border-outline/30 cursor-pointer group p-3" onClick={() => navigate('/property/oberoi')}>
                <img alt="Luxury property exterior" className="object-cover w-full h-full grayscale group-hover:grayscale-0 transition-all duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAoQFtFEx7O-Mzf7rZ49uCQf3usOkFnDn5UVDXA9iRyH2Zc1PL0lvi7EeSSxeFiGzfT2dj1GvTXmtPpXtd3CsyXMS5zk0OTrOW5Jvm7CrAjptfHEfbqUs0sKJVtHYLaVB8UEU2aCt9Uk2INi_3gytQAvcICUXMFPam40f2QZSZHi4JgeEmmuLPjqhPnMzfHrJi6Kvst1ciUq8T-WC7NTQUEH-dkDtKBXT_XW6A_0D7T4GAnbktYQ5vxcZwxNUq1KrCpcp4M3kvJPk8" crossOrigin="anonymous" referrerPolicy="no-referrer" />
                
                {/* Copper Frame Lines */}
                <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-primary"></div>
                <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-primary"></div>
                
                {/* Data Chip Overlays */}
                <div className="absolute top-8 left-[-20px] bg-surface px-6 py-4 border border-outline-variant card-shadow flex flex-col gap-1 z-20">
                  <span className="font-label text-xs uppercase text-secondary font-bold tracking-wider">Market Trend</span>
                  <div className="flex items-center gap-2">
                    <span className="font-headline text-2xl font-bold text-primary">+4.2%</span>
                    <TrendingUp className="text-primary w-5 h-5" />
                  </div>
                </div>
                
                <div className="absolute bottom-8 right-[-20px] bg-tertiary px-6 py-4 border border-primary flex flex-col gap-1 z-20">
                  <span className="font-label text-[10px] uppercase text-outline font-bold tracking-[0.2em]">Decoder Score</span>
                  <div className="flex items-end gap-1">
                    <span className="font-headline text-3xl font-light text-on-tertiary">9.4</span>
                    <span className="font-body text-sm text-outline pb-1">/10</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Media Coverage */}
        <section className="py-12 bg-surface border-y border-outline/30 hidden md:block">
          <div className="max-w-[1440px] mx-auto px-8 flex flex-col md:flex-row items-center justify-between gap-8 opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500">
            <span className="font-label text-sm uppercase tracking-widest text-secondary font-semibold">Featured Intelligence</span>
            <div className="flex items-center gap-16 font-headline font-semibold text-2xl text-on-surface">
              <span className="tracking-widest">CNBC</span>
              <span className="tracking-widest">Yahoo! Finance</span>
              <span className="tracking-widest">Bloomberg</span>
              <span className="tracking-widest">Mint</span>
            </div>
          </div>
        </section>

        {/* Portals to Other Pages */}
        <section className="py-24 px-4 md:px-8 bg-background relative z-10">
          <div className="max-w-[1440px] mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
              <div>
                <h2 className="font-headline text-3xl md:text-5xl font-light text-on-surface tracking-wide uppercase">
                  Discover Our <span className="font-semibold text-primary">Intelligence</span>
                </h2>
                <p className="font-body text-secondary mt-4 max-w-xl">
                  Access deep market analytics, explore ultra-luxury off-market properties, and consult with our world-class decoders.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Listings Portal */}
              <div 
                onClick={() => navigate('/listings')}
                className="bg-surface border border-outline/30 card-shadow p-8 flex flex-col group cursor-pointer hover:border-primary transition-all duration-300 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-transparent group-hover:border-primary transition-all duration-300"></div>
                <div className="mb-6 bg-surface-variant p-4 w-fit border border-outline/30 group-hover:bg-primary transition-colors duration-300">
                  <Building className="w-8 h-8 text-on-tertiary" />
                </div>
                <h3 className="font-headline text-xl uppercase tracking-widest font-semibold text-on-surface mb-3">Market Listings</h3>
                <p className="font-body text-outline mb-8 leading-relaxed">Filter and analyze premium residential assets across South Mumbai's most exclusive micro-markets.</p>
                <div className="mt-auto flex items-center gap-2 text-primary font-headline text-xs font-bold uppercase tracking-[0.2em] group-hover:tracking-[0.3em] transition-all duration-300">
                  Explore Hub <span className="text-xl leading-none">&rarr;</span>
                </div>
              </div>

              {/* Detail Portal */}
              <div 
                onClick={() => navigate('/property/oberoi')}
                className="bg-surface border border-outline/30 card-shadow p-8 flex flex-col group cursor-pointer hover:border-primary transition-all duration-300 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-transparent group-hover:border-primary transition-all duration-300"></div>
                <div className="mb-6 bg-surface-variant p-4 w-fit border border-outline/30 group-hover:bg-primary transition-colors duration-300">
                  <TrendingUp className="w-8 h-8 text-on-tertiary" />
                </div>
                <h3 className="font-headline text-xl uppercase tracking-widest font-semibold text-on-surface mb-3">Asset Analysis</h3>
                <p className="font-body text-outline mb-8 leading-relaxed">Deep-dive into a comprehensive financial and spatial analysis of The Oberoi Three Sixty West, a prime signature asset.</p>
                <div className="mt-auto flex items-center gap-2 text-primary font-headline text-xs font-bold uppercase tracking-[0.2em] group-hover:tracking-[0.3em] transition-all duration-300">
                  Read Report <span className="text-xl leading-none">&rarr;</span>
                </div>
              </div>

              {/* Team Portal */}
              <div 
                onClick={() => navigate('/team')}
                className="bg-surface border border-outline/30 card-shadow p-8 flex flex-col group cursor-pointer hover:border-primary transition-all duration-300 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-transparent group-hover:border-primary transition-all duration-300"></div>
                <div className="mb-6 bg-surface-variant p-4 w-fit border border-outline/30 group-hover:bg-primary transition-colors duration-300">
                  <MapPin className="w-8 h-8 text-on-tertiary" />
                </div>
                <h3 className="font-headline text-xl uppercase tracking-widest font-semibold text-on-surface mb-3">The Decoders</h3>
                <p className="font-body text-outline mb-8 leading-relaxed">Meet the quantitative analysts and legal experts behind our data-driven approach to luxury real estate.</p>
                <div className="mt-auto flex items-center gap-2 text-primary font-headline text-xs font-bold uppercase tracking-[0.2em] group-hover:tracking-[0.3em] transition-all duration-300">
                  Meet the Team <span className="text-xl leading-none">&rarr;</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
