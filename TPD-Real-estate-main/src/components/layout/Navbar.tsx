import { Search, Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';

export default function Navbar() {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const getLinkClass = (path: string) => {
    const isActive = location.pathname === path || (path === '/property/oberoi' && location.pathname.startsWith('/property'));
    const baseClass = "transition-all duration-300 scale-95 active:scale-100 font-headline font-semibold tracking-[0.1em] text-xs px-3 py-2";
    
    if (isActive) {
      return `${baseClass} text-on-surface border-b-2 border-primary pb-1 mx-3 px-0`;
    }
    
    return `${baseClass} text-secondary hover:text-on-surface`;
  };

  return (
    <nav className="top-0 sticky z-50 bg-surface border-b border-outline/30 min-h-20 flex items-center">
      <div className="flex flex-col w-full">
        <div className="flex justify-between items-center w-full px-4 md:px-8 max-w-[1440px] mx-auto h-20">
          <Link to="/" className="text-sm sm:text-base md:text-xl font-light font-headline tracking-[0.1em] md:tracking-[0.2em] text-on-surface hover:text-primary transition-all duration-300 truncate">
            THE PROPERTY DECODER
          </Link>
          
          <div className="hidden md:flex items-center gap-2 lg:gap-6">
            <Link to="/" className={getLinkClass('/')}>HOME</Link>
            <Link to="/listings" className={getLinkClass('/listings')}>FIND</Link>
            <Link to="/property/oberoi" className={getLinkClass('/property/oberoi')}>DECODE</Link>
            <Link to="/team" className={getLinkClass('/team')}>INVEST</Link>
          </div>
          
          <div className="flex items-center gap-2 md:gap-4">
            <div className="hidden lg:flex relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-outline z-10 pointer-events-none" />
              <input 
                className="pl-10 pr-4 py-2.5 bg-surface border border-outline/30 text-sm font-body outline-none w-10 focus:w-64 focus:border-primary placeholder:text-transparent focus:placeholder:text-outline hover:placeholder:text-outline transition-all duration-300 hover:w-64 cursor-pointer focus:cursor-text text-on-surface" 
                placeholder="Search..." 
                type="text"
              />
            </div>
            
            <button 
              className="md:hidden text-primary p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-surface border-t border-outline/30 flex flex-col w-full py-4 px-4 space-y-4">
            <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="font-headline font-semibold tracking-[0.1em] text-xs text-on-surface border-b border-outline/10 pb-2">HOME</Link>
            <Link to="/listings" onClick={() => setIsMobileMenuOpen(false)} className="font-headline font-semibold tracking-[0.1em] text-xs text-on-surface border-b border-outline/10 pb-2">FIND</Link>
            <Link to="/property/oberoi" onClick={() => setIsMobileMenuOpen(false)} className="font-headline font-semibold tracking-[0.1em] text-xs text-on-surface border-b border-outline/10 pb-2">DECODE</Link>
            <Link to="/team" onClick={() => setIsMobileMenuOpen(false)} className="font-headline font-semibold tracking-[0.1em] text-xs text-on-surface border-b border-outline/10 pb-2">INVEST</Link>
          </div>
        )}
      </div>
    </nav>
  );
}
