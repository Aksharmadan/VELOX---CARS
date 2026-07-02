"use client";

import { AnimatePresence } from "motion/react";
import { useWorld } from "@/context/WorldContext";
import VeloxIntro from "@/components/intro/VeloxIntro";
import Navbar from "@/components/ui/Navbar";
import ScrollProgress from "@/components/ui/ScrollProgress";
import Footer from "@/components/ui/Footer";
import WorldBridge from "@/components/bridge/WorldBridge";
import SectionReveal from "@/components/ui/SectionReveal";

// supercar world
import SCHero from "@/components/supercar/SCHero";
import SCShowcase from "@/components/supercar/SCShowcase";
import SCVault from "@/components/supercar/SCVault";
import SCConfigurator from "@/components/supercar/SCConfigurator";
import SCSpecs from "@/components/supercar/SCSpecs";
import SCInterior from "@/components/supercar/SCInterior";
import SCSoundStudio from "@/components/supercar/SCSoundStudio";
import SCGallery from "@/components/supercar/SCGallery";
import SCComparison from "@/components/supercar/SCComparison";
import SCBooking from "@/components/supercar/SCBooking";

// apex world
import APHero from "@/components/apex/APHero";
import APVault from "@/components/apex/APVault";
import APGarages from "@/components/apex/APGarages";
import APDrivers from "@/components/apex/APDrivers";
import APAnatomy from "@/components/apex/APAnatomy";
import APTelemetry from "@/components/apex/APTelemetry";
import APPitStop from "@/components/apex/APPitStop";
import APEraTimeline from "@/components/apex/APEraTimeline";
import APCircuitMap from "@/components/apex/APCircuitMap";
import APSoundStudio from "@/components/apex/APSoundStudio";

export default function Page() {
  const { entered, world } = useWorld();

  return (
    <>
      <AnimatePresence>{!entered && <VeloxIntro />}</AnimatePresence>

      {entered && (
        <>
          <ScrollProgress />
          <Navbar />
          <main key={world}>
            {world === "supercar" ? (
              <>
                <SCHero />
                <SCShowcase />
                <SCVault />
                <SectionReveal index={1}><SCConfigurator /></SectionReveal>
                <SectionReveal index={2}><SCSpecs /></SectionReveal>
                <SCInterior />
                <SectionReveal index={3}><SCSoundStudio /></SectionReveal>
                <SCGallery />
                <SectionReveal index={4}><SCComparison /></SectionReveal>
                <SectionReveal index={5}><SCBooking /></SectionReveal>
              </>
            ) : (
              <>
                <APHero />
                <APVault />
                <SectionReveal index={1}><APGarages /></SectionReveal>
                <SectionReveal index={2}><APDrivers /></SectionReveal>
                <APAnatomy />
                <SectionReveal index={3}><APTelemetry /></SectionReveal>
                <SectionReveal index={4}><APPitStop /></SectionReveal>
                <APEraTimeline />
                <APCircuitMap />
                <SectionReveal index={5}><APSoundStudio /></SectionReveal>
              </>
            )}
            <WorldBridge />
          </main>
          <Footer />
        </>
      )}
    </>
  );
}
