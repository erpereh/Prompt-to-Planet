"use client";

import * as THREE from "three";

interface AtmosphereProps {
  readonly color: string;
}

export function Atmosphere({ color }: AtmosphereProps) {
  return (
    <group>
      <mesh>
        <sphereGeometry args={[1.49, 96, 96]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={0.16}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.62, 96, 96]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={0.055}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}
