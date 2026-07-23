"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import type { MotionValue } from "framer-motion";
import { tourStops } from "@/content/tour";

const N = tourStops.length;
const BLUE = "#2f6bf0";
const LIGHTBLUE = "#8fb0ff";
const VIOLET = "#8b5cf6";
const ORANGE = "#f97316";
const CLOUD_POS = new THREE.Vector3(0, 16, 0);

/** How "active" stop i is at scroll position t (0..1). */
function activity(i: number, t: number) {
  return THREE.MathUtils.clamp(1 - Math.abs(t * (N - 1) - i) * 1.4, 0, 1);
}

/* ── Primitives ──────────────────────────────────────────── */

function WireBox({
  size,
  position,
  rotation,
  edgeColor = BLUE,
  edgeOpacity = 0.8,
  fillColor = "#0b1322",
  fillOpacity = 0.05,
}: {
  size: [number, number, number];
  position: [number, number, number];
  rotation?: [number, number, number];
  edgeColor?: string;
  edgeOpacity?: number;
  fillColor?: string;
  fillOpacity?: number;
}) {
  const [w, h, d] = size;
  const geos = useMemo(() => {
    const box = new THREE.BoxGeometry(w, h, d);
    return { box, edges: new THREE.EdgesGeometry(box) };
  }, [w, h, d]);
  return (
    <group position={position} rotation={rotation}>
      <mesh geometry={geos.box}>
        <meshBasicMaterial color={fillColor} transparent opacity={fillOpacity} depthWrite={false} />
      </mesh>
      <lineSegments geometry={geos.edges}>
        <lineBasicMaterial color={edgeColor} transparent opacity={edgeOpacity} />
      </lineSegments>
    </group>
  );
}

/* ── Camera rig: flies a smooth curve through the stops ──── */

export function CameraRig({ progress }: { progress: MotionValue<number> }) {
  const curves = useMemo(() => {
    const cam = new THREE.CatmullRomCurve3(tourStops.map((s) => new THREE.Vector3(...s.cam)));
    const look = new THREE.CatmullRomCurve3(tourStops.map((s) => new THREE.Vector3(...s.look)));
    cam.curveType = "centripetal";
    look.curveType = "centripetal";
    return { cam, look };
  }, []);
  const smoothT = useRef(0);
  const lookTarget = useRef(new THREE.Vector3());

  useFrame((state, delta) => {
    const t = THREE.MathUtils.clamp(progress.get(), 0, 1);
    smoothT.current = THREE.MathUtils.damp(smoothT.current, t, 4, delta);
    curves.cam.getPoint(smoothT.current, state.camera.position);
    curves.look.getPoint(smoothT.current, lookTarget.current);
    state.camera.lookAt(lookTarget.current);
  });
  return null;
}

/* ── Animated details ────────────────────────────────────── */

function RackPips({ position }: { position: [number, number, number] }) {
  const mats = useRef<THREE.MeshBasicMaterial[]>([]);
  useFrame(({ clock }) => {
    mats.current.forEach((m, i) => {
      if (m) m.opacity = 0.45 + 0.45 * Math.abs(Math.sin(clock.elapsedTime * 2.4 + i * 1.7));
    });
  });
  return (
    <group position={position}>
      {[0, 1, 2].map((i) => (
        <mesh key={i} position={[0, 0.35 + i * 0.45, 0.47]}>
          <boxGeometry args={[0.45, 0.09, 0.02]} />
          <meshBasicMaterial
            ref={(m) => {
              if (m) mats.current[i] = m;
            }}
            color={LIGHTBLUE}
            transparent
          />
        </mesh>
      ))}
    </group>
  );
}

function RoofFan({ position }: { position: [number, number, number] }) {
  const fan = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (fan.current) fan.current.rotation.y += delta * 3.2;
  });
  return (
    <group position={position}>
      <group ref={fan}>
        <mesh>
          <boxGeometry args={[1.15, 0.05, 0.16]} />
          <meshBasicMaterial color={LIGHTBLUE} transparent opacity={0.85} />
        </mesh>
        <mesh rotation={[0, Math.PI / 2, 0]}>
          <boxGeometry args={[1.15, 0.05, 0.16]} />
          <meshBasicMaterial color={LIGHTBLUE} transparent opacity={0.85} />
        </mesh>
      </group>
    </group>
  );
}

