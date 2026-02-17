
import React from 'react';
import { COLORS } from '../constants';

const DUAS = [
  { arabic: "اللَّهُمَّ لَكَ صُمْتُ وَعَلَى رِزْقِكَ أَفْطَرْتُ", amharic: "አላሁመ ለከ ሱምቱ ወአላ ሪዝቂከ አፍጠርቱ", english: "O Allah, I fasted for You and I break my fast with Your sustenance." },
  { arabic: "ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ وَثَبَتَ الأَجْرُ إِنْ شَاءَ اللَّهُ", amharic: "ዘሀበ ዟመኡ ወብተለት አል-ዑሩቁ ወሰበተ አል-አጅሩ ኢንሻ አላህ", english: "The thirst has gone, the veins are moistened, and the reward is confirmed, if Allah wills." }
];

const DuaSection: React.FC<{ day: number }> = ({ day }) => {
  const dua = DUAS[day % DUAS.length];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
      <div className="bg-white rounded-2xl p-8 shadow-md border border-gray-50 flex flex-col justify-center">
        <h4 className="text-[10px] font-black uppercase tracking-widest mb-4" style={{ color: COLORS.ifb }}>Dua of the Day / የዕለቱ ዱዓ</h4>
        <p className="text-right text-2xl font-arabic mb-4 text-gray-800 leading-relaxed font-serif">{dua.arabic}</p>
        <p className="text-gray-700 font-medium mb-2 italic">"{dua.amharic}"</p>
        <p className="text-gray-400 text-sm">{dua.english}</p>
      </div>

      <div 
        className="rounded-2xl p-8 text-white relative overflow-hidden flex flex-col justify-center"
        style={{ backgroundColor: COLORS.primary }}
      >
        <div className="absolute top-0 right-0 w-32 h-32 opacity-10 bg-white -mr-16 -mt-16 rounded-full" />
        <h4 className="text-[10px] font-black uppercase tracking-widest mb-4" style={{ color: COLORS.ifb }}>Abay IFB Spotlight</h4>
        <h3 className="text-xl font-bold mb-3 italic">"Banking with Ethical Values"</h3>
        <p className="text-sm opacity-80 leading-relaxed">
          Ramadan is a time of reflection and giving. Our Sharia-compliant IFB accounts help you manage your wealth responsibly while staying true to your faith.
        </p>
        <div className="mt-6 flex gap-4">
          <a 
            href="https://www.abaybanksc.com/sadiiq-banking/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-bold px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors border border-white/20 flex items-center justify-center"
          >
            Learn More
          </a>
        </div>
      </div>
    </div>
  );
};

export default DuaSection;
