"use client";

import { useEffect, useState, useCallback } from "react";
import { getAudio } from "@/lib/audio";

export function useAudio() {
  const audio = getAudio();
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const off = audio.onMuteChange(setMuted);
    return () => {
      off();
    };
  }, [audio]);

  const toggle = useCallback(() => audio.toggleMute(), [audio]);
  const sfx = useCallback(
    (t: Parameters<typeof audio.sfx>[0]) => audio.sfx(t),
    [audio]
  );

  return { muted, toggle, sfx, audio };
}
