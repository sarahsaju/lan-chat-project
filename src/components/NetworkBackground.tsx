import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  OrbitControls,
  Points,
  PointMaterial,
} from "@react-three/drei";

import * as THREE from "three";
import { useMemo, useRef } from "react";

function Stars() {
  const ref = useRef<THREE.Points>(null!);

  const sphere = useMemo(() => {
    const positions = new Float32Array(6000);

    for (let i = 0; i < 6000; i++) {
      positions[i] = (Math.random() - 0.5) * 30;
    }

    return positions;
  }, []);

  useFrame((state) => {
    if (!ref.current) return;

    ref.current.rotation.x =
      state.clock.elapsedTime * 0.01;

    ref.current.rotation.y =
      state.clock.elapsedTime * 0.015;
  });

  return (
    <Points
      ref={ref}
      positions={sphere}
      stride={3}
      frustumCulled
    >
      <PointMaterial
        transparent
        color="#22d3ee"
        size={0.025}
        sizeAttenuation
        depthWrite={false}
      />
    </Points>
  );
}

function NetworkLines() {
  const group = useRef<THREE.Group>(null!);

  useFrame((state) => {
    if (!group.current) return;

    group.current.rotation.y =
      state.clock.elapsedTime * 0.03;
  });

  const lines = useMemo(() => {
    const temp = [];

    for (let i = 0; i < 80; i++) {
      const points = [
        new THREE.Vector3(
          (Math.random() - 0.5) * 20,
          (Math.random() - 0.5) * 20,
          (Math.random() - 0.5) * 20
        ),

        new THREE.Vector3(
          (Math.random() - 0.5) * 20,
          (Math.random() - 0.5) * 20,
          (Math.random() - 0.5) * 20
        ),
      ];

      const geometry =
        new THREE.BufferGeometry().setFromPoints(points);

      temp.push(
        <line key={i} geometry={geometry}>
          <lineBasicMaterial
            color="#06b6d4"
            transparent
            opacity={0.4}
          />
        </line>
      );
    }

    return temp;
  }, []);

  return <group ref={group}>{lines}</group>;
}

function FloatingNode({
  position,
}: {
  position: [number, number, number];
}) {
  return (
    <Float
      speed={2}
      rotationIntensity={2}
      floatIntensity={3}
    >
      <mesh position={position}>
        <sphereGeometry args={[0.25, 32, 32]} />

        <meshStandardMaterial
          color="#67e8f9"
          emissive="#0891b2"
          emissiveIntensity={3}
        />
      </mesh>
    </Float>
  );
}

function Packet({
  start,
  end,
  speed,
}: {
  start: THREE.Vector3;
  end: THREE.Vector3;
  speed: number;
}) {
  const mesh = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    if (!mesh.current) return;

    const t =
      (state.clock.elapsedTime * speed) % 1;

    mesh.current.position.lerpVectors(
      start,
      end,
      t
    );
  });

  return (
    <mesh ref={mesh}>
      <sphereGeometry args={[0.06, 16, 16]} />

      <meshBasicMaterial color="#ffffff" />
    </mesh>
  );
}

function FogPlane() {
  return (
    <mesh position={[0, 0, -8]}>
      <planeGeometry args={[100, 100]} />

      <meshBasicMaterial
        color="#020617"
        transparent
        opacity={0.7}
      />
    </mesh>
  );
}

export default function NetworkBackground() {
  return (
    <div className="fixed inset-0 z-0">
      <Canvas camera={{ position: [0, 0, 8] }}>

        {/* LIGHTING */}
        <ambientLight intensity={0.4} />

        <pointLight
          position={[5, 5, 5]}
          intensity={4}
          color="#22d3ee"
        />

        <pointLight
          position={[-5, -5, -5]}
          intensity={3}
          color="#9333ea"
        />

        {/* BACKGROUND FOG */}
        <FogPlane />

        {/* PARTICLES */}
        <Stars />

        {/* NETWORK */}
        <NetworkLines />

        {/* FLOATING NODES */}
        <FloatingNode position={[3, 2, 0]} />
        <FloatingNode position={[-3, -1, 0]} />
        <FloatingNode position={[0, 3, -2]} />
        <FloatingNode position={[2, -3, 1]} />
        <FloatingNode position={[-2, 1, -1]} />

        {/* ANIMATED PACKETS */}
        <Packet
          start={new THREE.Vector3(-4, 0, 0)}
          end={new THREE.Vector3(4, 2, 0)}
          speed={0.3}
        />

        <Packet
          start={new THREE.Vector3(3, -2, 0)}
          end={new THREE.Vector3(-3, 2, 0)}
          speed={0.5}
        />

        <Packet
          start={new THREE.Vector3(-2, -3, 0)}
          end={new THREE.Vector3(2, 3, 0)}
          speed={0.4}
        />

        {/* CAMERA */}
        <OrbitControls
          enableZoom={false}
          autoRotate
          autoRotateSpeed={0.3}
        />
      </Canvas>

      {/* CYBER GRID OVERLAY */}
      <div
        className="
          absolute
          inset-0
          opacity-10
          pointer-events-none
        "
        style={{
          backgroundImage:
            "linear-gradient(rgba(34,211,238,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.2) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* VIGNETTE */}
      <div
        className="
          absolute
          inset-0
          bg-gradient-to-b
          from-black/20
          via-transparent
          to-black/40
          pointer-events-none
        "
      />
    </div>
  );
}