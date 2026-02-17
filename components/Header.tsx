
import React from 'react';
import { COLORS } from '../constants';

const Header: React.FC = () => {
  return (
    <header 
      className="sticky top-0 z-50 shadow-lg border-b border-white/10"
      style={{ backgroundColor: COLORS.primary }}
    >
      <div className="max-w-6xl mx-auto px-4 py-4 md:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Left: Branding / Page Title Group */}
          <div className="flex items-center gap-4 flex-1">
            <div className="bg-white p-1.5 rounded-xl shadow-sm shrink-0">
              <img 
                src="https://www.abaybanksc.com/wp-content/uploads/2024/03/abaysadiiq-1.png" 
                alt="Abay Sadiiq Logo" 
                className="h-10 md:h-12 w-auto object-contain"
              />
            </div>
            <div>
              <h1 className="text-white font-black text-xl leading-none tracking-tight whitespace-nowrap">Abay SADiiQ</h1>
              <p 
                className="text-[10px] font-black tracking-[0.2em] uppercase mt-1 opacity-90"
                style={{ color: COLORS.ifb }}
              >
                Interest Free Banking
              </p>
            </div>
          </div>

          {/* Center: Ramadan Mubarak (Bold and Center) */}
          <div className="flex-1 text-center py-2 md:py-0">
            <span 
              className="text-sm md:text-lg font-black uppercase tracking-[0.3em] block"
              style={{ color: '#67a4a7' }}
            >
              RAMADAN MUBARAK
            </span>
          </div>
          
          {/* Right: Date Group */}
          <div className="text-center md:text-right flex-1">
            <h2 className="text-white font-bold text-base md:text-lg leading-tight whitespace-nowrap">
              Ramadan 1447 / 2026
            </h2>
            <p className="text-[#67a4a7] text-[10px] md:text-xs font-black uppercase tracking-widest mt-1">
              የካቲት - መጋቢት 2018 (E.C)
            </p>
          </div>

        </div>
      </div>
    </header>
  );
};

export default Header;
