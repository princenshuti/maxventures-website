"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei/web/Html";
import type { MotionValue } from "framer-motion";
import type { Locale } from "@/lib/i18n";
import { tourStops } from "@/content/tour";

const N = tourStops.length;
const BLUE = "#2f6bf0";
const LIGHTBLUE = "#8fb0ff";
const VIOLET = "#8b5cf6";
const ORANGE = "#f97316";
const BODY_DARK = "#1b2947"; // solid device chassis
const BODY_LIGHT = "#8ea3c8"; // light metal (AC units, poles)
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

function SolidBox({
  size,
  position,
  rotation,
  color = BODY_DARK,
  emissive,
  emissiveIntensity = 1,
}: {
  size: [number, number, number];
  position: [number, number, number];
  rotation?: [number, number, number];
  color?: string;
  emissive?: string;
  emissiveIntensity?: number;
}) {
  return (
    <mesh position={position} rotation={rotation}>
      <boxGeometry args={size} />
      <meshStandardMaterial
        color={color}
        emissive={emissive ?? "#000000"}
        emissiveIntensity={emissive ? emissiveIntensity : 0}
        roughness={0.55}
        metalness={0.35}
      />
    </mesh>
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

/* ── Floating device name tags ───────────────────────────── */

export function DeviceLabels({ active, locale }: { active: number; locale: Locale }) {
  // Only the active stop's labels are mounted — 16 always-on HTML portals
  // updating per frame was a measurable main-thread cost.
  const stop = tourStops[active];
  if (!stop) return null;
  return (
    <>
      {stop.labels.map((label) => (
          <Html
            key={`${stop.key}-${label.en}`}
            position={label.pos}
            center
            zIndexRange={[30, 10]}
            style={{
              animation: "mv-label-in 0.45s ease both",
              pointerEvents: "none",
              whiteSpace: "nowrap",
            }}
          >
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                background: "rgba(7,11,24,0.82)",
                border: "1px solid rgba(143,176,255,0.4)",
                borderRadius: 999,
                padding: "3px 10px",
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: "0.02em",
                color: "#eef3ff",
                backdropFilter: "blur(6px)",
              }}
            >
              <span
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: 999,
                  background: ORANGE,
                  boxShadow: "0 0 8px rgba(249,115,22,0.9)",
                }}
              />
              {label[locale]}
            </span>
          </Html>
      ))}
    </>
  );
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
        <mesh key={i} position={[0, 0.35 + i * 0.45, 0.49]}>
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

/** A recognizable 19" rack: solid chassis, glass front, blinking status LEDs. */
function ServerRack({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <SolidBox size={[0.7, 1.9, 0.95]} position={[0, 0.97, 0]} color={BODY_DARK} />
      <mesh position={[0, 0.97, 0.481]}>
        <boxGeometry args={[0.6, 1.75, 0.01]} />
        <meshStandardMaterial color="#0d1526" roughness={0.2} metalness={0.6} />
      </mesh>
      <RackPips position={[0, 0, 0]} />
    </group>
  );
}

/** Bullet CCTV camera on a pole with a light cone. */
function CameraPole({ position, lean }: { position: [number, number, number]; lean: number }) {
  return (
    <group position={position}>
      <mesh position={[0, 1.5, 0]}>
        <cylinderGeometry args={[0.05, 0.07, 3, 10]} />
        <meshStandardMaterial color={BODY_LIGHT} roughness={0.4} metalness={0.6} />
      </mesh>
      {/* camera body + lens */}
      <group position={[lean * 0.28, 3.08, 0]} rotation={[0, 0, -lean * 0.45]}>
        <mesh>
          <cylinderGeometry args={[0.09, 0.11, 0.42, 12]} />
          <meshStandardMaterial color="#e8ecf5" roughness={0.35} metalness={0.4} />
        </mesh>
        <mesh position={[0, -0.24, 0]}>
          <cylinderGeometry args={[0.07, 0.09, 0.06, 12]} />
          <meshStandardMaterial color="#101a30" roughness={0.2} metalness={0.7} />
        </mesh>
      </group>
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

function GateBarrier() {
  const arm = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (arm.current) {
      const c = (Math.sin(clock.elapsedTime * 0.5) + 1) / 2;
      arm.current.rotation.z = -c * 1.1;
    }
  });
  return (
    <group position={[-2.3, 1.35, 13.5]}>
      <group ref={arm}>
        <mesh position={[2.3, 0, 0]}>
          <boxGeometry args={[4.6, 0.1, 0.1]} />
          <meshStandardMaterial color={ORANGE} emissive={ORANGE} emissiveIntensity={0.6} roughness={0.4} />
        </mesh>
      </group>
    </group>
  );
}

