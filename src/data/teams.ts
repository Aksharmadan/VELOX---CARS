export interface Team {
  id: string;
  name: string;
  color: string;
  color2: string;
  principal: string;
  drivers: string[];
  titles: number;
  titleYears: string;
  base: string;
  founded: number;
}

export const TEAMS: Team[] = [
  {
    id: "ferrari",
    name: "Ferrari",
    color: "#DC0000",
    color2: "#ffeb00",
    principal: "Frédéric Vasseur",
    drivers: ["Charles Leclerc", "Carlos Sainz"],
    titles: 16,
    titleYears: "1961–2008 (16 constructors')",
    base: "Maranello, Italy",
    founded: 1950,
  },
  {
    id: "redbull",
    name: "Red Bull Racing",
    color: "#3671C6",
    color2: "#e8002d",
    principal: "Christian Horner",
    drivers: ["Max Verstappen", "Sergio Pérez"],
    titles: 6,
    titleYears: "2010–13, 2022–23",
    base: "Milton Keynes, UK",
    founded: 2005,
  },
  {
    id: "mercedes",
    name: "Mercedes-AMG",
    color: "#00D2BE",
    color2: "#c0c0c0",
    principal: "Toto Wolff",
    drivers: ["George Russell", "Kimi Antonelli"],
    titles: 8,
    titleYears: "2014–2021",
    base: "Brackley, UK",
    founded: 2010,
  },
  {
    id: "mclaren",
    name: "McLaren",
    color: "#FF8000",
    color2: "#47c7fc",
    principal: "Andrea Stella",
    drivers: ["Lando Norris", "Oscar Piastri"],
    titles: 9,
    titleYears: "1974–1991, 1998, 2024",
    base: "Woking, UK",
    founded: 1963,
  },
  {
    id: "alpine",
    name: "Alpine",
    color: "#FF87BC",
    color2: "#0093cc",
    principal: "Bruno Famin",
    drivers: ["Pierre Gasly", "Jack Doohan"],
    titles: 2,
    titleYears: "2005–2006 (as Renault)",
    base: "Enstone, UK",
    founded: 1986,
  },
  {
    id: "aston",
    name: "Aston Martin",
    color: "#358C75",
    color2: "#cedc00",
    principal: "Mike Krack",
    drivers: ["Fernando Alonso", "Lance Stroll"],
    titles: 0,
    titleYears: "—",
    base: "Silverstone, UK",
    founded: 2021,
  },
];
