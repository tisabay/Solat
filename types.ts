
export enum PrayerType {
  FAJR = 'Fajr',
  DHUHR = 'Dhuhr',
  ASR = 'Asr',
  MAGHRIB = 'Maghrib',
  ISHA = 'Isha'
}

export interface PrayerTimes {
  fajr: string;
  dhuhr: string;
  asr: string;
  maghrib: string;
  isha: string;
}

export interface DaySchedule extends PrayerTimes {
  ramadanDay: number;
  dateEt: string;
  dateGreg: string;
  dayOfWeek: string;
}

export interface CityData {
  id: string;
  name: string;
  schedule: DaySchedule[];
  headerLanguage: 'Amharic' | 'Oromiffa' | 'English' | 'Somali';
}
