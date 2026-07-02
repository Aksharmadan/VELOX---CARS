"use client";

import CinematicHero from "@/components/ui/CinematicHero";
import MasterCarViewer from "@/components/three/MasterCarViewer";
import LightsOutSequence from "@/components/canvas/LightsOutSequence";
import { IMAGES } from "@/lib/images";

export default function APHero() {
  return (
    <CinematicHero
      id="ap-hero"
      kicker="APEX"
      title="FORMULA ONE"
      titleAccent="RACE"
      line1="Every millisecond"
      line2="writes history."
      image={IMAGES.apHero}
      accentVar="var(--apex)"
      engineVariant="f1"
      overlay={<LightsOutSequence />}
      rightVisual={
        <MasterCarViewer
          modelPath="/models/f1car.glb"
          paintColor="#15151c"
          paintFinish="gloss"
          world="apex"
          enableFloat
          showFloor
          cameraPosition={[4, 1.4, 6]}
        />
      }
      buttons={[
        { label: "EXPLORE TEAMS", to: "ap-garages", primary: true },
        { label: "RACE HISTORY", to: "ap-era" },
      ]}
    />
  );
}
