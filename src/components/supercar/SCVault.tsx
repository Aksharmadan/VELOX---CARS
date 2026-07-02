"use client";

import Vault from "@/components/ui/Vault";
import { SC_VAULT } from "@/data/vault";

export default function SCVault() {
  return (
    <Vault
      id="sc-vault"
      world="supercar"
      modelPath="/models/supercar_generated.glb"
      title="SUPERCAR VAULT"
      subtitle="Six machines. Each a masterpiece."
      cars={SC_VAULT}
      accentVar="var(--supercar)"
      ctaLabel="CONFIGURE"
      ctaTarget="sc-configurator"
    />
  );
}
