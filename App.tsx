
import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import TodaySummary from './components/TodaySummary';
import DuaSection from './components/DuaSection';
import { CITIES } from './data/cityData';
import { COLORS } from './constants';
import { CityData, DaySchedule } from './types';

const BRANCH_LOCATOR_URL = "https://www.abaybanksc.com/branch-locator/";

const App: React.FC = () => {
  const [selectedCityId, setSelectedCityId] = useState(CITIES[0].id);
  
  // Requirement: Ramadan Day 1 = Wednesday, Feb 18, 2026 (Yekatit 11, 2018)
  const currentRamadanDay = useMemo(() => {
    const today = new Date();
    const start = new Date(2026, 1, 18); // Feb 18, 2026
    const diffTime = today.getTime() - start.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return Math.max(1, Math.min(30, diffDays));
  }, []);

  const selectedCity = useMemo(() => 
    CITIES.find(c => c.id === selectedCityId) || CITIES[0], 
  [selectedCityId]);

  const showDateColumns = useMemo(() => {
    // Hide Date and Greg Date for Jigjiga and Harar per PDF layout requirements
    return selectedCity.id !== 'jigjiga' && selectedCity.id !== 'harar';
  }, [selectedCity.id]);

  const dateHeaderLabel = useMemo(() => {
    if (selectedCity.id === 'adama' || selectedCity.id === 'jimma') {
      return "Guyyaa / DATE";
    }
    return "ቀን/ DATE";
  }, [selectedCity.id]);

  const todaySchedule = useMemo(() => 
    selectedCity.schedule.find(s => s.ramadanDay === currentRamadanDay) || selectedCity.schedule[0],
  [selectedCity, currentRamadanDay]);

  const handleBranchClick = () => {
    window.open(BRANCH_LOCATOR_URL, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen pb-24 bg-[#f4f7f8] selection:bg-[#67a4a7]/30">
      <Header />

      <main className="max-w-6xl mx-auto px-4 pt-8">
        {/* City Selector (Simplified) */}
        <div className="mb-8">
          <label className="block text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2 ml-1">Select Your City</label>
          <div className="relative group max-w-md">
            <select 
              value={selectedCityId}
              onChange={(e) => setSelectedCityId(e.target.value)}
              className="w-full bg-white border-2 border-gray-100 rounded-2xl px-5 py-4 font-bold text-gray-800 appearance-none focus:outline-none focus:ring-4 focus:ring-teal-500/10 focus:border-[#67a4a7] transition-all shadow-sm group-hover:border-gray-200 cursor-pointer text-lg"
            >
              {CITIES.map(city => (
                <option key={city.id} value={city.id}>{city.name}</option>
              ))}
            </select>
            <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>

        {/* Highlight Section */}
        <TodaySummary schedule={todaySchedule} cityName={selectedCity.name} />

        {/* Dua Section */}
        <DuaSection day={currentRamadanDay} />

        {/* Full Schedule Table */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
          <div className="px-8 py-6 border-b border-gray-50 flex flex-col sm:flex-row justify-between items-center bg-gray-50/30 gap-4">
            <div>
              <h4 className="font-black text-gray-900 uppercase text-xs tracking-[0.15em] mb-1">
                {selectedCity.name} Schedule
              </h4>
              <p className="text-xs text-gray-400 font-medium italic">Ramadan 1447 AH / 2026 Calendar</p>
            </div>
            <div className="flex items-center gap-2">
               <span className="text-[10px] font-black px-3 py-1.5 rounded-full bg-white border border-gray-200 text-gray-600 shadow-sm">
                UTC +3 (Ethiopia)
               </span>
               <button 
                onClick={() => window.print()}
                className="p-2 text-gray-400 hover:text-[#67a4a7] transition-colors bg-white rounded-lg border border-gray-200 shadow-sm hover:border-[#67a4a7]/30"
               >
                 <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
               </button>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-[700px]">
              <thead>
                <tr className="bg-gray-100/50 text-gray-400 uppercase text-[10px] font-black tracking-widest border-b border-gray-100">
                  <th className="px-8 py-4">Day</th>
                  {showDateColumns && <th className="px-6 py-4">{dateHeaderLabel}</th>}
                  {showDateColumns && <th className="px-6 py-4">Greg Date</th>}
                  <th className="px-4 py-4">Fajr</th>
                  <th className="px-4 py-4">Dhuhr</th>
                  <th className="px-4 py-4">Asr</th>
                  <th className="px-4 py-4 text-amber-600 bg-amber-50/30">Maghrib</th>
                  <th className="px-8 py-4">Isha</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {selectedCity.schedule.map((day) => (
                  <tr 
                    key={day.ramadanDay} 
                    className={`group hover:bg-gray-50/80 transition-all ${day.ramadanDay === currentRamadanDay ? 'bg-teal-50/40 ring-1 ring-inset ring-teal-100' : ''}`}
                  >
                    <td className="px-8 py-5 font-black text-gray-900">{day.ramadanDay}</td>
                    {showDateColumns && (
                      <td className="px-6 py-5">
                        <div className="text-sm font-bold text-gray-700">{day.dateEt}</div>
                        <div className="text-[10px] text-gray-400 font-bold uppercase tracking-tighter">{day.dayOfWeek}</div>
                      </td>
                    )}
                    {showDateColumns && (
                      <td className="px-6 py-5 text-sm font-semibold text-gray-400">{day.dateGreg}</td>
                    )}
                    <td className="px-4 py-5 text-sm font-bold text-gray-800">{day.fajr}</td>
                    <td className="px-4 py-5 text-sm font-bold text-gray-800">{day.dhuhr}</td>
                    <td className="px-4 py-5 text-sm font-bold text-gray-800">{day.asr}</td>
                    <td className="px-4 py-5 text-sm font-black text-amber-600 bg-amber-50/10 group-hover:bg-amber-100/20">{day.maghrib}</td>
                    <td className="px-8 py-5 text-sm font-bold text-gray-800">{day.isha}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer Ad/Info */}
        <div 
          className="mt-12 rounded-3xl p-10 flex flex-col md:flex-row items-center justify-between text-white relative overflow-hidden shadow-2xl"
          style={{ backgroundColor: COLORS.primary }}
        >
          <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none translate-x-1/4 translate-y-1/4">
             <img src="https://www.abaybanksc.com/wp-content/uploads/2024/03/abaysadiiq-1.png" className="w-96 grayscale invert" alt="bg-decor" />
          </div>
          
          <div className="z-10 text-center md:text-left mb-8 md:mb-0 max-w-xl">
            <h3 className="text-3xl font-black mb-4 tracking-tight">Abay SADiiQ Interest Free Banking</h3>
            <p className="text-white/80 text-base leading-relaxed mb-6 font-medium">
              Join thousands of Ethiopians enjoying ethical, Sharia-compliant financial solutions. From savings to investment, Abay SADiiQ is your partner in faith-based growth.
            </p>
            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              <span className="px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-[10px] font-bold uppercase tracking-widest">Ethical</span>
              <span className="px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-[10px] font-bold uppercase tracking-widest">Compliant</span>
              <span className="px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-[10px] font-bold uppercase tracking-widest">Modern</span>
            </div>
          </div>
          
          <button 
            onClick={handleBranchClick}
            className="group relative px-10 py-5 rounded-2xl font-black shadow-xl transition-all hover:scale-105 active:scale-95 z-10 whitespace-nowrap overflow-hidden"
            style={{ backgroundColor: COLORS.ifb }}
          >
            <span className="relative z-10 flex items-center gap-3">
               FIND NEAREST BRANCH
               <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
            </span>
          </button>
        </div>
        
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-full mb-6">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS.ifb }}></span>
            <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">ABAY SADiiQ - Interest Free Services</span>
          </div>
          <p className="text-gray-400 text-sm max-w-2xl mx-auto leading-relaxed italic px-4">
            "Eat and drink until the white thread of dawn becomes distinct from the black thread." (Al-Baqarah 2:187). 
            Abay SADiiQ wishes you and your family a blessed Ramadan Kareem filled with peace and prosperity.
          </p>
          <div className="mt-8 opacity-40 hover:opacity-100 transition-opacity">
            <img src="https://www.abaybanksc.com/wp-content/uploads/2024/03/abaysadiiq-1.png" className="h-10 mx-auto grayscale" alt="Footer Logo" />
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
