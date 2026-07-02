"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  useRef,
  type ReactNode,
} from "react";
import { runWorldTransition } from "@/lib/world-transition";
import { scrollToTop } from "@/lib/lenis";

export type World = "supercar" | "apex";

interface WorldContextValue {
  world: World;
  entered: boolean;
  transitioning: boolean;
  enter: (world: World) => void;
  switchWorld: (target?: World, scrollTop?: boolean) => void;
}

const WorldContext = createContext<WorldContextValue | null>(null);

export function WorldProvider({ children }: { children: ReactNode }) {
  const [world, setWorld] = useState<World>("supercar");
  const [entered, setEntered] = useState(false);
  const [transitioning, setTransitioning] = useState(false);
  const lock = useRef(false);

  const enter = useCallback((w: World) => {
    setWorld(w);
    document.documentElement.setAttribute("data-world", w);
    runWorldTransition(w === "apex" ? "supercar" : "apex", w, { instant: true });
    setEntered(true);
    // start at the hero, not wherever the browser restored scroll
    requestAnimationFrame(() => {
      window.scrollTo(0, 0);
      scrollToTop(true);
    });
  }, []);

  const switchWorld = useCallback(
    (target?: World, scrollTop = true) => {
      if (lock.current) return;
      const next: World =
        target ?? (world === "supercar" ? "apex" : "supercar");
      if (next === world) return;
      lock.current = true;
      setTransitioning(true);
      runWorldTransition(world, next, {
        onMidpoint: () => {
          setWorld(next);
          if (scrollTop) scrollToTop(true);
        },
        onComplete: () => {
          setTransitioning(false);
          lock.current = false;
        },
      });
    },
    [world]
  );

  return (
    <WorldContext.Provider
      value={{ world, entered, transitioning, enter, switchWorld }}
    >
      {children}
    </WorldContext.Provider>
  );
}

export function useWorld() {
  const ctx = useContext(WorldContext);
  if (!ctx) throw new Error("useWorld must be used within WorldProvider");
  return ctx;
}
