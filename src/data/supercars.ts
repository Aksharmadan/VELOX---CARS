export interface Supercar {
  id: string;
  name: string;
  maker: string;
  engine: string;
  layout: string;
  power: number; // hp
  torque: number; // Nm
  topSpeed: number; // kph
  zeroTo100: number; // s
  weight: number; // kg
  priceCr: number; // ₹ crore
  redline: number; // rpm
  transmission: string;
  drivetrain: string;
  accent: string;
}

export const SUPERCARS: Supercar[] = [
  {
    id: "velox-aria",
    name: "VELOX ARIA",
    maker: "Aventador-class V12",
    engine: "6.5L NA V12",
    layout: "Mid-engine, longitudinal",
    power: 830,
    torque: 760,
    topSpeed: 355,
    zeroTo100: 2.7,
    weight: 1380,
    priceCr: 12.4,
    redline: 9000,
    transmission: "7-speed ISR single-clutch",
    drivetrain: "AWD",
    accent: "#1a2b6b",
  },
  {
    id: "velox-furia",
    name: "VELOX FURIA",
    maker: "Track-bred coupe",
    engine: "4.0L Twin-Turbo V8",
    layout: "Mid-engine, transverse",
    power: 720,
    torque: 770,
    topSpeed: 340,
    zeroTo100: 2.9,
    weight: 1290,
    priceCr: 8.9,
    redline: 8000,
    transmission: "8-speed DCT",
    drivetrain: "RWD",
    accent: "#8a1010",
  },
  {
    id: "velox-strada",
    name: "VELOX STRADA",
    maker: "Grand tourer",
    engine: "6.3L NA V12",
    layout: "Front-mid engine",
    power: 690,
    torque: 697,
    topSpeed: 335,
    zeroTo100: 3.1,
    weight: 1630,
    priceCr: 7.2,
    redline: 8500,
    transmission: "8-speed DCT",
    drivetrain: "RWD",
    accent: "#0c3b2e",
  },
  {
    id: "velox-corsa",
    name: "VELOX CORSA",
    maker: "Hybrid hypercar",
    engine: "4.0L TT V8 + 3x e-motor",
    layout: "Mid-engine hybrid",
    power: 1000,
    torque: 900,
    topSpeed: 350,
    zeroTo100: 2.5,
    weight: 1450,
    priceCr: 18.6,
    redline: 8500,
    transmission: "8-speed DCT",
    drivetrain: "AWD",
    accent: "#3a3a3f",
  },
  {
    id: "velox-tempesta",
    name: "VELOX TEMPESTA",
    maker: "Open-top roadster",
    engine: "5.2L NA V10",
    layout: "Mid-engine",
    power: 640,
    torque: 600,
    topSpeed: 325,
    zeroTo100: 3.0,
    weight: 1520,
    priceCr: 6.1,
    redline: 8700,
    transmission: "7-speed DCT",
    drivetrain: "AWD",
    accent: "#b06a00",
  },
  {
    id: "velox-nero",
    name: "VELOX NERO",
    maker: "Limited track edition",
    engine: "6.5L NA V12",
    layout: "Mid-engine",
    power: 780,
    torque: 720,
    topSpeed: 350,
    zeroTo100: 2.8,
    weight: 1240,
    priceCr: 21.0,
    redline: 9500,
    transmission: "7-speed ISR",
    drivetrain: "RWD",
    accent: "#101014",
  },
];

export interface PaintOption {
  id: string;
  name: string;
  hex: string;
  finish: "Metallic" | "Matte" | "Satin";
  priceCr: number;
}
export const PAINTS: PaintOption[] = [
  { id: "midnight", name: "Midnight Blue", hex: "#16224d", finish: "Metallic", priceCr: 0 },
  { id: "obsidian", name: "Obsidian Black", hex: "#0a0a0c", finish: "Metallic", priceCr: 0.12 },
  { id: "glacier", name: "Glacier White", hex: "#e8e8ec", finish: "Satin", priceCr: 0.18 },
  { id: "volcano", name: "Volcano Red", hex: "#b21010", finish: "Metallic", priceCr: 0.22 },
  { id: "champagne", name: "Champagne Gold", hex: "#c9a84c", finish: "Matte", priceCr: 0.34 },
  { id: "brg", name: "British Racing Green", hex: "#0c3b2e", finish: "Metallic", priceCr: 0.16 },
];

export const WHEELS = [
  { id: "turbine", name: "Turbine", spokes: 10, priceCr: 0 },
  { id: "mesh", name: "Mesh", spokes: 20, priceCr: 0.14 },
  { id: "forged", name: "Forged", spokes: 5, priceCr: 0.28 },
  { id: "carbon", name: "Carbon Center-Lock", spokes: 7, priceCr: 0.46 },
  { id: "classic", name: "Classic", spokes: 16, priceCr: 0.1 },
];

export const CALIPER_COLORS = [
  { id: "red", name: "Red", hex: "#d11414" },
  { id: "yellow", name: "Yellow", hex: "#e8c200" },
  { id: "blue", name: "Blue", hex: "#1657d1" },
  { id: "black", name: "Black", hex: "#16161a" },
  { id: "silver", name: "Silver", hex: "#b8b8be" },
  { id: "gold", name: "Gold", hex: "#c9a84c" },
];

export const INTERIOR_COLORS = [
  { id: "obsidian", name: "Obsidian Black", hex: "#16161a" },
  { id: "saddle", name: "Saddle Tan", hex: "#8a5a2b" },
  { id: "ivory", name: "Ivory White", hex: "#e8e2d4" },
  { id: "racing", name: "Racing Red", hex: "#8a1010" },
];

export const SEAT_MATERIALS = [
  { id: "leather", name: "Full Leather", priceCr: 0 },
  { id: "alcantara", name: "Alcantara", priceCr: 0.22 },
  { id: "carbon", name: "Carbon Shell + Leather", priceCr: 0.55 },
  { id: "twotone", name: "Two-tone Sport", priceCr: 0.18 },
];

export const AMBIENT_LIGHTS = [
  { id: "off", name: "Off", hex: "#000000" },
  { id: "arctic", name: "Arctic White", hex: "#dfe8ff" },
  { id: "sunset", name: "Sunset Gold", hex: "#c9a84c" },
  { id: "midnight", name: "Midnight Blue", hex: "#2a4cff" },
  { id: "racing", name: "Racing Red", hex: "#e8002d" },
];
