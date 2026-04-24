import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-tertiary w-full mt-20 border-t-4 border-primary">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 px-8 py-16 max-w-[1440px] mx-auto text-outline-variant">
        <div className="md:col-span-1 space-y-6">
          <div className="flex flex-col gap-1">
            {/* The Property Decoder Text Logo Match */}
            <span className="text-xs font-headline tracking-[0.3em] text-secondary uppercase">
              The Property
            </span>
            <span className="text-2xl md:text-3xl font-headline tracking-[0.15em] text-on-tertiary uppercase">
              Decoder
            </span>
          </div>
          <p className="text-secondary font-body text-sm leading-relaxed max-w-xs">
            High-end real estate intelligence. Decode the market, secure the asset.
          </p>
        </div>
        <div className="flex flex-col gap-4">
          <h4 className="font-headline text-xs uppercase tracking-[0.2em] text-on-tertiary mb-2">Platform</h4>
          <Link to="/" className="font-body text-sm text-secondary hover:text-primary transition-colors hover:underline underline-offset-8 transition-all">Home</Link>
          <Link to="/listings" className="font-body text-sm text-secondary hover:text-primary transition-colors hover:underline underline-offset-8 transition-all">Market Reports</Link>
          <Link to="/team" className="font-body text-sm text-secondary hover:text-primary transition-colors hover:underline underline-offset-8 transition-all">Expertise</Link>
        </div>
        <div className="flex flex-col gap-4">
          <h4 className="font-headline text-xs uppercase tracking-[0.2em] text-on-tertiary mb-2">Legal</h4>
          <Link to="#" className="font-body text-sm text-secondary hover:text-primary transition-colors hover:underline underline-offset-8 transition-all">Privacy Policy</Link>
          <Link to="#" className="font-body text-sm text-secondary hover:text-primary transition-colors hover:underline underline-offset-8 transition-all">Terms of Service</Link>
        </div>
        <div className="md:col-span-1 flex flex-col justify-end gap-6 text-right">
          <div>
            <p className="font-body text-xs text-secondary">contact@thepropertydecoder.com</p>
          </div>
          <p className="font-body text-xs text-secondary uppercase tracking-[0.1em]">
            © 2024 The Property Decoder.
          </p>
        </div>
      </div>
    </footer>
  );
}
