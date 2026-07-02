"use client";

import Vault from "@/components/ui/Vault";
import { AP_VAULT } from "@/data/vault";

export default function APVault() {
  return (
    <Vault
      id="ap-vault"
      world="apex"
      modelPath="/models/f1car.glb"
      title="F1 VAULT"
      subtitle="The cars that defined Formula One."
      cars={AP_VAULT}
      accentVar="var(--apex)"
      ctaLabel="INSPECT"
      ctaTarget="ap-anatomy"
    />
  );
}
