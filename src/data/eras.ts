export interface Era {
  year: string;
  car: string;
  engine: string;
  desc: string;
  tone: string; // background tint
  // parametric shape descriptors used by the morphing car
  length: number;
  width: number;
  height: number;
  noseLength: number;
  wingSize: number;
  pitch: number; // engine audio pitch (Hz fundamental)
}

export const ERAS: Era[] = [
  {
    year: "1950",
    car: "Alfa Romeo 158",
    engine: "1.5L Supercharged Inline-8",
    desc: "Long, cigar-shaped, narrow. Chrome nosecone. Drivers in shirtsleeves.",
    tone: "#3a2c18",
    length: 1.55, width: 0.62, height: 0.5, noseLength: 0.6, wingSize: 0,
    pitch: 130,
  },
  {
    year: "1970",
    car: "Lotus 49",
    engine: "3.0L Ford Cosworth DFV V8",
    desc: "Aerofoils appear. Wider stance. The wing era begins.",
    tone: "#3d3416",
    length: 1.45, width: 0.78, height: 0.46, noseLength: 0.45, wingSize: 0.5,
    pitch: 220,
  },
  {
    year: "1980",
    car: "Brabham BT52",
    engine: "1.5L BMW Turbo Inline-4",
    desc: "Shorter, lower, dart-shaped. Turbo bulge. 1300hp in qualifying.",
    tone: "#2a1638",
    length: 1.38, width: 0.86, height: 0.4, noseLength: 0.4, wingSize: 0.7,
    pitch: 380,
  },
  {
    year: "1994",
    car: "Williams FW16",
    engine: "3.5L Renault V10",
    desc: "Sleek, full carbon, high nose. The screaming V10 era dawns.",
    tone: "#1c2230",
    length: 1.5, width: 0.9, height: 0.42, noseLength: 0.5, wingSize: 0.8,
    pitch: 520,
  },
  {
    year: "2004",
    car: "Ferrari F2004",
    engine: "3.0L V10, 19,000 rpm",
    desc: "Complex aero, large bargeboards. Arguably the fastest F1 car ever.",
    tone: "#231a1a",
    length: 1.55, width: 0.92, height: 0.4, noseLength: 0.52, wingSize: 0.95,
    pitch: 640,
  },
  {
    year: "2014",
    car: "Mercedes W05",
    engine: "1.6L V6 Turbo Hybrid",
    desc: "Shark fin, turbo hump, narrow nose. The hybrid dynasty begins.",
    tone: "#16181c",
    length: 1.6, width: 0.95, height: 0.43, noseLength: 0.55, wingSize: 0.9,
    pitch: 300,
  },
  {
    year: "2022",
    car: "Red Bull RB18",
    engine: "1.6L V6 Turbo Hybrid",
    desc: "Wide body, 18-inch wheels, ground-effect floor. Downforce reborn.",
    tone: "#0a0a0c",
    length: 1.68, width: 1.0, height: 0.42, noseLength: 0.58, wingSize: 1.0,
    pitch: 330,
  },
];

export interface AnatomyPart {
  id: string;
  name: string;
  detail: string;
}
export const ANATOMY_PARTS: AnatomyPart[] = [
  { id: "frontwing", name: "Front Wing", detail: "Multi-element carbon wing. Generates ~30% of total downforce and directs airflow around the front tyres." },
  { id: "halo", name: "Halo", detail: "Titanium safety structure. Withstands 12 tonnes — the weight of a London bus — without deforming." },
  { id: "suspension", name: "Suspension", detail: "Pushrod/pullrod carbon wishbones. Inboard torsion bars; near-zero travel for aero stability." },
  { id: "floor", name: "Floor", detail: "The single most important aero surface. Ground-effect Venturi tunnels suck the car to the track." },
  { id: "diffuser", name: "Diffuser", detail: "Expands and accelerates underbody airflow, multiplying floor downforce at the rear." },
  { id: "rearwing", name: "Rear Wing", detail: "Two-element wing producing high downforce. Houses the DRS actuator." },
  { id: "drs", name: "DRS System", detail: "Drag Reduction System. Opens the upper flap to cut drag and add ~10–12 kph on straights." },
  { id: "tires", name: "Tyres", detail: "Pirelli 18-inch slicks. Compounds: Soft (red), Medium (yellow), Hard (white). Peak grip in a tiny temp window." },
  { id: "mguk", name: "MGU-K", detail: "Recovers braking energy, deploys up to 161 hp for ~33s/lap. Kinetic hybrid." },
  { id: "mguh", name: "MGU-H", detail: "Harvests heat energy from the turbo, eliminates lag and charges the battery. Banned from 2026." },
  { id: "turbo", name: "Turbocharger", detail: "Single turbo spun by exhaust gases to ~125,000 rpm, force-feeding the 1.6L V6." },
  { id: "wheel", name: "Steering Wheel", detail: "Over 25 buttons and dials. Costs ~$50,000. Controls brake bias, diff, ERS modes and more." },
  { id: "brakes", name: "Brake System", detail: "Carbon-carbon discs glowing at 1,000°C. Decelerates from 200→0 kph in under 2.5 seconds." },
  { id: "sidepods", name: "Sidepods", detail: "House the radiators and channel airflow to the floor and rear. The signature of each team's concept." },
];
