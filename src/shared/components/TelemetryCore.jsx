import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Icosahedron, Sphere, Torus } from '@react-three/drei';
import * as THREE from 'three';

const TelemetryCore = ({ position = [0, 0, 0] }) => {
  const groupRef = useRef();
  
  // High-performance pointer interaction state refs (no react re-renders)
  const isDragging = useRef(false);
  const previousMouse = useRef({ x: 0, y: 0 });
  const rotationSpeed = useRef({ x: 0.002, y: 0.003 });
  const rotationDamping = 0.94; // Friction damping

  const targetSway = useRef({ x: 0, y: 0 });
  const currentSway = useRef({ x: 0, y: 0 });

  const ring1Ref = useRef();
  const ring2Ref = useRef();
  const ring3Ref = useRef();

  // Optimized shared assets declared via useMemo to prevent memory creation overhead on re-renders
  const [nodeGeometry, nodeMaterialPrimary, nodeMaterialAccent] = useMemo(() => {
    const geo = new THREE.SphereGeometry(0.06, 8, 8);
    const matPrimary = new THREE.MeshBasicMaterial({ color: '#0ea5e9' });
    const matAccent = new THREE.MeshBasicMaterial({ color: '#10b981' });
    return [geo, matPrimary, matAccent];
  }, []);

  // 12 nodes arranged on a sphere shell
  const nodes = useMemo(() => {
    const temp = [];
    const count = 12;
    for (let i = 0; i < count; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 2.2; // Optimized tight radius
      
      temp.push({
        x: r * Math.sin(phi) * Math.cos(theta),
        y: r * Math.sin(phi) * Math.sin(theta),
        z: r * Math.cos(phi),
        speed: 0.4 + Math.random() * 0.8,
        offset: Math.random() * 100,
        isAccent: Math.random() > 0.5
      });
    }
    return temp;
  }, []);

  const nodeRefs = useRef([]);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    // 1. High-Performance Inertia Drag Rotation
    if (groupRef.current) {
      if (!isDragging.current) {
        // Friction decay
        rotationSpeed.current.x *= rotationDamping;
        rotationSpeed.current.y *= rotationDamping;

        groupRef.current.rotation.y += rotationSpeed.current.y + 0.003;
        groupRef.current.rotation.x += rotationSpeed.current.x + 0.001;
      } else {
        groupRef.current.rotation.y += rotationSpeed.current.y;
        groupRef.current.rotation.x += rotationSpeed.current.x;
      }

      // 2. Optimized Interpolated Sway & Gentle Altitude Floating
      currentSway.current.x += (targetSway.current.x - currentSway.current.x) * 0.08;
      currentSway.current.y += (targetSway.current.y - currentSway.current.y) * 0.08;

      groupRef.current.position.x = position[0] + currentSway.current.x;
      groupRef.current.position.y = position[1] + currentSway.current.y + Math.sin(time * 1.2) * 0.1;
      groupRef.current.position.z = position[2];
    }

    // 3. Ultra-efficient counter-rotations for nested rings
    if (ring1Ref.current) ring1Ref.current.rotation.z = time * 0.25;
    if (ring2Ref.current) ring2Ref.current.rotation.x = -time * 0.15;
    if (ring3Ref.current) ring3Ref.current.rotation.y = time * 0.3;

    // 4. Orbiting nodes updates
    nodeRefs.current.forEach((ref, index) => {
      if (!ref) return;
      const node = nodes[index];
      const angle = time * node.speed + node.offset;
      
      ref.position.x = node.x * Math.cos(angle) - node.z * Math.sin(angle);
      ref.position.z = node.x * Math.sin(angle) + node.z * Math.cos(angle);
      ref.position.y = node.y + Math.sin(angle * 1.2) * 0.08;
    });
  });

  // Safeguard cleanup on unmount
  React.useEffect(() => {
    return () => {
      document.body.classList.remove('hovering-3d');
    };
  }, []);

  return (
    <group
      ref={groupRef}
      position={position}
      onPointerDown={(e) => {
        e.stopPropagation();
        e.target.setPointerCapture(e.pointerId);
        isDragging.current = true;
        previousMouse.current = { x: e.clientX, y: e.clientY };
      }}
      onPointerUp={(e) => {
        e.stopPropagation();
        e.target.releasePointerCapture(e.pointerId);
        isDragging.current = false;
      }}
      onPointerMove={(e) => {
        e.stopPropagation();
        if (isDragging.current) {
          const deltaX = e.clientX - previousMouse.current.x;
          const deltaY = e.clientY - previousMouse.current.y;
          
          rotationSpeed.current.y = deltaX * 0.007;
          rotationSpeed.current.x = deltaY * 0.007;
          
          previousMouse.current = { x: e.clientX, y: e.clientY };
        } else {
          const bounds = e.currentTarget.getBoundingClientRect();
          const x = ((e.clientX - bounds.left) / bounds.width) - 0.5;
          const y = ((e.clientY - bounds.top) / bounds.height) - 0.5;
          targetSway.current = { x: x * 0.4, y: y * 0.4 };
        }
      }}
      onPointerLeave={() => {
        isDragging.current = false;
        targetSway.current = { x: 0, y: 0 };
        document.body.classList.remove('hovering-3d'); // Clean up on drag leave
      }}
    >
      {/* 🔮 INVISIBLE PRECISE HIT DETECTION BOUNDARY GLOBE (2.5 units matches core + orbit shell) */}
      <mesh
        onPointerOver={(e) => {
          e.stopPropagation();
          document.body.classList.add('hovering-3d');
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          document.body.classList.remove('hovering-3d');
        }}
      >
        <sphereGeometry args={[2.5, 16, 16]} />
        <meshBasicMaterial 
          transparent 
          opacity={0.0} 
          depthWrite={false} 
        />
      </mesh>

      {/* 🌟 1. CENTRAL GLOWING LIQUID GLASS CORE (Optimized Low-Poly Segments) */}
      <Icosahedron args={[1.0, 1]} scale={1.0}>
        <meshStandardMaterial
          color="#0ea5e9"
          roughness={0.1}
          metalness={0.9}
          emissive="#0284c7"
          emissiveIntensity={0.6}
          transparent
          opacity={0.8}
        />
      </Icosahedron>

      {/* Solid Inner energy dot */}
      <Sphere args={[0.22, 6, 6]}>
        <meshBasicMaterial color="#10b981" />
      </Sphere>

      {/* 🌟 2. OPTIMIZED RINGS (Low-poly, Standard Materials -> No transmission passes) */}
      
      {/* Glass Ring 1 - Longitudinal */}
      <mesh ref={ring1Ref} rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[1.8, 0.02, 6, 36]} />
        <meshStandardMaterial
          color="#0ea5e9"
          roughness={0.2}
          metalness={0.8}
          transparent
          opacity={0.5}
        />
      </mesh>

      {/* Glass Ring 2 - Latitudinal */}
      <mesh ref={ring2Ref} rotation={[0, Math.PI / 4, 0]}>
        <torusGeometry args={[1.9, 0.015, 6, 36]} />
        <meshStandardMaterial
          color="#10b981"
          roughness={0.2}
          metalness={0.8}
          transparent
          opacity={0.4}
        />
      </mesh>

      {/* Glass Ring 3 - Horizontal */}
      <mesh ref={ring3Ref} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.0, 0.01, 4, 30]} />
        <meshBasicMaterial
          color="#0ea5e9"
          transparent
          opacity={0.15}
          wireframe
        />
      </mesh>

      {/* 🌟 3. NODE NETWORK WIREFRAME CONNECTIONS */}
      <Sphere args={[2.2, 12, 12]}>
        <meshBasicMaterial
          color="#0ea5e9"
          wireframe
          transparent
          opacity={0.05}
        />
      </Sphere>

      {/* 🌟 4. HIGH-PERFORMANCE ORBITING TELEMETRY NODES */}
      {nodes.map((node, i) => (
        <mesh
          key={i}
          ref={(el) => (nodeRefs.current[i] = el)}
          geometry={nodeGeometry}
          material={node.isAccent ? nodeMaterialAccent : nodeMaterialPrimary}
          position={[node.x, node.y, node.z]}
        />
      ))}
    </group>
  );
};

export default TelemetryCore;
