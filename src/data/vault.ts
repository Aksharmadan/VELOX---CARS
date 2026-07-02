export interface VaultCar {
  id: string;
  brand: string;
  model: string;
  color: string; // paint applied to the 3D model
  meta: string; // year / era
  stats: { k: string; v: string }[];
  note?: string;
}

export const SC_VAULT: VaultCar[] = [
  { id: "huracan", brand: "Lamborghini", model: "Huracán STO", color: "#FF6B00", meta: "2023", stats: [{ k: "POWER", v: "640 hp" }, { k: "0–100", v: "3.0 s" }, { k: "TOP", v: "310 kph" }], note: "The track on the road." },
  { id: "sf90", brand: "Ferrari", model: "SF90 Stradale", color: "#DC0000", meta: "2023", stats: [{ k: "POWER", v: "1000 hp" }, { k: "0–100", v: "2.5 s" }, { k: "TOP", v: "340 kph" }], note: "A thousand reasons to go faster." },
  { id: "gt3rs", brand: "Porsche", model: "911 GT3 RS", color: "#e8e8ee", meta: "2023", stats: [{ k: "POWER", v: "525 hp" }, { k: "0–100", v: "3.2 s" }, { k: "TOP", v: "296 kph" }], note: "Precision is an obsession." },
  { id: "720s", brand: "McLaren", model: "720S Spider", color: "#FF8C00", meta: "2023", stats: [{ k: "POWER", v: "720 hp" }, { k: "0–100", v: "2.9 s" }, { k: "TOP", v: "325 kph" }], note: "Driven by obsession." },
  { id: "chiron", brand: "Bugatti", model: "Chiron Super Sport", color: "#1a1a3e", meta: "2023", stats: [{ k: "POWER", v: "1600 hp" }, { k: "0–100", v: "2.4 s" }, { k: "TOP", v: "440 kph" }], note: "Nothing else exists." },
  { id: "db12", brand: "Aston Martin", model: "DB12", color: "#0c5a3a", meta: "2023", stats: [{ k: "POWER", v: "680 hp" }, { k: "0–100", v: "3.6 s" }, { k: "TOP", v: "325 kph" }], note: "The world's first super tourer." },
];

export const AP_VAULT: VaultCar[] = [
  { id: "f2004", brand: "Ferrari", model: "F2004", color: "#DC0000", meta: "2004", stats: [{ k: "TITLES", v: "WCC" }, { k: "ENGINE", v: "V10" }, { k: "WINS", v: "15" }], note: "The greatest F1 car ever." },
  { id: "rb19", brand: "Red Bull", model: "RB19", color: "#1E41FF", meta: "2023", stats: [{ k: "TITLES", v: "WCC" }, { k: "ENGINE", v: "V6 Hybrid" }, { k: "WINS", v: "21" }], note: "Four championships in a row." },
  { id: "w11", brand: "Mercedes", model: "W11", color: "#00D2BE", meta: "2020", stats: [{ k: "TITLES", v: "WCC" }, { k: "ENGINE", v: "V6 Hybrid" }, { k: "WINS", v: "13" }], note: "The dominant hybrid era car." },
  { id: "mp44", brand: "McLaren", model: "MP4/4", color: "#FF8000", meta: "1988", stats: [{ k: "TITLES", v: "WCC" }, { k: "ENGINE", v: "Honda V6T" }, { k: "WINS", v: "15/16" }], note: "Fifteen of sixteen races won." },
  { id: "fw14b", brand: "Williams", model: "FW14B", color: "#005AFF", meta: "1992", stats: [{ k: "TITLES", v: "WCC" }, { k: "ENGINE", v: "Renault V10" }, { k: "WINS", v: "10" }], note: "Active suspension pioneer." },
  { id: "lotus49", brand: "Lotus", model: "49", color: "#1B5E20", meta: "1967", stats: [{ k: "TITLES", v: "WCC" }, { k: "ENGINE", v: "Ford DFV" }, { k: "WINS", v: "First DFV" }], note: "The first car with a DFV engine." },
];
