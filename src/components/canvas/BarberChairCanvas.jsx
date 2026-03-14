import { useRef, useMemo, Suspense } from 'react';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import { Environment, useTexture, OrbitControls } from '@react-three/drei';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js';
import * as THREE from 'three';

function BarberChairModel() {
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

  const BASE_Y = -1.22;

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.position.y = BASE_Y + Math.sin(t * 0.8) * 0.06;
  });

  return (
    <group ref={groupRef} scale={0.0024} position={[0, BASE_Y, 0]}>
      <primitive object={scene} />
    </group>
  );
}

export default function BarberChairCanvas() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 45 }}
      style={{ background: 'transparent' }}
      gl={{ alpha: true, antialias: true }}
    >
      <ambientLight intensity={0.3} />
      <spotLight
        position={[0, 8, 4]}
        intensity={3}
        angle={0.4}
        penumbra={0.8}
        color="#ffd4a0"
        castShadow
      />
      <pointLight position={[-3, 2, 2]} intensity={0.8} color="#c8a96e" />
      <pointLight position={[3, 0, -2]} intensity={0.4} color="#ffffff" />
      <Environment preset="city" />
      <OrbitControls
        target={[0, 0, 0]}
        enablePan={false}
        enableZoom={false}
        minPolarAngle={Math.PI / 6}
        maxPolarAngle={Math.PI / 1.8}
      />
      <Suspense fallback={null}>
        <BarberChairModel />
      </Suspense>
    </Canvas>
  );
}
