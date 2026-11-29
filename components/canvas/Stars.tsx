"use client";

import { Suspense, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial, Preload } from "@react-three/drei";
import * as THREE from "three";

const generateSpherePoints = (count: number, radius: number): Float32Array => {
  const points = new Float32Array(count * 3);

  for (let i = 0; i < count; i++) {
    const u = Math.random();
    const v = Math.random();
    const theta = 2 * Math.PI * u;
    const phi = Math.acos(2 * v - 1);

    points[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    points[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
    points[i * 3 + 2] = radius * Math.cos(phi);
  }

  return points;
};

interface StarFieldProps {
  count: number;
  radius: number;
  color: string;
  size: number;
  speedX: number;
  speedY: number;
}

const StarField = ({
  count,
  radius,
  color,
  size,
  speedX,
  speedY,
}: StarFieldProps) => {
  const pointsRef = useRef<THREE.Points>(null);
  const [positions] = useState(() => generateSpherePoints(count, radius));

  useFrame((_, delta) => {
    if (!pointsRef.current) return;
    const clampedDelta = Math.min(delta, 0.05);
    pointsRef.current.rotation.x -= clampedDelta * speedX;
    pointsRef.current.rotation.y -= clampedDelta * speedY;
  });

  return (
    <Points ref={pointsRef} positions={positions} stride={3} frustumCulled>
      <PointMaterial
        transparent
        color={color}
        size={size}
        sizeAttenuation
        depthWrite={false}
        opacity={0.85}
      />
    </Points>
  );
};

const Stars = () => {
  return (
    <div
      aria-hidden="true"
      className="w-full h-full absolute inset-0 -z-10 pointer-events-none"
    >
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 1] }}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <group rotation={[0, 0, Math.PI / 4]}>
            <StarField
              count={450}
              radius={1.2}
              color="#c084fc"
              size={0.0085}
              speedX={0.08}
              speedY={0.055}
            />
            <StarField
              count={180}
              radius={1.35}
              color="#22d3ee"
              size={0.0065}
              speedX={0.05}
              speedY={0.07}
            />
          </group>
        </Suspense>
        <Preload all />
      </Canvas>
    </div>
  );
};

export default Stars;
