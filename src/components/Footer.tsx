interface FooterProps {
  onBrandClick: () => void;
  onNavigate: (view: 'home' | 'shop' | 'journal') => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer id="maginari-suitsupply-footer" className="bg-white text-neutral-950 pt-20 pb-24 px-6 md:px-12 border-t border-stone-200 select-none">
      <div className="w-full max-w-7xl mx-auto">
        
        {/* Four column high-end directory grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-8 pb-16">
          
          {/* Column 1: Support / Assistance */}
          <div className="space-y-4">
            <h4 className="font-sans text-[10px] uppercase font-black tracking-[0.15em] text-neutral-950">
              SUPPORT
            </h4>
            <ul className="space-y-2.5 font-sans text-[10.5px] text-neutral-500 tracking-wide font-normal">
              <li>
                <button onClick={() => onNavigate('shop')} className="hover:text-neutral-950 cursor-pointer transition-colors duration-200">
                  Track Your Dispatch
                </button>
              </li>
              <li>
                <span className="hover:text-neutral-950 cursor-pointer transition-colors duration-200">
                  Returns & Replacements
                </span>
              </li>
              <li>
                <span className="hover:text-neutral-950 cursor-pointer transition-colors duration-200">
                  Custom Sizing Guide
                </span>
              </li>
              <li>
                <span className="hover:text-neutral-950 cursor-pointer transition-colors duration-200">
                  Store Network Map
                </span>
              </li>
              <li>
                <span className="hover:text-neutral-950 cursor-pointer transition-colors duration-200">
                  Direct Live Assistance
                </span>
              </li>
            </ul>
          </div>

          {/* Column 2: Shopping & Tailoring Services */}
          <div className="space-y-4">
            <h4 className="font-sans text-[10px] uppercase font-black tracking-[0.15em] text-neutral-950">
              SHOPPING
            </h4>
            <ul className="space-y-2.5 font-sans text-[10.5px] text-neutral-500 tracking-wide font-normal">
              <li>
                <button onClick={() => onNavigate('shop')} className="hover:text-neutral-950 cursor-pointer transition-colors duration-200">
                  Explore Shop Archive
                </button>
              </li>
              <li>
                <span className="hover:text-neutral-950 cursor-pointer transition-colors duration-200">
                  Custom Made Suits
                </span>
              </li>
              <li>
                <span className="hover:text-neutral-950 cursor-pointer transition-colors duration-200">
                  Corporate Architecture Wear
                </span>
              </li>
              <li>
                <span className="hover:text-neutral-950 cursor-pointer transition-colors duration-200">
                  Digital Styling Appointments
                </span>
              </li>
              <li>
                <span className="hover:text-neutral-950 cursor-pointer transition-colors duration-200">
                  Electronic Voucher Cards
                </span>
              </li>
            </ul>
          </div>

          {/* Column 3: Brand Chronicle & Story */}
          <div className="space-y-4">
            <h4 className="font-sans text-[10px] uppercase font-black tracking-[0.15em] text-neutral-950">
              OUR BRAND
            </h4>
            <ul className="space-y-2.5 font-sans text-[10.5px] text-neutral-500 tracking-wide font-normal">
              <li>
                <button onClick={() => onNavigate('journal')} className="hover:text-neutral-950 cursor-pointer transition-colors duration-200">
                  Editorial Chronology
                </button>
              </li>
              <li>
                <span className="hover:text-neutral-950 cursor-pointer transition-colors duration-200">
                  Atmospheric Story
                </span>
              </li>
              <li>
                <span className="hover:text-neutral-950 cursor-pointer transition-colors duration-200">
                  Raw Architectural Design
                </span>
              </li>
              <li>
                <span className="hover:text-neutral-950 cursor-pointer transition-colors duration-200">
                  Weaving Partners & Factories
                </span>
              </li>
              <li>
                <span className="hover:text-neutral-950 cursor-pointer transition-colors duration-200">
                  Global Careers Ecosystem
                </span>
              </li>
            </ul>
          </div>

          {/* Column 4: Legal Frameworks */}
          <div className="space-y-4">
            <h4 className="font-sans text-[10px] uppercase font-black tracking-[0.15em] text-neutral-950">
              LEGAL
            </h4>
            <ul className="space-y-2.5 font-sans text-[10.5px] text-neutral-500 tracking-wide font-normal">
              <li>
                <span className="hover:text-neutral-950 cursor-pointer transition-colors duration-200">
                  Privacy Policy & Data Rights
                </span>
              </li>
              <li>
                <span className="hover:text-neutral-950 cursor-pointer transition-colors duration-200">
                  General Terms of Sale
                </span>
              </li>
              <li>
                <span className="hover:text-neutral-950 cursor-pointer transition-colors duration-200">
                  Supplier Conduct Mandate
                </span>
              </li>
              <li>
                <span className="hover:text-neutral-950 cursor-pointer transition-colors duration-200">
                  Cookie Parameters
                </span>
              </li>
              <li>
                <span className="hover:text-neutral-950 cursor-pointer transition-colors duration-200">
                  Accessibility Affirmations
                </span>
              </li>
            </ul>
          </div>

        </div>

        {/* Minimal Bottom Location & Copyright Bar with elegant locale selector */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pt-10 border-t border-stone-200 text-neutral-400 font-sans text-[10px] tracking-widest uppercase gap-4">
          <div className="flex items-center gap-3">
            <svg className="w-3.5 h-3.5 text-neutral-950" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <rect x="3" y="3" width="18" height="18" />
              <path d="M3 3L21 21" strokeWidth="1.5" />
            </svg>
            <span className="font-black text-neutral-950 tracking-[0.2em]">
              MAGINARI UNIFORMS
            </span>
          </div>
          
          <div className="flex items-center gap-6">
            <span className="text-neutral-950 font-bold hover:opacity-75 cursor-pointer flex items-center gap-1.5 duration-200">
              <span>UNITED KINGDOM</span>
              <span className="text-neutral-300 font-normal">|</span>
              <span>GBP (£) / EN</span>
            </span>
            <span className="text-neutral-400 font-normal select-text">
              © 2026 MAGINARI INC.
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}
