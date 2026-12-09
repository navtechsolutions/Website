import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

// This component generates a cool floating particle network in 3D space 
// to visually represent "IoT device connectivity" and "GPS Satellite networks".
const ParticleNetwork = () => {
  const pointsRef = useRef();

  // useMemo ensures we only calculate these random positions once on load
  // to maximize performance and avoid unnecessary recalculations during renders.
  const [positions, colorMap] = useMemo(() => {
    const count = 1000; // Number of particles
    const pos = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    
    const colorPrimary = new THREE.Color('#0ea5e9'); // Electric Blue
    const colorAccent = new THREE.Color('#10b981'); // Neon Green

    for (let i = 0; i < count; i++) {
        // Randomly scatter particles in a wide 3D space area
        // The x, y, z ranges are chosen to fill the background screen without being too dense
        pos[i * 3] = (Math.random() - 0.5) * 20;     // x
        pos[i * 3 + 1] = (Math.random() - 0.5) * 10; // y
        pos[i * 3 + 2] = (Math.random() - 0.5) * 10 - 5; // z (slightly pushed back)

        // Randomly assign a mix of primary and accent colors to the points
        const targetColor = Math.random() > 0.5 ? colorPrimary : colorAccent;
        // Add a bit of color noise for depth
        const mixedColor = targetColor.clone().lerp(new THREE.Color('#ffffff'), Math.random() * 0.3);
        
        colors[i * 3] = mixedColor.r;
        colors[i * 3 + 1] = mixedColor.g;
        colors[i * 3 + 2] = mixedColor.b;
    }

    return [pos, colors];
  }, []);

  // useFrame runs on every frame (60fps ideally).
  // We use it here to slowly rotate the entire particle field on the Y-axis.
  // This creates a very cinematic, ambient background effect.
  useFrame((state, delta) => {
    if (pointsRef.current) {
        pointsRef.current.rotation.y += delta * 0.05; // very slow, premium rotation
        pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.1; // gentle floating
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
        {/* The component from @react-three/drei perfectly handles large point clouds */}
        <Points ref={pointsRef} positions={positions} colors={colorMap} stride={3} frustumCulled={false}>
            <PointMaterial
                transparent
                vertexColors // Tells material to use the colors array we mapped
                size={0.05} // size of each dot
                sizeAttenuation={true} // dots get smaller as they go further away
                depthWrite={false} // ensures transparency works smoothly without z-fighting
                blending={THREE.AdditiveBlending} // makes the dots glow when stacked
            />
        </Points>
    </group>
  );
};

export default ParticleNetwork;
