import { Activity, ArrowRight, Gavel, Shield } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

export default function Team() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative pt-32 pb-24 px-8 max-w-[1440px] mx-auto overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 z-10 relative">
              <h1 className="font-headline text-5xl md:text-7xl font-light text-on-surface leading-[1.1] tracking-wide mb-6 uppercase">
                Human Expertise.<br/>
                <span className="copper-gradient font-bold tracking-widest">Data-Driven Clarity.</span>
              </h1>
              <p className="font-body text-xl text-on-surface-variant max-w-2xl mb-10 leading-relaxed">
                Behind every data point is an analyst. Behind every contract is a consultant. Meet the architects of your next successful real estate transaction.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-primary text-on-primary font-headline uppercase tracking-[0.1em] text-xs font-semibold px-8 py-4 hover:bg-primary-fixed-dim transition-colors scale-95 active:scale-100">
                  Book a Consultation
                </button>
                <button className="bg-surface border border-outline/30 text-on-surface font-headline uppercase tracking-[0.1em] text-xs font-semibold px-8 py-4 hover:border-outline transition-colors scale-95 active:scale-100">
                  Meet the Team
                </button>
              </div>
            </div>
            
            <div className="lg:col-span-5 relative hidden lg:block">
              <div className="relative overflow-hidden card-shadow border border-outline/30 p-2">
                <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-primary z-20"></div>
                <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-primary z-20"></div>
                <img alt="Professional real estate analyst" className="w-full h-[500px] object-cover grayscale opacity-80" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCF9oPMlih5frrKBco_devOwFQy1hFlO7Yzh0-pZaIIKtA0oUg1EpiR56W5LuCSTDN8CN4NhuT3reIBwPoTjU7y7NCbtEXF0iSxc7s5eM170hMeprV3YtP4mrD1VhxMOvlkBakg-O4GX-RHWVjd_yB8qnpEcknNofMMZAyzy4tLqYpb7lXlsOEsbv-QXTHmesNAkxrdgi43p34zlDcRrteBJq4wL8exnxHbTKZaW52HbWXU6bytQ-Mf8kEIP9MNhq0_lMmP7F2j8U0" referrerPolicy="no-referrer" />
                <div className="absolute bottom-6 left-[-20px] bg-tertiary p-6 border border-primary z-30">
                  <div className="flex items-center gap-4 text-on-tertiary">
                    <Activity className="text-primary w-6 h-6" />
                    <div>
                      <h3 className="font-headline font-semibold text-primary uppercase tracking-widest text-xs mb-1">Data Decoded</h3>
                      <p className="font-body text-xs text-outline">Over 10,000 contracts analyzed.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Experts Section */}
        <section className="py-24 px-8 bg-surface-container-low">
          <div className="max-w-[1440px] mx-auto">
            <div className="mb-16 md:ml-12 lg:ml-24">
              <h2 className="font-headline text-sm font-bold uppercase tracking-widest text-secondary mb-3">The Analytical Atelier</h2>
              <h3 className="font-headline text-4xl md:text-5xl font-extrabold text-primary">Meet Your Decoders</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16 relative">
              {/* Analyst Profile */}
              <div className="bg-surface overflow-hidden card-shadow border border-outline/30 transition-transform hover:-translate-y-2 duration-300">
                <div className="h-64 overflow-hidden relative">
                  <img alt="Julian Vance" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAZxcUBVSclRjWJXzvbnxNvMpsOp-_XsbvNuw9aLpClZIID4mReAZwAGJa3lHQ54h-0s5a4iQIG5NLs4IKMMHtx8oiNO0HNe3N1Qto2k1AV7JwONqxVOdAtPlbY47yjogrP3eUV8952ZfZOta77uK9J5FQGP7Cv1umCSeSsNVlGq6vuj8W-vNVq4dmzJ4QC2KPYKJ0-ZPLxCIWUoiaTojp4J3SPo9Ovh0PAvzi12OVWjGwivroOw7Jziev04QoCydbXXzDVH-pQE1s" referrerPolicy="no-referrer" />
                  <div className="absolute top-4 left-4 bg-tertiary text-on-tertiary px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em]">
                    Lead Analyst
                  </div>
                </div>
                <div className="p-8">
                  <h4 className="font-headline text-2xl font-light uppercase tracking-wide text-on-surface mb-1">Julian Vance</h4>
                  <p className="font-body text-sm text-secondary font-medium mb-4">Quantitative Real Estate Analysis</p>
                  <p className="font-body text-on-surface-variant leading-relaxed mb-6">
                    Julian bridges the gap between raw market data and actionable intelligence. With a background in financial modeling, he translates complex market shifts into clear narratives for our clients.
                  </p>
                  <div className="flex items-center text-sm font-semibold text-primary group cursor-pointer w-fit">
                    Read Full Profile
                    <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </div>
              
              {/* Legal Profile */}
              <div className="bg-surface overflow-hidden card-shadow border border-outline/30 transition-transform hover:-translate-y-2 duration-300 lg:mt-12">
                <div className="h-64 overflow-hidden relative">
                  <img alt="Elena Rostova" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuANDPEhLt1enGq0_XomC0y_6ftEfekTGAtKJ7t3EqtSxmkR8i3MdmKlaMai3qdvVta8j0yohX8tfnYyMG_ZCY04qHv4ulrrkkIjurXjNcQBsSglk4KmkXp_d1QWZR9FkavzG2P2Ly7Y0t9QkeZekJKxpqv0CNE6wTgacOh1bQKnnfCAhY_pAJZmaybGjmNhcQdDjCYv11dXu5L8KMU6DU-7F0_tC8OE7iFsBHw4sxenKubgmihloJv3f4eozlo_OK_GoSX_jjSFDLU" referrerPolicy="no-referrer" />
                  <div className="absolute top-4 left-4 bg-primary text-on-primary px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em]">
                    Senior Counsel
                  </div>
                </div>
                <div className="p-8">
                  <h4 className="font-headline text-2xl font-light uppercase tracking-wide text-on-surface mb-1">Elena Rostova</h4>
                  <p className="font-body text-sm text-secondary font-medium mb-4">Contract & Property Law</p>
                  <p className="font-body text-on-surface-variant leading-relaxed mb-6">
                    Elena specializes in risk mitigation and contract clarity. She ensures that the 'fine print' is never an obstacle, offering proactive legal strategies for high-value property acquisitions.
                  </p>
                  <div className="flex items-center text-sm font-semibold text-primary group cursor-pointer w-fit">
                    Read Full Profile
                    <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Consultation Form Section */}
        <section className="py-24 px-8 max-w-[1440px] mx-auto">
          <div className="bg-tertiary overflow-hidden relative card-shadow border border-outline/30 z-10 p-2">
            <div className="bg-tertiary border border-outline/30 z-10 blueprint-grid-dark grid grid-cols-1 lg:grid-cols-2 relative">
              
              <div className="p-12 lg:p-20 flex flex-col justify-center bg-surface-variant/80">
                <h2 className="font-headline text-xs font-bold uppercase tracking-[0.2em] text-primary mb-3">Strategic Advice</h2>
                <h3 className="font-headline text-4xl uppercase font-light text-on-tertiary mb-6">Schedule a Legal<br/><span className="font-bold copper-gradient">Consultation</span></h3>
                <p className="font-body text-outline text-lg mb-10 leading-relaxed max-w-md">
                  Clarity is the ultimate luxury. Request a complimentary review of your current contracts or discuss strategic acquisitions with our legal team.
                </p>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <Gavel className="text-primary mt-1 w-6 h-6" />
                    <div>
                      <h4 className="font-headline text-sm uppercase tracking-widest font-semibold text-on-tertiary mb-1">Contract Decoding</h4>
                      <p className="font-body text-sm text-outline">We break down complex clauses into plain language.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Shield className="text-primary mt-1 w-6 h-6" />
                    <div>
                      <h4 className="font-headline text-sm uppercase tracking-widest font-semibold text-on-tertiary mb-1">Risk Assessment</h4>
                      <p className="font-body text-sm text-outline">Identify potential liabilities before they become issues.</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="p-12 lg:p-20 bg-surface-variant lg:border-l border-outline/30">
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block font-headline text-[10px] uppercase tracking-widest font-bold text-outline mb-2">First Name</label>
                      <input className="w-full bg-tertiary border border-outline/30 px-4 py-3 text-on-tertiary placeholder-outline focus:border-primary transition-colors outline-none font-body text-sm" placeholder="Jane" type="text" />
                    </div>
                    <div>
                      <label className="block font-headline text-[10px] uppercase tracking-widest font-bold text-outline mb-2">Last Name</label>
                      <input className="w-full bg-tertiary border border-outline/30 px-4 py-3 text-on-tertiary placeholder-outline focus:border-primary transition-colors outline-none font-body text-sm" placeholder="Doe" type="text" />
                    </div>
                  </div>
                  <div>
                    <label className="block font-headline text-[10px] uppercase tracking-widest font-bold text-outline mb-2">Email Address</label>
                    <input className="w-full bg-tertiary border border-outline/30 px-4 py-3 text-on-tertiary placeholder-outline focus:border-primary transition-colors outline-none font-body text-sm" placeholder="jane@example.com" type="email" />
                  </div>
                  <div>
                    <label className="block font-headline text-[10px] uppercase tracking-widest font-bold text-outline mb-2">Topic of Interest</label>
                    <select className="w-full bg-tertiary border border-outline/30 px-4 py-3 text-on-tertiary focus:border-primary transition-colors appearance-none outline-none font-body text-sm">
                      <option className="bg-tertiary text-on-tertiary" value="">Select a topic...</option>
                      <option className="bg-tertiary text-on-tertiary" value="review">Contract Review</option>
                      <option className="bg-tertiary text-on-tertiary" value="acquisition">New Acquisition Strategy</option>
                      <option className="bg-tertiary text-on-tertiary" value="dispute">Property Dispute</option>
                    </select>
                  </div>
                  <button className="w-full bg-primary text-on-primary font-headline font-semibold text-xs uppercase tracking-[0.2em] px-8 py-4 hover:bg-primary-fixed-dim transition-colors mt-4 scale-95 active:scale-100" type="submit">
                    Request Consultation
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
