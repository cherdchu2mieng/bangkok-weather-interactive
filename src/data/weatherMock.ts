export interface WeatherData {
  time: string;
  temperature: number;
  realFeel: number;
  pm25: number;
  humidity: number;
  rainChance: number;
  description: string;
}

export const bangkokMay2026: WeatherData[] = [
  {
    time: "06:00",
    temperature: 28,
    realFeel: 30,
    pm25: 14,
    humidity: 75,
    rainChance: 10,
    description: "Clear and Fresh morning"
  },
  {
    time: "10:00",
    temperature: 32,
    realFeel: 36,
    pm25: 18,
    humidity: 68,
    rainChance: 20,
    description: "Hazy sunshine"
  },
  {
    time: "14:00",
    temperature: 37,
    realFeel: 42,
    pm25: 22,
    humidity: 62,
    rainChance: 40,
    description: "Extreme Heat"
  },
  {
    time: "18:00",
    temperature: 34,
    realFeel: 39,
    pm25: 16,
    humidity: 70,
    rainChance: 60,
    description: "Afternoon Thundershowers"
  },
  {
    time: "22:00",
    temperature: 30,
    realFeel: 34,
    pm25: 12,
    humidity: 80,
    rainChance: 30,
    description: "Humid and Calm"
  }
];

export const calculateAX = (heatIndex: number, pm25: number, hasGreenSpace: boolean = false): number => {
  // AX = (HeatIndex weight) + (PM2.5 weight)
  // HeatIndex > 40 is extreme
  // PM2.5 > 25 is moderate
  
  const heatWeight = Math.max(0, (heatIndex - 30) * 2);
  const pmWeight = pm25 * 1.5;
  
  let ax = heatWeight + pmWeight;
  
  if (hasGreenSpace) {
    ax *= 0.8; // 20% reduction for cooling island
  }
  
  return Math.round(ax);
};
