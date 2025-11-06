import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Text, OrbitControls } from '@react-three/drei';
import { motion } from 'framer-motion';
import * as THREE from 'three';
import { Skill } from '../types/resume';

interface SkillNodeProps {
  skill: Skill;
  position: [number, number, number];
  index: number;
}

function SkillNode({ skill, position, index }: SkillNodeProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const textRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = clock.elapsedTime * 0.5 + index;
      meshRef.current.position.y = position[1] + Math.sin(clock.elapsedTime + index) * 0.2;
    }
    if (textRef.current) {
      textRef.current.rotation.y = clock.elapsedTime * 0.5 + index;
    }
  });

  const size = 0.2 + (skill.proficiency / 100) * 0.4;
  const color = skill.proficiency >= 80 ? '#22c55e' : skill.proficiency >= 60 ? '#3b82f6' : '#f59e0b';

  return (
    <group>
      <mesh ref={meshRef} position={position}>
        <sphereGeometry args={[size, 32, 32]} />
        <meshStandardMaterial
          color={color}
          roughness={0.2}
          metalness={0.8}
          emissive={color}
          emissiveIntensity={0.3}
        />
      </mesh>
      <Text
        ref={textRef}
        position={[position[0], position[1] - 0.6, position[2]]}
        fontSize={0.15}
        color="white"
        anchorX="center"
        anchorY="middle"
      >
        {skill.name}
      </Text>
      <Text
        position={[position[0], position[1] - 0.8, position[2]]}
        fontSize={0.12}
        color="#94a3b8"
        anchorX="center"
        anchorY="middle"
      >
        {skill.proficiency}%
      </Text>
    </group>
  );
}

interface SkillVisualization3DProps {
  skills: Skill[];
}

export function SkillVisualization3D({ skills }: SkillVisualization3DProps) {
  const topSkills = skills
    .filter(s => s.category === 'technical')
    .sort((a, b) => b.proficiency - a.proficiency)
    .slice(0, 8);

  const positions: [number, number, number][] = [
    [0, 0, 0],
    [2, 1, -1],
    [-2, 1, -1],
    [2, -1, 1],
    [-2, -1, 1],
    [0, 2, 0],
    [1.5, -2, -0.5],
    [-1.5, -2, -0.5]
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full h-[400px] rounded-xl overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, rgba(30, 41, 59, 0.9) 0%, rgba(15, 23, 42, 0.9) 100%)',
        backdropFilter: 'blur(10px)'
      }}
    >
      <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
        <ambientLight intensity={0.6} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#3b82f6" />

        {topSkills.map((skill, index) => (
          <SkillNode
            key={skill.id}
            skill={skill}
            position={positions[index]}
            index={index}
          />
        ))}

        <OrbitControls
          enableZoom={false}
          autoRotate
          autoRotateSpeed={0.5}
          enablePan={false}
        />
      </Canvas>
    </motion.div>
  );
}