/** Card/badge access reader on the gate post. */
function AccessReader() {
  const led = useRef<THREE.MeshBasicMaterial>(null);
  useFrame(({ clock }) => {
    if (led.current) led.current.opacity = 0.4 + 0.6 * Math.abs(Math.sin(clock.elapsedTime * 1.8));
  });
  return (
    <group position={[2.5, 1.3, 13.75]}>
      <SolidBox size={[0.16, 0.26, 0.06]} position={[0, 0, 0]} color="#2a3a60" />
      <mesh position={[0, 0.06, 0.035]}>
        <boxGeometry args={[0.1, 0.05, 0.01]} />
        <meshBasicMaterial ref={led} color="#4ade80" transparent />
      </mesh>
    </group>
  );
}

/** Rooftop AC unit with spinning fan. */
function AcUnit({ position }: { position: [number, number, number] }) {
  const fan = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (fan.current) fan.current.rotation.y += delta * 3.2;
  });
  return (
    <group position={position}>
      <SolidBox size={[1.6, 1.2, 1.6]} position={[0, 0, 0]} color={BODY_LIGHT} />
      {/* grill ring */}
      <mesh position={[0, 0.61, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.42, 0.55, 24]} />
        <meshStandardMaterial color="#5f7195" side={THREE.DoubleSide} roughness={0.5} />
      </mesh>
      <group ref={fan} position={[0, 0.66, 0]}>
        <mesh>
          <boxGeometry args={[0.95, 0.04, 0.14]} />
          <meshStandardMaterial color="#2a3a60" roughness={0.4} />
        </mesh>
        <mesh rotation={[0, Math.PI / 2, 0]}>
          <boxGeometry args={[0.95, 0.04, 0.14]} />
          <meshStandardMaterial color="#2a3a60" roughness={0.4} />
        </mesh>
      </group>
    </group>
  );
}

/** Desk with monitor; screen glows. */
function Desk({ position, withChair = false }: { position: [number, number, number]; withChair?: boolean }) {
  return (
    <group position={position}>
      <SolidBox size={[1.4, 0.06, 0.7]} position={[0, 0.76, 0]} color="#2a3a60" />
      {[-0.6, 0.6].map((x) => (
        <mesh key={x} position={[x, 0.38, 0]}>
          <boxGeometry args={[0.05, 0.76, 0.6]} />
          <meshStandardMaterial color="#1b2947" roughness={0.5} />
        </mesh>
      ))}
      <mesh position={[0, 1.08, -0.18]}>
        <boxGeometry args={[0.52, 0.34, 0.03]} />
        <meshStandardMaterial color="#101a30" emissive={LIGHTBLUE} emissiveIntensity={0.7} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.86, -0.18]}>
        <boxGeometry args={[0.06, 0.12, 0.03]} />
        <meshStandardMaterial color="#1b2947" />
      </mesh>
      {withChair && (
        <group position={[0, 0, 0.55]}>
          <mesh position={[0, 0.42, 0]}>
            <boxGeometry args={[0.42, 0.05, 0.42]} />
            <meshStandardMaterial color="#22345c" roughness={0.6} />
          </mesh>
          <mesh position={[0, 0.66, 0.2]}>
            <boxGeometry args={[0.42, 0.5, 0.05]} />
            <meshStandardMaterial color="#22345c" roughness={0.6} />
          </mesh>
        </group>
      )}
    </group>
  );
}

/** Stylized seated operator (capsule body + head). */
function Operator({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.62, 0]}>
        <capsuleGeometry args={[0.15, 0.34, 4, 10]} />
        <meshStandardMaterial color="#35507e" roughness={0.6} />
      </mesh>
      <mesh position={[0, 1.02, 0]}>
        <sphereGeometry args={[0.12, 14, 14]} />
        <meshStandardMaterial color="#4a6491" roughness={0.55} />
      </mesh>
    </group>
  );
}

