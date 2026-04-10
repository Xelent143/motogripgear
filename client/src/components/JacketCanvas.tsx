import { Suspense, useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, PresentationControls, ContactShadows, Center } from '@react-three/drei';
import * as THREE from 'three';

interface JacketCanvasProps {
  selectedColor: string;
  selectedMaterial: string;
}

// Placeholder jacket model (geometric representation)
function JacketModel({ selectedColor, selectedMaterial }: JacketCanvasProps) {
  const groupRef = useRef<THREE.Group>(null);

  // Color mapping
  const colorMap: Record<string, string> = {
    'Black': '#1a1a1a',
    'Dark Brown': '#4a3728',
    'Cognac': '#8b6f47',
    'Deep Burgundy': '#5c2e3a',
    'Tan': '#c9a765',
    'Oxblood Red': '#8b3a3a',
    'Navy': '#1a2a3a',
  };

  const jacketColor = colorMap[selectedColor] || '#1a1a1a';

  // Material properties based on selection
  const materialProps = useMemo(() => {
    switch (selectedMaterial) {
      case 'suede':
        return { roughness: 0.8, metalness: 0.0, map: null };
      case 'nubuck':
        return { roughness: 0.7, metalness: 0.0, map: null };
      case 'top-grain':
        return { roughness: 0.3, metalness: 0.1, map: null };
      case 'full-grain':
      default:
        return { roughness: 0.4, metalness: 0.15, map: null };
    }
  }, [selectedMaterial]);

  return (
    <group ref={groupRef}>
      {/* Main jacket torso (cylinder) */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.8, 0.7, 2.2, 32]} />
        <meshStandardMaterial
          color={jacketColor}
          roughness={materialProps.roughness}
          metalness={materialProps.metalness}
        />
      </mesh>

      {/* Left sleeve */}
      <mesh position={[-1.2, 0.8, 0]} rotation={[0, 0, 0.3]}>
        <cylinderGeometry args={[0.35, 0.3, 2.0, 16]} />
        <meshStandardMaterial
          color={jacketColor}
          roughness={materialProps.roughness}
          metalness={materialProps.metalness}
        />
      </mesh>

      {/* Right sleeve */}
      <mesh position={[1.2, 0.8, 0]} rotation={[0, 0, -0.3]}>
        <cylinderGeometry args={[0.35, 0.3, 2.0, 16]} />
        <meshStandardMaterial
          color={jacketColor}
          roughness={materialProps.roughness}
          metalness={materialProps.metalness}
        />
      </mesh>

      {/* Collar */}
      <mesh position={[0, 1.15, -0.3]} scale={[1.0, 0.4, 0.6]}>
        <boxGeometry args={[1.6, 0.8, 0.2]} />
        <meshStandardMaterial
          color={jacketColor}
          roughness={materialProps.roughness}
          metalness={materialProps.metalness}
        />
      </mesh>

      {/* Front zipper detail */}
      <mesh position={[0, 0.5, 0.82]}>
        <boxGeometry args={[0.15, 1.5, 0.05]} />
        <meshStandardMaterial color="#c0c0c0" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Left pocket */}
      <mesh position={[-0.4, -0.2, 0.81]}>
        <boxGeometry args={[0.25, 0.35, 0.02]} />
        <meshStandardMaterial color={jacketColor} roughness={0.5} metalness={0} />
      </mesh>

      {/* Right pocket */}
      <mesh position={[0.4, -0.2, 0.81]}>
        <boxGeometry args={[0.25, 0.35, 0.02]} />
        <meshStandardMaterial color={jacketColor} roughness={0.5} metalness={0} />
      </mesh>

      {/* Shoulder pad detail left */}
      <mesh position={[-0.9, 1.0, 0]}>
        <boxGeometry args={[0.4, 0.3, 0.8]} />
        <meshStandardMaterial
          color={jacketColor}
          roughness={materialProps.roughness}
          metalness={materialProps.metalness}
        />
      </mesh>

      {/* Shoulder pad detail right */}
      <mesh position={[0.9, 1.0, 0]}>
        <boxGeometry args={[0.4, 0.3, 0.8]} />
        <meshStandardMaterial
          color={jacketColor}
          roughness={materialProps.roughness}
          metalness={materialProps.metalness}
        />
      </mesh>
    </group>
  );
}

// Loading fallback
function LoadingFallback() {
  return (
    <mesh>
      <boxGeometry args={[2, 2, 2]} />
      <meshStandardMaterial color="#444444" />
    </mesh>
  );
}

// Main canvas component
function JacketCanvasScene({ selectedColor, selectedMaterial }: JacketCanvasProps) {
  return (
    <>
      <Canvas camera={{ position: [2.5, 1.5, 2.5], fov: 50 }}>
        {/* Lighting */}
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={0.8} />
        <directionalLight position={[-5, 3, -5]} intensity={0.4} />

        {/* Environment */}
        <Environment preset="studio" />

        {/* Model */}
        <Suspense fallback={<LoadingFallback />}>
          <Center>
            <JacketModel selectedColor={selectedColor} selectedMaterial={selectedMaterial} />
          </Center>
        </Suspense>

        {/* Interactive controls */}
        <OrbitControls
          autoRotate={false}
          autoRotateSpeed={4}
          enableZoom={true}
          enablePan={true}
          minPolarAngle={Math.PI * 0.3}
          maxPolarAngle={Math.PI * 0.8}
          minDistance={2}
          maxDistance={8}
        />

        {/* Shadows */}
        <ContactShadows position={[0, -1.2, 0]} opacity={0.5} scale={5} blur={2.5} far={4} />
      </Canvas>

      {/* Reset view button */}
      <button
        onClick={() => window.location.reload()}
        style={{
          position: 'absolute',
          top: '16px',
          left: '16px',
          width: '44px',
          height: '44px',
          borderRadius: '50%',
          background: 'rgba(45, 27, 31, 0.8)',
          border: 'none',
          color: '#fff',
          fontSize: '18px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 10,
          transition: 'opacity 200ms ease-out',
        }}
        onMouseEnter={e => (e.currentTarget.style.opacity = '1')}
        onMouseLeave={e => (e.currentTarget.style.opacity = '0.8')}
        title="Reset View"
      >
        ↻
      </button>
    </>
  );
}

export default function JacketCanvas({ selectedColor, selectedMaterial }: JacketCanvasProps) {
  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      <JacketCanvasScene selectedColor={selectedColor} selectedMaterial={selectedMaterial} />
    </div>
  );
}
