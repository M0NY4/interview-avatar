import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows, Html } from '@react-three/drei';
import { Avatar } from './Avatar';

function Loader() {
  return <Html center>Loading Avatar...</Html>;
}

export function AvatarScene({ animation, onAnimationEnd }) {
  return (
    <Canvas camera={{ position: [0, 1.5, 4], fov: 45 }} shadows>
      <ambientLight intensity={0.6} />
      <spotLight position={[5, 10, 5]} angle={0.25} penumbra={1} intensity={1} castShadow />
      <pointLight position={[-5, -5, -5]} intensity={0.5} />

      <Suspense fallback={<Loader />}>
        <Avatar animation={animation} onAnimationEnd={onAnimationEnd} />
        <Environment preset="city" />
        <ContactShadows position={[0, -1, 0]} opacity={0.4} scale={10} blur={2.5} far={4} />
      </Suspense>

      {/* Locked interaction mostly, but allow slight movement for 3D feel */}
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        minPolarAngle={Math.PI / 2.2}
        maxPolarAngle={Math.PI / 1.8}
        minAzimuthAngle={-Math.PI / 4}
        maxAzimuthAngle={Math.PI / 4}
      />
    </Canvas>
  );
}
