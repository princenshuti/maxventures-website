"use client";

import { Canvas } from "@react-three/fiber";
import type { MotionValue } from "framer-motion";
import { tourStops } from "@/content/tour";
import { BuildingScene, CameraRig } from "./BuildingScene";

export default function BuildingCanvas({ progress }: { progress: MotionValue<number> }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ fov: 45, position: tourStops[0].cam, near: 0.1, far: 130 }}
      gl={{ antialias: true, alpha: false }}
      onCreated={({ gl }) => gl.setClearColor("#070b18")}
      style={{ position: "absolute", inset: 0 }}
      aria-hidden="true"
    >
      <CameraRig progress={progress} />
      <BuildingScene progress={progress} />
    </Canvas>
  );
}
