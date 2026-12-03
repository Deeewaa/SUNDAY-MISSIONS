import React from 'react';
import { Link } from 'react-router-dom';
import { MISSIONARY } from '../../data/missionaryData';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white py-12 sm:py-16 md:py-24 px-4 sm:px-6 md:px-8 border-t border-black/5 w-full overflow-x-hidden" aria-label="Site Footer">
      <div className="max-w-screen-xl mx-auto flex flex-col items-center gap-8 sm:gap-12 md:gap-16 w-full">
        
        {/* Editorial Name & Subtitle */}
        <div className="text-center w-full">
          <span className="serif text-3xl md:text-5xl font-normal text-slate-900 tracking-tight uppercase">
            Sunday
          </span>
          <div className="text-[11px] sm:text-xs md:text-sm text-slate-900 uppercase tracking-[0.25em] sm:tracking-[0.5em] md:tracking-[0.6em] font-bold mt-2 sm:mt-3 md:mt-4 italic">
            CHRISTIAN MISSIONARY · CHOMA, ZAMBIA
          </div>
          <p className="text-[10px] sm:text-[11px] text-stone-500 font-sans tracking-wider mt-1.5 sm:mt-2">
            Youth With A Mission (YWAM) Graduate · October 2026
          </p>
        </div>

        {/* Navigation Links */}
        <nav className="flex flex-wrap justify-center gap-4 sm:gap-6 md:gap-12 w-full" aria-label="Footer Navigation">
          <Link
            to="/"
            className="text-[10px] font-bold uppercase tracking-[0.4em] text-slate-400 hover:text-slate-900 transition-colors"
          >
            Home
          </Link>
          <Link
            to="/about"
            className="text-[10px] font-bold uppercase tracking-[0.4em] text-slate-400 hover:text-slate-900 transition-colors"
          >
            My Story
          </Link>
          <Link
            to="/mission"
            className="text-[10px] font-bold uppercase tracking-[0.4em] text-slate-400 hover:text-slate-900 transition-colors"
          >
            My Mission
          </Link>
          <Link
            to="/stories"
            className="text-[10px] font-bold uppercase tracking-[0.4em] text-slate-400 hover:text-slate-900 transition-colors"
          >
            Field Stories
          </Link>
          <Link
            to="/support"
            className="text-[10px] font-bold uppercase tracking-[0.4em] text-brand-primary hover:text-slate-900 transition-colors"
          >
            Support
          </Link>
          <Link
            to="/contact"
            className="text-[10px] font-bold uppercase tracking-[0.4em] text-slate-400 hover:text-slate-900 transition-colors"
          >
            Contact
          </Link>
        </nav>

        {/* Scripture & Copyright */}
        <div className="text-[10px] text-slate-400 font-bold tracking-[0.35em] uppercase text-center space-y-2">
          <p className="serif italic text-[12px] text-stone-600 font-normal max-w-md mx-auto leading-relaxed normal-case">
            “Therefore, if anyone is in Christ, the new creation has come: The old has gone, the new is here!” — 2 Corinthians 5:17
          </p>
          <p>© {new Date().getFullYear()} Sunday. Choma, Zambia. All glory to God.</p>
        </div>

      </div>
    </footer>
  );
};