/** NOC/SOC/BMS video wall: 3×2 dashboard screens with live flicker. */
function VideoWall({ position }: { position: [number, number, number] }) {
  const mats = useRef<THREE.MeshStandardMaterial[]>([]);
  const colors = [BLUE, "#22c55e", ORANGE, VIOLET, LIGHTBLUE, "#ef4444"];
  useFrame(({ clock }) => {
    mats.current.forEach((m, i) => {
      if (m) m.emissiveIntensity = 0.65 + 0.3 * Math.abs(Math.sin(clock.elapsedTime * (1.1 + i * 0.23) + i * 2));
    });
  });
  return (
    <group position={position}>
      <SolidBox size={[3.4, 1.9, 0.1]} position={[0, 0, 0]} color="#0d1526" />
      {colors.map((c, i) => {
        const col = i % 3;
        const row = Math.floor(i / 3);
        return (
          <mesh key={i} position={[(col - 1) * 1.06, row === 0 ? 0.44 : -0.44, 0.06]}>
            <boxGeometry args={[0.98, 0.78, 0.01]} />
            <meshStandardMaterial
              ref={(m) => {
                if (m) mats.current[i] = m;
              }}
              color="#0a1020"
              emissive={c}
              emissiveIntensity={0.7}
              roughness={0.3}
            />
          </mesh>
        );
      })}
    </group>
  );
}

/** Wi-Fi access point with pulse rings. */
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
    <group position={position}>
      <mesh>
        <cylinderGeometry args={[0.16, 0.18, 0.06, 16]} />
        <meshStandardMaterial color="#e8ecf5" roughness={0.4} />
      </mesh>
      <mesh ref={mesh} rotation={[-Math.PI / 2, 0, 0]}>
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
    </group>
  );
}

/** Delivery truck with wheels. */
function Truck({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <SolidBox size={[1.5, 1.7, 4]} position={[0, 1.15, -0.6]} color="#e8ecf5" />
      <SolidBox size={[1.3, 1.1, 1.3]} position={[0, 0.85, 2.1]} color={ORANGE} />
      <mesh position={[0, 1.15, 2.76]}>
        <boxGeometry args={[1.1, 0.4, 0.02]} />
        <meshStandardMaterial color="#101a30" roughness={0.2} metalness={0.5} />
      </mesh>
      {[
        [-0.75, 1.1], [0.75, 1.1], [-0.75, -1.6], [0.75, -1.6],
      ].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.32, z]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.32, 0.32, 0.2, 16]} />
          <meshStandardMaterial color="#101a30" roughness={0.7} />
        </mesh>
      ))}
    </group>
  );
}

/* ── Zone highlight halos (driven by scroll progress) ────── */

