
import React, { useState, useEffect } from 'react';
import { DaySchedule } from '../types';
import { COLORS, PRAYER_ICONS } from '../constants';

interface TodaySummaryProps {
  schedule: DaySchedule;
  cityName: string;
}

const TodaySummary: React.FC<TodaySummaryProps> = ({ schedule, cityName }) => {
  const [timeLeft, setTimeLeft] = useState<string>('');

  useEffect(() => {
    const calculateCountdown = () => {
      const now = new Date();
      const [hours, minutes] = schedule.maghrib.split(':').map(Number);
      const target = new Date();
      target.setHours(hours, minutes, 0, 0);

      const diff = target.getTime() - now.getTime();

      if (diff <= 0) {
        setTimeLeft('Iftar Time!');
      } else {
        const h = Math.floor(diff / (1000 * 60 * 60));
        const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((diff % (1000 * 60)) / 1000);
        setTimeLeft(`${h}h ${m}m ${s}s`);
      }
    };

    const timer = setInterval(calculateCountdown, 1000);
    calculateCountdown();
    return () => clearInterval(timer);
  }, [schedule.maghrib]);

  const prayers = [
    { name: 'Fajr / ፈጅር', time: schedule.fajr, icon: PRAYER_ICONS.fajr },
    { name: 'Dhuhr / ዙሁር', time: schedule.dhuhr, icon: PRAYER_ICONS.dhuhr },
    { name: 'Asr / አስር', time: schedule.asr, icon: PRAYER_ICONS.asr },
    { name: 'Maghrib / መግሪብ', time: schedule.maghrib, icon: PRAYER_ICONS.maghrib, highlight: true },
    { name: 'Isha / ዒሻእ', time: schedule.isha, icon: PRAYER_ICONS.isha },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 mb-8 overflow-hidden relative border border-gray-100">
      <div 
        className="absolute top-0 right-0 w-64 h-64 opacity-5 -mr-20 -mt-20 rounded-full"
        style={{ backgroundColor: COLORS.ifb }}
      />
      
      <div className="flex flex-col md:flex-row md:items-start justify-between mb-8 gap-6">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span 
              className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-white shadow-sm"
              style={{ backgroundColor: COLORS.ifb }}
            >
              Live: {cityName}
            </span>
            <span className="text-gray-400 text-xs font-semibold">•</span>
            <span className="text-gray-500 text-xs font-bold uppercase tracking-tighter">1447 AH</span>
          </div>
          <h3 className="text-3xl font-black text-gray-900 tracking-tight">
            Ramadan Day {schedule.ramadanDay}
          </h3>
          <p className="text-gray-500 font-medium mt-1">
            {schedule.dateEt} • {schedule.dateGreg} • {schedule.dayOfWeek}
          </p>
        </div>
        
        <div className="bg-amber-50 rounded-2xl p-4 md:text-right border border-amber-100 flex-shrink-0 min-w-[200px]">
          <p className="text-[10px] font-bold text-amber-700 uppercase tracking-widest mb-1">Time to Iftar / ማፍጠሪያ</p>
          <p className="text-4xl font-black tabular-nums tracking-tighter" style={{ color: COLORS.primary }}>
            {timeLeft}
          </p>
          <div className="mt-2 flex items-center md:justify-end gap-2">
             <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
             <span className="text-xs font-bold text-amber-600 uppercase">Maghrib at {schedule.maghrib}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
        {prayers.map((prayer) => (
          <div 
            key={prayer.name}
            className={`p-5 rounded-2xl flex flex-col items-center justify-center transition-all duration-300 ${
              prayer.highlight 
                ? 'ring-2 ring-amber-400 scale-[1.02] shadow-lg bg-gradient-to-b from-amber-50 to-white' 
                : 'bg-gray-50 hover:bg-gray-100 border border-transparent hover:border-gray-200'
            }`}
          >
            <div 
              className={`mb-3 p-2 rounded-lg ${prayer.highlight ? 'bg-amber-100 text-amber-600' : 'bg-white text-gray-400 shadow-sm'}`}
            >
              {prayer.icon}
            </div>
            <span className="text-[9px] uppercase font-black text-gray-400 text-center tracking-widest mb-1">{prayer.name}</span>
            <span className={`text-xl font-black ${prayer.highlight ? 'text-gray-900' : 'text-gray-800'}`}>{prayer.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TodaySummary;
