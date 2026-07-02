import type { World } from "@/context/WorldContext";

export interface SectionMeta {
  id: string;
  label: string;
}

export const SC_SECTIONS: SectionMeta[] = [
  { id: "sc-hero", label: "Hero" },
  { id: "sc-showcase", label: "Showcase" },
  { id: "sc-vault", label: "Vault" },
  { id: "sc-configurator", label: "Configurator" },
  { id: "sc-specs", label: "Specs" },
  { id: "sc-interior", label: "Interior" },
  { id: "sc-sound", label: "Sound" },
  { id: "sc-gallery", label: "Gallery" },
  { id: "sc-comparison", label: "Compare" },
  { id: "sc-booking", label: "Test Drive" },
  { id: "bridge", label: "Bridge" },
];

export const AP_SECTIONS: SectionMeta[] = [
  { id: "ap-hero", label: "Hero" },
  { id: "ap-vault", label: "Vault" },
  { id: "ap-garages", label: "Garages" },
  { id: "ap-drivers", label: "Drivers" },
  { id: "ap-anatomy", label: "Anatomy" },
  { id: "ap-telemetry", label: "Telemetry" },
  { id: "ap-pitstop", label: "Pit Stop" },
  { id: "ap-era", label: "Eras" },
  { id: "ap-circuits", label: "Circuits" },
  { id: "ap-sound", label: "Sound" },
  { id: "bridge", label: "Bridge" },
];

export const sectionsFor = (w: World) =>
  w === "supercar" ? SC_SECTIONS : AP_SECTIONS;
