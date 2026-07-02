export interface Driver {
  id: string;
  name: string;
  number: number;
  team: string;
  teamColor: string;
  country: string;
  flag: string;
  wins: number;
  poles: number;
  podiums: number;
  titles: number;
  favoriteCircuit: string;
  quote: string;
  winCountries: string[];
}

export const DRIVERS: Driver[] = [
  {
    id: "verstappen", name: "Max Verstappen", number: 1, team: "Red Bull Racing", teamColor: "#3671C6",
    country: "Netherlands", flag: "🇳🇱", wins: 63, poles: 40, podiums: 111, titles: 4,
    favoriteCircuit: "Spa-Francorchamps", quote: "I don't like losing.",
    winCountries: ["Netherlands", "Belgium", "Austria", "Spain", "Italy", "Japan", "USA", "Brazil", "Mexico", "UAE", "Bahrain", "Saudi Arabia"],
  },
  {
    id: "hamilton", name: "Lewis Hamilton", number: 44, team: "Mercedes-AMG", teamColor: "#00D2BE",
    country: "United Kingdom", flag: "🇬🇧", wins: 104, poles: 104, podiums: 201, titles: 7,
    favoriteCircuit: "Silverstone", quote: "Still I rise.",
    winCountries: ["UK", "Germany", "Italy", "Spain", "Hungary", "Canada", "USA", "Brazil", "Japan", "China", "Australia", "Bahrain"],
  },
  {
    id: "leclerc", name: "Charles Leclerc", number: 16, team: "Ferrari", teamColor: "#DC0000",
    country: "Monaco", flag: "🇲🇨", wins: 8, poles: 24, podiums: 43, titles: 0,
    favoriteCircuit: "Monaco", quote: "Never give up.",
    winCountries: ["Belgium", "Italy", "Austria", "Monaco", "USA", "UK"],
  },
  {
    id: "norris", name: "Lando Norris", number: 4, team: "McLaren", teamColor: "#FF8000",
    country: "United Kingdom", flag: "🇬🇧", wins: 6, poles: 8, podiums: 26, titles: 0,
    favoriteCircuit: "Spa-Francorchamps", quote: "I just love racing.",
    winCountries: ["USA", "Netherlands", "Singapore", "UAE"],
  },
  {
    id: "russell", name: "George Russell", number: 63, team: "Mercedes-AMG", teamColor: "#00D2BE",
    country: "United Kingdom", flag: "🇬🇧", wins: 3, poles: 2, podiums: 17, titles: 0,
    favoriteCircuit: "Interlagos", quote: "Every race is a lesson.",
    winCountries: ["Brazil", "Austria", "USA"],
  },
  {
    id: "sainz", name: "Carlos Sainz", number: 55, team: "Ferrari", teamColor: "#DC0000",
    country: "Spain", flag: "🇪🇸", wins: 3, poles: 6, podiums: 36, titles: 0,
    favoriteCircuit: "Monza", quote: "Smooth and consistent.",
    winCountries: ["UK", "Singapore", "Australia", "Mexico"],
  },
];
