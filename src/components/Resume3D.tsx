import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Text3D, Center, MeshDistortMaterial } from '@react-three/drei';
import { motion } from 'framer-motion';
import * as THREE from 'three';

function AnimatedSphere({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = Math.sin(clock.elapsedTime * 0.3) * 0.2;
      meshRef.current.rotation.y = clock.elapsedTime * 0.2;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh ref={meshRef} position={position}>
        <sphereGeometry args={[0.5, 32, 32]} />
        <MeshDistortMaterial
          color="#3b82f6"
          attach="material"
          distort={0.3}
          speed={2}
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>
    </Float>
  );
}

function ResumeCard3D() {
  const cardRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (cardRef.current) {
      cardRef.current.rotation.y = Math.sin(clock.elapsedTime * 0.5) * 0.1;
      cardRef.current.position.y = Math.sin(clock.elapsedTime * 0.8) * 0.1;
    }
  });

  return (
    <group>
      <mesh ref={cardRef} position={[0, 0, 0]}>
        <boxGeometry args={[3, 4, 0.1]} />
        <meshStandardMaterial
          color="#1e293b"
          roughness={0.1}
          metalness={0.9}
          transparent
          opacity={0.95}
        />
      </mesh>

      <Center position={[0, 1.5, 0.1]}>
        <Text3D
          font="/fonts/helvetiker_regular.typeface.json"
          size={0.3}
          height={0.05}
          curveSegments={12}
        >
          RESUME
          <meshStandardMaterial color="#3b82f6" metalness={0.8} roughness={0.2} />
        </Text3D>
      </Center>

      <AnimatedSphere position={[-2, 1, 0.5]} />
      <AnimatedSphere position={[2, -1, 0.5]} />
    </group>
  );
}

export function Resume3D() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="w-full h-[500px] rounded-xl overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(147, 51, 234, 0.1) 100%)',
        backdropFilter: 'blur(10px)'
      }}
    >
      <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#3b82f6" />
        <spotLight position={[0, 5, 5]} angle={0.3} penumbra={1} intensity={1} />

        <ResumeCard3D />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={Math.PI / 1.5}
        />
      </Canvas>
    </motion.div>
  );
}
