import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useTheme } from "../../hooks/ThemeContext";

function GlobeNode({ position, color, label }) {
  const meshRef = useRef();

  useFrame((state) => {
    if (!meshRef.current) return;
    // Pulsing effect
    const scale = 1 + Math.sin(state.clock.getElapsedTime() * 4) * 0.15;
    meshRef.current.scale.set(scale, scale, scale);
  });

  return (
    <mesh ref={meshRef} position={position}>
      <sphereGeometry args={[0.08, 16, 16]} />
      <meshBasicMaterial color={color} toneMapped={false} />
    </mesh>
  );
}

function Earth({ nodesColor, wireframeColor }) {
  const groupRef = useRef();

  useFrame((state) => {
    if (!groupRef.current) return;
    // Auto rotation
    groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.05;
  });

  // Calculate random/distributed node positions on the globe surface
  const nodePositions = useMemo(() => {
    const list = [];
    const count = 5;
    const r = 2; // Radius of sphere
    for (let i = 0; i < count; i++) {
      const theta = (i * (Math.PI * 2)) / count + Math.random() * 0.5;
      const phi = Math.acos((Math.random() * 2) - 1);
      
      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);
      list.push([x, y, z]);
    }
    return list;
  }, []);

  return (
    <group ref={groupRef}>
      {/* Outer grid sphere */}
      <mesh>
        <sphereGeometry args={[2, 32, 32]} />
        <meshBasicMaterial
          color={wireframeColor}
          wireframe
          transparent
          opacity={0.25}
        />
      </mesh>
      {/* Inner translucent core */}
      <mesh>
        <sphereGeometry args={[1.96, 32, 32]} />
        <meshBasicMaterial
          color={wireframeColor}
          transparent
          opacity={0.06}
        />
      </mesh>
      {/* Active location nodes */}
      {nodePositions.map((pos, idx) => (
        <GlobeNode
          key={idx}
          position={pos}
          color={nodesColor}
        />
      ))}
    </group>
  );
}

export default function InteractiveGlobe3D() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const wireframeColor = isDark ? "#60a5fa" : "#3b82f6";
  const nodesColor = isDark ? "#38bdf8" : "#2563eb";

  return (
    <div className="w-full h-80 relative overflow-hidden bg-slate-100/50 dark:bg-slate-900/20 border border-slate-200/50 dark:border-slate-800/80 rounded-2xl">
      <div className="absolute top-4 left-4 z-10">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Device Location Hub (Interactive 3D)
        </p>
      </div>
      <Canvas camera={{ position: [0, 0, 4.5], fov: 60 }}>
        <ambientLight intensity={0.5} />
        <Earth nodesColor={nodesColor} wireframeColor={wireframeColor} />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate={false}
          minPolarAngle={Math.PI / 3}
          maxPolarAngle={Math.PI / 1.5}
        />
      </Canvas>
    </div>
  );
}
