
import { CityData, DaySchedule } from '../types';

type Language = 'Amharic' | 'Oromiffa' | 'English' | 'Somali';

const MONTH_NAMES: Record<Language, [string, string]> = {
  Amharic: ['የካቲት', 'መጋቢት'],
  Oromiffa: ['Guraandhala', 'Bitootessa'],
  Somali: ['Febraayo', 'Maarso'],
  English: ['February', 'March']
};

const DAY_NAMES: Record<Language, string[]> = {
  Amharic: ['እሁድ', 'ሰኞ', 'ማክሰኞ', 'ረቡዕ', 'ሐሙስ', 'አርብ', 'ቅዳሜ'],
  Oromiffa: ['Dilbata', 'Wiixata', 'Kibxata', 'Roobii', 'Kamisa', 'Jimaata', 'Sanbata'],
  Somali: ['Axad', 'Isniin', 'Talaado', 'Arbaco', 'Khamiis', 'Jimco', 'Sabti'],
  English: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
};

const generateBaseSchedule = (
  fajrStart: [number, number],
  dhuhrStart: [number, number],
  asrStart: [number, number],
  maghribStart: [number, number],
  ishaStart: [number, number],
  language: Language = 'Amharic',
  fajrDrift: number = -0.4,
  dhuhrDrift: number = -0.2,
  asrDrift: number = -0.4,
  maghribDrift: number = 0.05,
  ishaDrift: number = -0.05
): DaySchedule[] => {
  const days: DaySchedule[] = [];
  
  // Requirement: Day 1 = Wednesday Feb 18, 2026 = Yekatit 11
  const startDay = new Date(2026, 1, 18); 

  for (let i = 0; i < 30; i++) {
    const currentDay = new Date(startDay);
    currentDay.setDate(startDay.getDate() + i);

    const getTime = (start: [number, number], drift: number, idx: number) => {
      let totalMinutes = start[0] * 60 + start[1] + Math.round(drift * idx);
      const h = Math.floor(totalMinutes / 60) % 24;
      const m = totalMinutes % 60;
      return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;
    };

    // Day 1 (i=0) is Yekatit 11.
    const isFirstMonth = i < 20; // 11 to 30 = 20 days
    const monthName = isFirstMonth ? MONTH_NAMES[language][0] : MONTH_NAMES[language][1];
    const dayValue = isFirstMonth ? (11 + i) : (i - 19);
    
    const etDayStr = `${monthName} ${dayValue.toString().padStart(2, '0')}`;
    
    // Feb 18, 2026 is Wednesday. 
    // currentDay.getDay() for Wednesday is 3. 
    const dayOfWeekIdx = currentDay.getDay();
    const dayOfWeekStr = DAY_NAMES[language][dayOfWeekIdx];
    
    days.push({
      ramadanDay: i + 1,
      dateEt: etDayStr,
      dateGreg: currentDay.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      dayOfWeek: dayOfWeekStr,
      fajr: getTime(fajrStart, fajrDrift, i),
      dhuhr: getTime(dhuhrStart, dhuhrDrift, i),
      asr: getTime(asrStart, asrDrift, i),
      maghrib: getTime(maghribStart, maghribDrift, i),
      isha: getTime(ishaStart, ishaDrift, i),
    });
  }
  return days;
};

export const CITIES: CityData[] = [
  {
    id: 'addis-ababa',
    name: 'Addis Ababa',
    headerLanguage: 'Amharic',
    schedule: generateBaseSchedule([11, 32], [6, 39], [9, 59], [12, 35], [1, 42], 'Amharic', -0.4, -0.2, -0.4, 0.03, -0.03)
  },
  {
    id: 'bahirdar',
    name: 'Bahirdar',
    headerLanguage: 'Amharic',
    schedule: generateBaseSchedule([11, 39], [6, 44], [10, 4], [12, 38], [1, 45], 'Amharic', -0.45, -0.2, -0.3, 0.1, 0.06)
  },
  {
    id: 'debrebirihan',
    name: 'Debrebirihan',
    headerLanguage: 'Amharic',
    schedule: generateBaseSchedule([11, 29], [6, 36], [9, 56], [12, 31], [1, 38], 'Amharic', -0.4, -0.2, -0.4, 0.06, 0)
  },
  {
    id: 'dessie',
    name: 'Dessie',
    headerLanguage: 'Amharic',
    schedule: generateBaseSchedule([11, 30], [6, 35], [9, 56], [12, 30], [1, 37], 'Amharic', -0.45, -0.2, -0.35, 0.06, 0.03)
  },
  {
    id: 'gondar',
    name: 'Gondar',
    headerLanguage: 'Amharic',
    schedule: generateBaseSchedule([11, 40], [6, 44], [10, 4], [12, 37], [1, 44], 'Amharic', -0.5, -0.2, -0.3, 0.1, 0.1)
  },
  {
    id: 'hawassa',
    name: 'Hawassa',
    headerLanguage: 'Amharic',
    schedule: generateBaseSchedule([11, 32], [6, 40], [9, 59], [12, 38], [1, 44], 'Amharic', -0.35, -0.2, -0.45, -0.03, -0.06)
  },
  {
    id: 'diredawa',
    name: 'Diredawa',
    headerLanguage: 'Amharic',
    schedule: generateBaseSchedule([11, 20], [6, 26], [9, 47], [12, 22], [1, 29], 'Amharic', -0.4, -0.2, -0.4, 0.03, 0)
  },
  {
    id: 'harar',
    name: 'Harar',
    headerLanguage: 'English',
    schedule: generateBaseSchedule([5, 19], [12, 25], [3, 46], [6, 21], [7, 28], 'English', -0.4, -0.2, -0.4, 0.03, 0)
  },
  {
    id: 'jigjiga',
    name: 'Jigjiga',
    headerLanguage: 'Somali',
    schedule: generateBaseSchedule([5, 16], [12, 23], [3, 43], [6, 18], [7, 25], 'Somali', -0.4, -0.2, -0.4, 0.06, 0)
  },
  {
    id: 'adama',
    name: 'Adama',
    headerLanguage: 'Oromiffa',
    schedule: generateBaseSchedule([11, 30], [6, 37], [9, 57], [12, 33], [1, 40], 'Oromiffa', -0.4, -0.2, -0.4, 0.03, 0)
  },
  {
    id: 'jimma',
    name: 'Jimma',
    headerLanguage: 'Oromiffa',
    schedule: generateBaseSchedule([11, 39], [6, 47], [10, 7], [12, 44], [1, 51], 'Oromiffa', -0.35, -0.2, -0.4, 0, -0.06)
  }
];
