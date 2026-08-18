// ==========================================================================
// AlgoSimple World 3D Core Visualizer
// Central Holographic Algorithm Reactor with Orbiting Zone Nodes
// ==========================================================================

import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Html } from '@react-three/drei';
import { ZONES } from '../../data/zonesData';
import { sound } from '../../utils/audio';

function OrbitingZoneNode({ zone, index, total, unlocked, onSelectZone }) {
  const angle = (index / total) * Math.PI * 2;
  const radius = 3.2;
  const x = Math.cos(angle) * radius;
  const z = Math.sin(angle) * radius;
  const y = Math.sin(index * 1.5) * 0.6;

  const meshRef = useRef();

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.4;
      meshRef.current.rotation.x += delta * 0.2;
    }
  });

  return (
    <group position={[x, y, z]}>
      <mesh
        ref={meshRef}
        scale={unlocked ? 0.38 : 0.26}
        onClick={(e) => {
          e.stopPropagation();
          sound.playClick();
          onSelectZone(zone.id);
        }}
      >
        <dodecahedronGeometry />
        <meshStandardMaterial
          color={unlocked ? zone.color : '#3F3F46'}
          emissive={unlocked ? zone.color : '#18181B'}
          emissiveIntensity={unlocked ? 0.9 : 0.1}
          roughness={0.2}
          metalness={0.7}
          wireframe={!unlocked}
        />
      </mesh>

      {/* HTML Annotation Label attached to 3D node */}
      <Html distanceFactor={8} position={[0, -0.6, 0]} center>
        <div
          onClick={() => {
            sound.playClick();
            onSelectZone(zone.id);
          }}
          style={{
            background: unlocked ? 'rgba(15, 15, 20, 0.85)' : 'rgba(10, 10, 12, 0.7)',
            backdropFilter: 'blur(8px)',
            border: `1px solid ${unlocked ? zone.color : 'rgba(255,255,255,0.1)'}`,
            borderRadius: '20px',
            padding: '3px 10px',
            color: unlocked ? '#FFFFFF' : '#71717A',
            fontSize: '11px',
            fontWeight: 600,
            whiteSpace: 'nowrap',
            cursor: 'pointer',
            boxShadow: unlocked ? `0 0 15px ${zone.bgGlow}` : 'none',
            userSelect: 'none'
          }}
        >
          {zone.number} • {zone.title} {unlocked ? '✓' : '🔒'}
        </div>
      </Html>
    </group>
  );
}

function ReactorCore({ onCoreClick }) {
  const coreRef = useRef();

  useFrame((state, delta) => {
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.3;
      coreRef.current.rotation.z += delta * 0.15;
    }
  });

  return (
    <group
      onClick={(e) => {
        e.stopPropagation();
        onCoreClick();
      }}
      style={{ cursor: 'pointer' }}
    >
      <Float speed={2.5} rotationIntensity={0.5} floatIntensity={0.6}>
        <mesh ref={coreRef} scale={1.2}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color="#4F8CFF"
            emissive="#8B5CF6"
            emissiveIntensity={0.7}
            roughness={0.1}
            metalness={0.9}
          />
        </mesh>
      </Float>

      {/* Halo Disk */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} scale={3.4}>
        <ringGeometry args={[0.95, 1, 64]} />
        <meshBasicMaterial color="#4F8CFF" transparent opacity={0.3} side={2} />
      </mesh>
    </group>
  );
}

export default function WorldCore3D({ unlockedZoneIds = ['zone-1'], onSelectZone, onSecretTrigger }) {
  return (
    <div style={{ width: '100%', height: '340px', position: 'relative' }}>
      <Canvas
        camera={{ position: [0, 2.5, 6.5], fov: 48 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.8} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#FFFFFF" />
        <pointLight position={[-10, -5, -5]} intensity={1.2} color="#8B5CF6" />

        <ReactorCore onCoreClick={onSecretTrigger} />

        {ZONES.map((zone, idx) => (
          <OrbitingZoneNode
            key={zone.id}
            zone={zone}
            index={idx}
            total={ZONES.length}
            unlocked={unlockedZoneIds.includes(zone.id)}
            onSelectZone={onSelectZone}
          />
        ))}
      </Canvas>
    </div>
  );
}
