import { useRef, useMemo, Suspense } from 'react';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import { Environment, useTexture, OrbitControls } from '@react-three/drei';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js';
import * as THREE from 'three';

function RimRing({ y, innerR, outerR, emissive, emissiveIntensity = 1 }) {
  return (
    <mesh position={[0, y, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <ringGeometry args={[innerR, outerR, 128]} />
      <meshStandardMaterial
        color={emissive}
        emissive={emissive}
        emissiveIntensity={emissiveIntensity}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

function Pedestal() {
  const darkMetal = { color: '#111111', metalness: 0.95, roughness: 0.15 };

  // T1: radius=1.7,  height=0.7  → top face y = +0.350
  // T2: radius=2.4,  height=0.22 → top face y = -0.470  (center -0.58)
  // T3: radius=3.1,  height=0.15 → top face y = -0.805  (center -0.88)

  return (
    <group position={[0, -1.8, 0]}>

      {/* ── Tier 1 ── */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[1.7, 1.7, 0.7, 128]} />
        <meshStandardMaterial {...darkMetal} />
      </mesh>
      {/* bright rim on tier 1 top face */}
      <RimRing y={0.351} innerR={1.62} outerR={1.70} emissive="#ffffff" emissiveIntensity={6} />

      {/* ── Tier 2 ── */}
      <mesh position={[0, -0.58, 0]}>
        <cylinderGeometry args={[2.4, 2.4, 0.22, 128]} />
        <meshStandardMaterial {...darkMetal} />
      </mesh>
      {/* subtle rim on tier 2 top face */}
      <RimRing y={-0.469} innerR={2.32} outerR={2.40} emissive="#888888" emissiveIntensity={1.2} />

      {/* ── Tier 3 ── */}
      <mesh position={[0, -0.88, 0]}>
        <cylinderGeometry args={[3.1, 3.25, 0.15, 128]} />
        <meshStandardMaterial {...darkMetal} />
      </mesh>
      {/* subtle rim on tier 3 top face */}
      <RimRing y={-0.804} innerR={3.02} outerR={3.10} emissive="#666666" emissiveIntensity={0.9} />

    </group>
  );
}

function ChairModel({ scrollRef, sectionRef }) {
  const groupRef = useRef();
  const obj = useLoader(OBJLoader, '/models/barber-chair/BarberChair_low.obj');

  const metalTextures = useTexture({
    map: '/models/barber-chair/textures/Metal_albedo.jpeg',
    normalMap: '/models/barber-chair/textures/Metal_normal.png',
    roughnessMap: '/models/barber-chair/textures/Metal_roughness.jpeg',
    metalnessMap: '/models/barber-chair/textures/Metal_metallic.jpeg',
    aoMap: '/models/barber-chair/textures/Metal_AO.jpeg',
  });

  const leatherTextures = useTexture({
    map: '/models/barber-chair/textures/Leather_albedo.jpeg',
    normalMap: '/models/barber-chair/textures/Leather_normal.png',
    roughnessMap: '/models/barber-chair/textures/Leather_roughness.jpeg',
    metalnessMap: '/models/barber-chair/textures/Leather_metallic.jpeg',
    aoMap: '/models/barber-chair/textures/Leather_AO.jpeg',
  });

  const plasticTextures = useTexture({
    map: '/models/barber-chair/textures/Plastic_albedo.jpeg',
    normalMap: '/models/barber-chair/textures/Plastic_normal.png',
    roughnessMap: '/models/barber-chair/textures/Plastic_roughness.jpeg',
    metalnessMap: '/models/barber-chair/textures/Plastic_metallic.jpeg',
    aoMap: '/models/barber-chair/textures/Plastic_AO.jpeg',
  });

  const scene = useMemo(() => {
    const metalMat = new THREE.MeshStandardMaterial({ ...metalTextures });
    const leatherMat = new THREE.MeshStandardMaterial({ ...leatherTextures });
    const plasticMat = new THREE.MeshStandardMaterial({ ...plasticTextures });
    const clone = obj.clone(true);
    clone.traverse((child) => {
      if (child.isMesh) {
        const name = child.material?.name;
        if (name === 'Metal') child.material = metalMat;
        else if (name === 'Leather') child.material = leatherMat;
        else if (name === 'Plastic') child.material = plasticMat;
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
    return clone;
  }, [obj, metalTextures, leatherTextures, plasticTextures]);

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.position.y = -1.1 + Math.sin(state.clock.elapsedTime * 0.8) * 0.04;
  });

  return (
    <group ref={groupRef} scale={0.002} position={[0, -1.1, 0]}>
      <primitive object={scene} />
    </group>
  );
}

export default function ServicesCanvas({ sectionRef }) {
  return (
    <Canvas
      camera={{ position: [0, 0.3, 5.5], fov: 45 }}
      style={{ background: 'transparent' }}
      gl={{ alpha: true, antialias: true }}
    >
      <OrbitControls
        autoRotate
        autoRotateSpeed={-2.5}
        enablePan={false}
        enableZoom={false}
        minPolarAngle={1.517}
        maxPolarAngle={1.517}
      />
      <ambientLight intensity={0.25} />
      <spotLight position={[0, 8, 4]} intensity={3} angle={0.4} penumbra={0.8} color="#ffd4a0" castShadow />
      <pointLight position={[-3, 2, 2]} intensity={0.8} color="#c8a96e" />
      <pointLight position={[3, 0, -2]} intensity={0.4} color="#ffffff" />
      <Environment preset="city" />
      <Pedestal />
      <Suspense fallback={null}>
        <ChairModel sectionRef={sectionRef} />
      </Suspense>
    </Canvas>
  );
}
