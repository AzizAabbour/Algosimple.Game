// ==========================================================================
// AlgoSimple Hero 3D Scene (Three.js & React Three Fiber)
// Lightweight, futuristic, Apple-esque geometric algorithm core
// ==========================================================================

import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sphere, Torus, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

// Floating Geometric Algorithm Node
function CorePolyhedron() {
  const meshRef = useRef();
  const ring1Ref = useRef();
  const ring2Ref = useRef();

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.25;
      meshRef.current.rotation.y += delta * 0.35;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.x += delta * 0.4;
      ring1Ref.current.rotation.z += delta * 0.2;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y += delta * 0.3;
      ring2Ref.current.rotation.z -= delta * 0.25;
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Central Morphing Icosahedron */}
      <Float speed={2} rotationIntensity={0.6} floatIntensity={0.8}>
        <mesh ref={meshRef} scale={1.6}>
          <icosahedronGeometry args={[1, 1]} />
          <MeshDistortMaterial
            color="#4F8CFF"
            emissive="#1E3A8A"
            emissiveIntensity={0.6}
            roughness={0.1}
            metalness={0.9}
            distort={0.3}
            speed={1.5}
            wireframe={true}
          />
        </mesh>
      </Float>

      {/* Inner Glowing Crystal */}
      <mesh scale={0.9}>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color="#8B5CF6"
          emissive="#8B5CF6"
          emissiveIntensity={0.8}
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>

      {/* Outer Orbital Tech Rings */}
      <mesh ref={ring1Ref} scale={2.5}>
        <torusGeometry args={[1, 0.015, 16, 64]} />
        <meshBasicMaterial color="#00F0FF" transparent opacity={0.6} />
      </mesh>

      <mesh ref={ring2Ref} scale={3.1}>
        <torusGeometry args={[1, 0.012, 16, 64]} />
        <meshBasicMaterial color="#8B5CF6" transparent opacity={0.45} />
      </mesh>

      {/* Orbiting Satellite Data Packets */}
      <Float speed={3} rotationIntensity={1.5} floatIntensity={1.2}>
        <mesh position={[2.8, 1.2, 0.5]} scale={0.18}>
          <boxGeometry />
          <meshStandardMaterial color="#00F0FF" emissive="#00F0FF" emissiveIntensity={0.8} />
        </mesh>
        <mesh position={[-2.5, -1.4, -0.8]} scale={0.16}>
          <sphereGeometry args={[1, 16, 16]} />
          <meshStandardMaterial color="#34C759" emissive="#34C759" emissiveIntensity={0.8} />
        </mesh>
        <mesh position={[1.5, -2.2, 1.2]} scale={0.15}>
          <octahedronGeometry />
          <meshStandardMaterial color="#FF9F0A" emissive="#FF9F0A" emissiveIntensity={0.8} />
        </mesh>
      </Float>
    </group>
  );
}

// Particle constellation background
function ParticleField({ count = 80 }) {
  const pointsRef = useRef();

  const [positions] = React.useState(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i += 3) {
      pos[i] = (Math.random() - 0.5) * 15;
      pos[i + 1] = (Math.random() - 0.5) * 15;
      pos[i + 2] = (Math.random() - 0.5) * 10 - 2;
    }
    return pos;
  });

  useFrame((state, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.04;
      pointsRef.current.rotation.x += delta * 0.02;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        color="#70A6FF"
        transparent
        opacity={0.7}
        sizeAttenuation
      />
    </points>
  );
}

export default function HeroScene3D() {
  return (
    <div style={{ width: '100%', height: '100%', minHeight: '380px', position: 'relative' }}>
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        style={{ pointerEvents: 'auto' }}
      >
        <ambientLight intensity={0.7} />
        <directionalLight position={[10, 10, 10]} intensity={1.5} color="#FFFFFF" />
        <pointLight position={[-8, -8, -5]} intensity={1.2} color="#8B5CF6" />
        <pointLight position={[5, -5, 5]} intensity={1.0} color="#00F0FF" />

        <CorePolyhedron />
        <ParticleField count={90} />
      </Canvas>
    </div>
  );
}
