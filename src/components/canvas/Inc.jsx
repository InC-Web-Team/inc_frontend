import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, OrbitControls, RoundedBox, useGLTF } from "@react-three/drei";
import { useInView, useReducedMotion } from "framer-motion";
import { MeshStandardMaterial } from "three";

const MODEL = "/inc4.gltf";
const HALF_TURN = Math.PI / 2;

const GLOW = new MeshStandardMaterial({ color: "#ffffff", emissive: "#fff1d6", emissiveIntensity: 1.1, roughness: 0.3 });

// The InC logo: I on light blue, N on blue, C on amber. Each face looks along +z before it is turned into place.
const FACES = [
  { letter: "I", color: "#4f97f2", rotation: [-HALF_TURN, 0, -HALF_TURN] },
  { letter: "I", color: "#4f97f2", rotation: [HALF_TURN, 0, 0] },
  { letter: "N", color: "#3f83e6", rotation: [0, -HALF_TURN, 0] },
  { letter: "N", color: "#3f83e6", rotation: [0, HALF_TURN, 0] },
  { letter: "C", color: "#ff9d1c", rotation: [0, 0, 0] },
  { letter: "C", color: "#ff9d1c", rotation: [0, Math.PI, 0] },
];

const Face = ({ letter, color, rotation }) => {
  const { nodes } = useGLTF(MODEL);
  const { geometry } = nodes[{ I: "Text006", N: "Text004", C: "Text002" }[letter]];
  return (
    <group rotation={rotation}>
      <RoundedBox args={[1.8, 1.8, 0.12]} radius={0.055} smoothness={6} position={[0, 0, 1]}>
        <meshPhysicalMaterial color={color} metalness={0.1} roughness={0.26} clearcoat={1} clearcoatRoughness={0.06} envMapIntensity={1.15} />
      </RoundedBox>
      {/* the letters are modelled lying down, slightly off centre */}
      <mesh geometry={geometry} material={GLOW} position={[0, -0.06, 1.13]} rotation-x={HALF_TURN} scale={[1.5, 1, 1.5]} />
    </group>
  );
};

const Cube = ({ still }) => {
  const cube = useRef();

  useFrame(({ clock }) => {
    const t = still ? 0 : clock.elapsedTime;
    // A slow swing about the logo's own angle, so that I, N and C stay in view
    cube.current.rotation.y = Math.sin(t * 0.45) * 0.36;
    cube.current.rotation.x = Math.sin(t * 0.32) * 0.05;
    cube.current.position.y = Math.sin(t * 0.8) * 0.06;
  });

  return (
    <group ref={cube}>
      <RoundedBox args={[2.04, 2.04, 2.04]} radius={0.13} smoothness={6}>
        <meshPhysicalMaterial color="#3f6fc4" metalness={0.9} roughness={0.3} clearcoat={1} clearcoatRoughness={0.1} envMapIntensity={2} />
      </RoundedBox>
      {FACES.map((face, i) => <Face key={i} {...face} />)}
    </group>
  );
};

export default function IncCanvas() {
  const wrapper = useRef(null);
  const inView = useInView(wrapper);
  const still = Boolean(useReducedMotion());

  return (
    <div ref={wrapper} className="h-full w-full">
      <Canvas
        dpr={[1, 2]}
        // nothing is drawn while the cube is off screen
        frameloop={inView && !still ? "always" : "demand"}
        camera={{ fov: 29, near: 0.1, far: 50, position: [-5.1, 4.3, 5.1] }}
        gl={{ antialias: true, alpha: true }}
        className="cursor-grab active:cursor-grabbing [&_canvas]:![touch-action:pan-y]"
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.25} />
          {/* Lights placed close to the faces, so that each one falls off across its surface */}
          <pointLight position={[-0.9, 3.1, -0.9]} intensity={8} color="#e4f0ff" />
          <pointLight position={[-3, 1.5, -0.4]} intensity={16} color="#8fc0ff" />
          <pointLight position={[1.1, 1.5, 3]} intensity={18} color="#ffd49a" />
          <pointLight position={[-3.4, -1.6, 3.4]} intensity={10} color="#3f86ff" />
          {/* A studio built in the scene, so the reflections need no download */}
          <Environment resolution={256} frames={1}>
            <Lightformer form="rect" intensity={2.2} position={[0, 5, 0]} rotation-x={HALF_TURN} scale={[7, 7, 1]} />
            <Lightformer form="rect" intensity={1.6} color="#a9d0ff" position={[-6, 1, 2]} rotation-y={HALF_TURN} scale={[5, 2.5, 1]} />
            <Lightformer form="rect" intensity={1.8} color="#ffc27a" position={[3, 0.5, 6]} rotation-y={Math.PI} scale={[3, 5, 1]} />
            <Lightformer form="ring" intensity={1.2} color="#ffffff" position={[-4, 3, 6]} scale={2.2} />
          </Environment>
          <Cube still={still} />
          <OrbitControls enableZoom={false} enablePan={false} minPolarAngle={0.7} maxPolarAngle={1.9} />
        </Suspense>
      </Canvas>
    </div>
  );
}

useGLTF.preload(MODEL);