function GateBarrier() {
  const arm = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (arm.current) {
      // slow open-close cycle
      const c = (Math.sin(clock.elapsedTime * 0.5) + 1) / 2;
      arm.current.rotation.z = -c * 1.1;
    }
  });
  return (
    <group position={[-2.3, 1.35, 13.5]}>
      <group ref={arm}>
        <mesh position={[2.3, 0, 0]}>
          <boxGeometry args={[4.6, 0.1, 0.1]} />
          <meshBasicMaterial color={ORANGE} transparent opacity={0.95} />
        </mesh>
      </group>
    </group>
  );
}

function CameraPole({ position, lean }: { position: [number, number, number]; lean: number }) {
  return (
    <group position={position}>
      <mesh position={[0, 1.5, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 3, 8]} />
        <meshBasicMaterial color={BLUE} transparent opacity={0.7} />
      </mesh>
      <mesh position={[lean * 0.25, 3.05, 0]} rotation={[0, 0, -lean * 0.5]}>
        <boxGeometry args={[0.34, 0.16, 0.16]} />
        <meshBasicMaterial color={LIGHTBLUE} transparent opacity={0.95} />
      </mesh>
      <mesh position={[lean * 0.7, 2.3, 0]} rotation={[0, 0, lean * 0.5]}>
        <coneGeometry args={[0.55, 1.7, 12, 1, true]} />
        <meshBasicMaterial
          color={ORANGE}
          transparent
          opacity={0.1}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

function PulseRing({
  position,
  color = LIGHTBLUE,
  speed = 1,
}: {
  position: [number, number, number];
  color?: string;
  speed?: number;
}) {
  const mesh = useRef<THREE.Mesh>(null);
  const mat = useRef<THREE.MeshBasicMaterial>(null);
  useFrame(({ clock }) => {
    const c = (clock.elapsedTime * speed) % 1;
    if (mesh.current) mesh.current.scale.setScalar(0.4 + c * 1.4);
    if (mat.current) mat.current.opacity = 0.5 * (1 - c);
  });
  return (
    <mesh ref={mesh} position={position} rotation={[-Math.PI / 2, 0, 0]}>
      <ringGeometry args={[0.34, 0.4, 32]} />
      <meshBasicMaterial
        ref={mat}
        color={color}
        transparent
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

/* ── Zone highlight halos (driven by scroll progress) ────── */

const HALOS: { pos: [number, number, number]; scale: number }[] = [
  { pos: [0, 0.08, 13.5], scale: 3.2 },
  { pos: [15, 0.08, 0.5], scale: 4 },
  { pos: [-5.5, 0.12, -2.6], scale: 2.4 },
  { pos: [2, 3.22, 0], scale: 3.4 },
  { pos: [-3, 6.22, -1], scale: 2.6 },
  { pos: [0, 9.22, -1], scale: 4.2 },
  { pos: [0, 0.06, 2], scale: 15 },
];

function ZoneHalos({ progress }: { progress: MotionValue<number> }) {
  const mats = useRef<THREE.MeshBasicMaterial[]>([]);
  useFrame(({ clock }) => {
    const t = THREE.MathUtils.clamp(progress.get(), 0, 1);
    mats.current.forEach((m, i) => {
      if (m) m.opacity = activity(i, t) * (0.5 + 0.18 * Math.sin(clock.elapsedTime * 2.2));
    });
  });
  return (
    <>
      {HALOS.map((h, i) => (
        <mesh key={i} position={h.pos} rotation={[-Math.PI / 2, 0, 0]} scale={h.scale}>
          <ringGeometry args={[0.82, 1, 56]} />
          <meshBasicMaterial
            ref={(m) => {
              if (m) mats.current[i] = m;
            }}
            color={ORANGE}
            transparent
            opacity={0}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
    </>
  );
}

/* ── Ecosystem finale: cloud node + connection beams ─────── */

function EcosystemLinks({ progress }: { progress: MotionValue<number> }) {
  const cloud = useRef<THREE.Group>(null);
  const glowMat = useRef<THREE.MeshBasicMaterial>(null);

  const geo = useMemo(() => {
    const ico = new THREE.IcosahedronGeometry(1.7, 1);
    return { ico, edges: new THREE.EdgesGeometry(ico) };
  }, []);

  // Built imperatively: <line> as JSX collides with the SVG intrinsic type.
  const lineObjs = useMemo(
    () =>
      tourStops.slice(0, N - 1).map((s) => {
        const a = new THREE.Vector3(...s.anchor);
        const mid = a.clone().lerp(CLOUD_POS, 0.5).add(new THREE.Vector3(0, 2.5, 0));
        const curve = new THREE.QuadraticBezierCurve3(a, mid, CLOUD_POS);
        const g = new THREE.BufferGeometry().setFromPoints(curve.getPoints(28));
        const m = new THREE.LineBasicMaterial({
          color: "#a78bfa",
          transparent: true,
          opacity: 0,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        });
        return new THREE.Line(g, m);
      }),
    []
  );

  useFrame(({ clock }) => {
    const t = THREE.MathUtils.clamp(progress.get(), 0, 1);
    const finale = activity(N - 1, t);
    if (cloud.current) {
      cloud.current.rotation.y = clock.elapsedTime * 0.25;
      cloud.current.rotation.x = Math.sin(clock.elapsedTime * 0.2) * 0.15;
    }
    lineObjs.forEach((l, i) => {
      (l.material as THREE.LineBasicMaterial).opacity =
        finale * (0.35 + 0.3 * Math.abs(Math.sin(clock.elapsedTime * 1.6 + i)));
    });
    if (glowMat.current) glowMat.current.opacity = 0.08 + finale * 0.18;
  });

  return (
    <>
      <group ref={cloud} position={CLOUD_POS}>
        <lineSegments geometry={geo.edges}>
          <lineBasicMaterial color={VIOLET} transparent opacity={0.9} />
        </lineSegments>
        <mesh>
          <sphereGeometry args={[1.25, 20, 20]} />
          <meshBasicMaterial
            ref={glowMat}
            color={VIOLET}
            transparent
            opacity={0.1}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      </group>
      {lineObjs.map((l, i) => (
        <primitive key={i} object={l} />
      ))}
    </>
  );
}

/* ── The facility ────────────────────────────────────────── */

export function BuildingScene({ progress }: { progress: MotionValue<number> }) {
  return (
    <>
      <fog attach="fog" args={["#070b18", 34, 90]} />
      <gridHelper args={[90, 45, "#1c2a4d", "#111a30"]} position={[0, 0, 0]} />

      {/* Main building shell + slabs */}
      <WireBox size={[16, 9, 10]} position={[0, 4.5, 0]} edgeOpacity={0.9} fillOpacity={0.04} />
      <WireBox size={[16, 0.16, 10]} position={[0, 3, 0]} edgeColor={BLUE} edgeOpacity={0.45} fillOpacity={0.1} />
      <WireBox size={[16, 0.16, 10]} position={[0, 6, 0]} edgeColor={BLUE} edgeOpacity={0.45} fillOpacity={0.1} />

      {/* Stop 1 — gate & perimeter */}
      <WireBox size={[0.4, 1.7, 0.4]} position={[-2.5, 0.85, 13.5]} edgeColor={LIGHTBLUE} />
      <WireBox size={[0.4, 1.7, 0.4]} position={[2.5, 0.85, 13.5]} edgeColor={LIGHTBLUE} />
      <GateBarrier />
      <WireBox size={[11, 1.2, 0.06]} position={[-8.5, 0.6, 13.5]} edgeOpacity={0.35} fillOpacity={0.03} />
      <WireBox size={[11, 1.2, 0.06]} position={[8.5, 0.6, 13.5]} edgeOpacity={0.35} fillOpacity={0.03} />
      <CameraPole position={[-4.5, 0, 13.2]} lean={1} />
      <CameraPole position={[4.5, 0, 13.2]} lean={-1} />

      {/* Stop 2 — yard, warehouse & truck */}
      <WireBox size={[6, 3.5, 5]} position={[15, 1.75, -1]} edgeOpacity={0.85} fillOpacity={0.05} />
      <WireBox size={[0.85, 0.85, 0.85]} position={[12.6, 0.43, 2.4]} edgeColor={ORANGE} edgeOpacity={0.7} />
      <WireBox size={[0.7, 0.7, 0.7]} position={[13.6, 0.35, 2.8]} edgeColor={ORANGE} edgeOpacity={0.6} />
      <WireBox size={[0.7, 0.7, 0.7]} position={[12.9, 0.35, 3.5]} edgeColor={ORANGE} edgeOpacity={0.5} />
      <WireBox size={[1.5, 1.9, 4.2]} position={[17.6, 0.98, 1.2]} edgeColor={ORANGE} edgeOpacity={0.8} />
      <WireBox size={[1.3, 1.3, 1.5]} position={[17.6, 0.68, 4.2]} edgeColor={ORANGE} edgeOpacity={0.9} />

      {/* Stop 3 — server room (floor 1) + UPS */}
      {[-6.7, -5.9, -5.1, -4.3].map((x, i) => (
        <group key={i}>
          <WireBox size={[0.7, 1.9, 0.95]} position={[x, 0.97, -2.6]} edgeColor={LIGHTBLUE} edgeOpacity={0.9} fillOpacity={0.08} />
          <RackPips position={[x, 0, -2.6]} />
        </group>
      ))}
      <WireBox size={[1.15, 1.1, 0.9]} position={[-6.6, 0.57, 0.6]} edgeColor={ORANGE} edgeOpacity={0.9} fillOpacity={0.07} />

      {/* Stop 4 — offices (floor 2) + Wi-Fi APs */}
      {[
        [-0.5, -1.6], [2, -1.6], [4.5, -1.6],
        [-0.5, 1.6], [2, 1.6], [4.5, 1.6],
      ].map(([x, z], i) => (
        <group key={i}>
          <WireBox size={[1.4, 0.07, 0.7]} position={[x, 3.85, z]} edgeColor={BLUE} edgeOpacity={0.55} />
          <mesh position={[x, 4.18, z - 0.18]}>
            <boxGeometry args={[0.5, 0.32, 0.03]} />
            <meshBasicMaterial color={LIGHTBLUE} transparent opacity={0.75} />
          </mesh>
        </group>
      ))}
      <PulseRing position={[0.5, 5.72, 0]} speed={0.6} />
      <PulseRing position={[3.5, 5.72, 0]} speed={0.75} />

      {/* Stop 5 — boardroom (floor 3) */}
      <WireBox size={[3, 0.1, 1.3]} position={[-3, 6.55, -1]} edgeColor={BLUE} edgeOpacity={0.6} />
      <mesh position={[-7.75, 7.6, -1]}>
        <boxGeometry args={[0.06, 1.5, 2.6]} />
        <meshBasicMaterial color={VIOLET} transparent opacity={0.85} />
      </mesh>

      {/* Stop 6 — rooftop plant */}
      {[-4, 0, 4].map((x, i) => (
        <group key={i}>
          <WireBox size={[1.6, 1.2, 1.6]} position={[x, 9.7, -2]} edgeColor={LIGHTBLUE} edgeOpacity={0.85} fillOpacity={0.06} />
          <RoofFan position={[x, 10.36, -2]} />
        </group>
      ))}
      <WireBox size={[9, 0.14, 0.14]} position={[0, 9.35, 0.6]} edgeColor={ORANGE} edgeOpacity={0.55} />
      <WireBox size={[0.14, 0.14, 3]} position={[-4, 9.35, 0.2]} edgeColor={ORANGE} edgeOpacity={0.45} />

      {/* Stop 7 — the connected ecosystem */}
      <EcosystemLinks progress={progress} />

      <ZoneHalos progress={progress} />
    </>
  );
}
