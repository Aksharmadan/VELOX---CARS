"use client";

import CinematicHero from "@/components/ui/CinematicHero";
import MasterCarViewer from "@/components/three/MasterCarViewer";
import { IMAGES } from "@/lib/images";

export default function SCHero() {
  return (
    <CinematicHero
      id="sc-hero"
      kicker="VELOX"
      title="SUPERCAR"
      titleAccent="EXPERIENCE"
      line1="Engineered for those"
      line2="who demand everything."
      image={IMAGES.scHero}
      accentVar="var(--supercar)"
      engineVariant="supercar"
      rightVisual={
        <MasterCarViewer
          modelPath="/models/supercar.glb"
          paintColor="#1a237e"
          paintFinish="metallic"
          world="supercar"
          enableFloat
          showFloor={false}
          cameraPosition={[4.5, 1.6, 6]}
        />
      }
      buttons={[
        { label: "CONFIGURE", to: "sc-configurator", primary: true },
        { label: "WATCH FILM", to: "sc-gallery" },
      ]}
    />
  );
}
