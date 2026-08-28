import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useTheme } from "../../hooks/ThemeContext";

function ParticleRing({ isDark }) {
  const points = useRef();

  // Create points in a spherical structure
  const [positions] = useMemo(() => {
    const count = 1500;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 2.5 + Math.random() * 4.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
    }
    return [pos];
  }, []);

  useFrame((state) => {
    if (!points.current) return;
    
    // Slow drift rotation
    points.current.rotation.x = state.clock.getElapsedTime() * 0.03;
    points.current.rotation.y = state.clock.getElapsedTime() * 0.04;

    // Subtle pointer movement tracking
    const targetX = state.pointer.x * 0.4;
    const targetY = state.pointer.y * 0.4;
    points.current.rotation.x += (targetY - points.current.rotation.x) * 0.05;
    points.current.rotation.y += (targetX - points.current.rotation.y) * 0.05;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.032}
        color={isDark ? "#3b82f6" : "#2563eb"}
        sizeAttenuation={true}
        depthWrite={false}
        transparent
        opacity={isDark ? 0.55 : 0.65}
      />
    </points>
  );
}

export default function AnimatedBackground3D() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div className="absolute inset-0 -z-10 h-full w-full overflow-hidden">
      <Canvas camera={{ position: [0, 0, 5], fov: 65 }}>
        <color attach="background" args={[isDark ? "#0b0f19" : "#f8fafc"]} />
        <ambientLight intensity={isDark ? 0.4 : 0.8} />
        <directionalLight position={[2, 2, 5]} intensity={0.5} />
        <ParticleRing isDark={isDark} />
      </Canvas>
    </div>
  );
}
