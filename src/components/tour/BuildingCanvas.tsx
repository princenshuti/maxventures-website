"use client";

import { Canvas } from "@react-three/fiber";
import type { MotionValue } from "framer-motion";
import type { Locale } from "@/lib/i18n";
import { tourStops } from "@/content/tour";
import { BuildingScene, CameraRig } from "./BuildingScene";

export default function BuildingCanvas({
  progress,
  active,
  locale,
  paused = false,
}: {
  progress: MotionValue<number>;
  active: number;
  locale: Locale;
  /** Stops the WebGL render loop while the tour is off-screen. */
  paused?: boolean;
}) {
  return (
    <Canvas
      frameloop={paused ? "never" : "always"}
      dpr={[1, 1.5]}
      camera={{ fov: 45, position: tourStops[0].cam, near: 0.1, far: 130 }}
      gl={{ antialias: true, alpha: false }}
      onCreated={({ gl }) => gl.setClearColor("#070b18")}
      style={{ position: "absolute", inset: 0 }}
      aria-hidden="true"
    >
      <CameraRig progress={progress} />
      <BuildingScene progress={progress} active={active} locale={locale} />
    </Canvas>
  );
}
