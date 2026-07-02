export interface Circuit {
  id: string;
  name: string;
  country: string;
  flag: string;
  lat: number;
  lon: number;
  lengthKm: number;
  corners: number;
  drsZones: number;
  lapRecord: string;
  recordHolder: string;
  moment: string;
}

// 24-race calendar with real coordinates and lap records.
export const CIRCUITS: Circuit[] = [
  { id: "bahrain", name: "Bahrain International", country: "Bahrain", flag: "🇧🇭", lat: 26.0325, lon: 50.5106, lengthKm: 5.412, corners: 15, drsZones: 3, lapRecord: "1:31.447", recordHolder: "P. de la Rosa (2005)", moment: "First night race of the season." },
  { id: "jeddah", name: "Jeddah Corniche", country: "Saudi Arabia", flag: "🇸🇦", lat: 21.6319, lon: 39.1044, lengthKm: 6.174, corners: 27, drsZones: 3, lapRecord: "1:30.734", recordHolder: "L. Hamilton (2021)", moment: "Fastest street circuit in F1." },
  { id: "albert-park", name: "Albert Park", country: "Australia", flag: "🇦🇺", lat: -37.8497, lon: 144.968, lengthKm: 5.278, corners: 14, drsZones: 4, lapRecord: "1:19.813", recordHolder: "C. Leclerc (2024)", moment: "Lakeside season opener." },
  { id: "suzuka", name: "Suzuka", country: "Japan", flag: "🇯🇵", lat: 34.8431, lon: 136.541, lengthKm: 5.807, corners: 18, drsZones: 2, lapRecord: "1:30.983", recordHolder: "L. Hamilton (2019)", moment: "Only figure-eight layout in F1." },
  { id: "shanghai", name: "Shanghai International", country: "China", flag: "🇨🇳", lat: 31.3389, lon: 121.22, lengthKm: 5.451, corners: 16, drsZones: 2, lapRecord: "1:32.238", recordHolder: "M. Schumacher (2004)", moment: "Snail-shell turn 1-2-3 complex." },
  { id: "miami", name: "Miami International", country: "USA", flag: "🇺🇸", lat: 25.9581, lon: -80.2389, lengthKm: 5.412, corners: 19, drsZones: 3, lapRecord: "1:29.708", recordHolder: "M. Verstappen (2023)", moment: "Marina built around the track." },
  { id: "imola", name: "Imola", country: "Italy", flag: "🇮🇹", lat: 44.3439, lon: 11.7167, lengthKm: 4.909, corners: 19, drsZones: 1, lapRecord: "1:15.484", recordHolder: "L. Hamilton (2020)", moment: "Old-school anti-clockwise classic." },
  { id: "monaco", name: "Circuit de Monaco", country: "Monaco", flag: "🇲🇨", lat: 43.7347, lon: 7.4206, lengthKm: 3.337, corners: 19, drsZones: 1, lapRecord: "1:12.909", recordHolder: "L. Hamilton (2021)", moment: "The crown jewel. Overtaking near-impossible." },
  { id: "montreal", name: "Gilles Villeneuve", country: "Canada", flag: "🇨🇦", lat: 45.5, lon: -73.5228, lengthKm: 4.361, corners: 14, drsZones: 3, lapRecord: "1:13.078", recordHolder: "V. Bottas (2019)", moment: "Wall of Champions at the final chicane." },
  { id: "barcelona", name: "Barcelona-Catalunya", country: "Spain", flag: "🇪🇸", lat: 41.57, lon: 2.2611, lengthKm: 4.657, corners: 14, drsZones: 2, lapRecord: "1:16.330", recordHolder: "M. Verstappen (2023)", moment: "The ultimate aero test track." },
  { id: "spielberg", name: "Red Bull Ring", country: "Austria", flag: "🇦🇹", lat: 47.2197, lon: 14.7647, lengthKm: 4.318, corners: 10, drsZones: 3, lapRecord: "1:05.619", recordHolder: "C. Sainz (2020)", moment: "Shortest lap on the calendar." },
  { id: "silverstone", name: "Silverstone", country: "United Kingdom", flag: "🇬🇧", lat: 52.0786, lon: -1.0169, lengthKm: 5.891, corners: 18, drsZones: 2, lapRecord: "1:27.097", recordHolder: "M. Verstappen (2020)", moment: "Maggotts-Becketts: the best corner in F1." },
  { id: "hungaroring", name: "Hungaroring", country: "Hungary", flag: "🇭🇺", lat: 47.5789, lon: 19.2486, lengthKm: 4.381, corners: 14, drsZones: 1, lapRecord: "1:16.627", recordHolder: "L. Hamilton (2020)", moment: "Monaco without the walls." },
  { id: "spa", name: "Spa-Francorchamps", country: "Belgium", flag: "🇧🇪", lat: 50.4372, lon: 5.9714, lengthKm: 7.004, corners: 19, drsZones: 2, lapRecord: "1:46.286", recordHolder: "V. Bottas (2018)", moment: "Eau Rouge–Raidillon flat out." },
  { id: "zandvoort", name: "Zandvoort", country: "Netherlands", flag: "🇳🇱", lat: 52.3888, lon: 4.5409, lengthKm: 4.259, corners: 14, drsZones: 2, lapRecord: "1:11.097", recordHolder: "L. Hamilton (2021)", moment: "Banked final corner, orange army." },
  { id: "monza", name: "Monza", country: "Italy", flag: "🇮🇹", lat: 45.6156, lon: 9.2811, lengthKm: 5.793, corners: 11, drsZones: 2, lapRecord: "1:21.046", recordHolder: "R. Barrichello (2004)", moment: "Temple of Speed. Lowest downforce." },
  { id: "baku", name: "Baku City", country: "Azerbaijan", flag: "🇦🇿", lat: 40.3725, lon: 49.8533, lengthKm: 6.003, corners: 20, drsZones: 2, lapRecord: "1:43.009", recordHolder: "C. Leclerc (2019)", moment: "2.2km flat-out blast past the castle." },
  { id: "singapore", name: "Marina Bay", country: "Singapore", flag: "🇸🇬", lat: 1.2914, lon: 103.864, lengthKm: 4.94, corners: 19, drsZones: 3, lapRecord: "1:34.486", recordHolder: "L. Hamilton (2023)", moment: "Brutal heat, two-hour night race." },
  { id: "austin", name: "Circuit of the Americas", country: "USA", flag: "🇺🇸", lat: 30.1328, lon: -97.6411, lengthKm: 5.513, corners: 20, drsZones: 2, lapRecord: "1:36.169", recordHolder: "C. Leclerc (2019)", moment: "Turn 1 uphill braking zone." },
  { id: "mexico", name: "Hermanos Rodríguez", country: "Mexico", flag: "🇲🇽", lat: 19.4042, lon: -99.0907, lengthKm: 4.304, corners: 17, drsZones: 3, lapRecord: "1:17.774", recordHolder: "V. Bottas (2021)", moment: "Stadium section through the baseball arena." },
  { id: "interlagos", name: "Interlagos", country: "Brazil", flag: "🇧🇷", lat: -23.7036, lon: -46.6997, lengthKm: 4.309, corners: 15, drsZones: 2, lapRecord: "1:10.540", recordHolder: "V. Bottas (2018)", moment: "Senna's home. Drama every year." },
  { id: "vegas", name: "Las Vegas Strip", country: "USA", flag: "🇺🇸", lat: 36.1147, lon: -115.173, lengthKm: 6.201, corners: 17, drsZones: 2, lapRecord: "1:35.490", recordHolder: "O. Piastri (2023)", moment: "Racing down the Strip at midnight." },
  { id: "losail", name: "Lusail International", country: "Qatar", flag: "🇶🇦", lat: 25.49, lon: 51.4542, lengthKm: 5.419, corners: 16, drsZones: 1, lapRecord: "1:24.319", recordHolder: "M. Verstappen (2021)", moment: "Fast, flowing, floodlit desert sweeps." },
  { id: "yas", name: "Yas Marina", country: "UAE", flag: "🇦🇪", lat: 24.4672, lon: 54.6031, lengthKm: 5.281, corners: 16, drsZones: 2, lapRecord: "1:26.103", recordHolder: "M. Verstappen (2021)", moment: "Day-to-night finale under the hotel." },
];