const HALOS: { pos: [number, number, number]; scale: number }[] = [
  { pos: [0, 0.08, 13.5], scale: 3.2 },
  { pos: [15, 0.08, 0.5], scale: 4 },
  { pos: [-5.5, 0.12, -2.6], scale: 2.4 },
  { pos: [5, 0.12, -3], scale: 2.8 },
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

export function BuildingScene({
  progress,
  active,
  locale,
}: {
  progress: MotionValue<number>;
  active: number;
  locale: Locale;
}) {
  return (
    <>
      <fog attach="fog" args={["#070b18", 34, 90]} />
      <ambientLight intensity={0.75} />
      <directionalLight position={[8, 16, 10]} intensity={1.1} />
      <pointLight position={[5, 2.6, -1]} intensity={4} distance={9} color={LIGHTBLUE} />
      <gridHelper args={[90, 45, "#1c2a4d", "#111a30"]} position={[0, 0, 0]} />

      {/* Main building shell + slabs (kept holographic) */}
      <WireBox size={[16, 9, 10]} position={[0, 4.5, 0]} edgeOpacity={0.9} fillOpacity={0.04} />
      <WireBox size={[16, 0.16, 10]} position={[0, 3, 0]} edgeColor={BLUE} edgeOpacity={0.45} fillOpacity={0.1} />
      <WireBox size={[16, 0.16, 10]} position={[0, 6, 0]} edgeColor={BLUE} edgeOpacity={0.45} fillOpacity={0.1} />

      {/* Stop 1 — gate & perimeter */}
      <SolidBox size={[0.4, 1.7, 0.4]} position={[-2.5, 0.85, 13.5]} color={BODY_LIGHT} />
      <SolidBox size={[0.4, 1.7, 0.4]} position={[2.5, 0.85, 13.5]} color={BODY_LIGHT} />
      <GateBarrier />
      <AccessReader />
      <WireBox size={[11, 1.2, 0.06]} position={[-8.5, 0.6, 13.5]} edgeOpacity={0.35} fillOpacity={0.03} />
      <WireBox size={[11, 1.2, 0.06]} position={[8.5, 0.6, 13.5]} edgeOpacity={0.35} fillOpacity={0.03} />
      <CameraPole position={[-4.5, 0, 13.2]} lean={1} />
      <CameraPole position={[4.5, 0, 13.2]} lean={-1} />

      {/* Stop 2 — yard, warehouse & truck */}
      <WireBox size={[6, 3.5, 5]} position={[15, 1.75, -1]} edgeOpacity={0.85} fillOpacity={0.05} />
      <SolidBox size={[0.85, 0.85, 0.85]} position={[12.6, 0.43, 2.4]} color="#7a5a34" />
      <SolidBox size={[0.7, 0.7, 0.7]} position={[13.6, 0.35, 2.8]} color="#8a6a40" />
      <SolidBox size={[0.7, 0.7, 0.7]} position={[12.9, 0.35, 3.5]} color="#6e5230" />
      <Truck position={[17.6, 0, 2]} />

      {/* Stop 3 — server room (floor 1) + UPS */}
      {[-6.7, -5.9, -5.1, -4.3].map((x) => (
        <ServerRack key={x} position={[x, 0, -2.6]} />
      ))}
      <SolidBox size={[1.15, 1.1, 0.9]} position={[-6.6, 0.57, 0.6]} color={BODY_DARK} />
      <mesh position={[-6.6, 0.75, 1.06]}>
        <boxGeometry args={[0.5, 0.18, 0.02]} />
        <meshStandardMaterial color="#101a30" emissive={ORANGE} emissiveIntensity={0.8} />
      </mesh>

      {/* Stop 4 — 24/7 operations center (NOC · SOC · BMS) */}
      <VideoWall position={[5, 1.6, -4.55]} />
      {[3.9, 5, 6.1].map((x) => (
        <group key={x}>
          <Desk position={[x, 0, -2.4]} withChair />
          <Operator position={[x, 0.35, -1.85]} />
        </group>
      ))}

      {/* Stop 5 — offices (floor 2) + Wi-Fi APs */}
      {[
        [-0.5, -1.6], [2, -1.6], [4.5, -1.6],
        [-0.5, 1.6], [2, 1.6], [4.5, 1.6],
      ].map(([x, z]) => (
        <Desk key={`${x}-${z}`} position={[x, 3.09, z]} />
      ))}
      <PulseRing position={[0.5, 5.72, 0]} speed={0.6} />
      <PulseRing position={[3.5, 5.72, 0]} speed={0.75} />

      {/* Stop 6 — boardroom (floor 3) */}
      <SolidBox size={[3, 0.1, 1.3]} position={[-3, 6.55, -1]} color="#2a3a60" />
      <mesh position={[-7.75, 7.6, -1]}>
        <boxGeometry args={[0.08, 1.5, 2.6]} />
        <meshStandardMaterial color="#0a1020" emissive={VIOLET} emissiveIntensity={0.8} roughness={0.3} />
      </mesh>
      <SolidBox size={[0.5, 0.1, 0.12]} position={[-3, 6.66, -1]} color="#101a30" />

      {/* Stop 7 — rooftop plant */}
      {[-4, 0, 4].map((x) => (
        <AcUnit key={x} position={[x, 9.7, -2]} />
      ))}
      <SolidBox size={[9, 0.14, 0.14]} position={[0, 9.35, 0.6]} color={BODY_LIGHT} />
      <SolidBox size={[0.14, 0.14, 3]} position={[-4, 9.35, 0.2]} color={BODY_LIGHT} />

      {/* Stop 8 — the connected ecosystem */}
      <EcosystemLinks progress={progress} />

      <ZoneHalos progress={progress} />
      <DeviceLabels active={active} locale={locale} />
    </>
  );
}
