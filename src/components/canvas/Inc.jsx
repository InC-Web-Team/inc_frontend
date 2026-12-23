import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Edges, Environment, Lightformer, OrbitControls, PerformanceMonitor, useGLTF } from "@react-three/drei";
import { useInView, useReducedMotion } from "framer-motion";
import { BoxGeometry, MeshPhysicalMaterial, MeshStandardMaterial } from "three";

const MODEL = "/inc4.gltf";
const box = new BoxGeometry(2, 2, 2);

// The original InC cube in the colours of the logo, with solid white letters that cast their own shadows
const Cube = ({ still, onDrawn }) => {
  const { scene } = useGLTF(MODEL);
  const float = useRef();
  const drawn = useRef(false);

  const cube = useMemo(() => {
    const copy = scene.clone(true);
    copy.traverse((part) => {
      if (!part.isMesh) return;
      part.castShadow = true;
      part.receiveShadow = true;
      if (part.name.startsWith("Text")) {
        part.scale.multiply({ x: 1.45, y: 1, z: 1.45 }); // as large on the face as in the logo
        part.material = new MeshStandardMaterial({ color: "#fffdf8", emissive: "#fffdf8", emissiveIntensity: 0.14, side: part.material.side, roughness: 0.4 });
      } else {
        part.material = new MeshPhysicalMaterial({
          color: part.material.color,
          side: part.material.side,
          roughness: 0.42,
          clearcoat: 0.6,
          clearcoatRoughness: 0.22,
        });
      }
    });
    return copy;
  }, [scene]);

  // the cube's own tilt inside the model, so that the lit edges sit exactly on it
  const tilt = useMemo(() => scene.getObjectByName("Cube001").quaternion.clone(), [scene]);

  useFrame(({ clock }) => {
    if (!still) float.current.position.y = 0.1 + Math.sin(clock.elapsedTime * 1.1) * 0.07;
    if (!drawn.current) {
      drawn.current = true;
      requestAnimationFrame(onDrawn);
    }
  });

  return (
    <group ref={float} scale={1.5} position={[0, 0.1, 0]} rotation={[Math.PI / 4, 1, 0.4]}>
      <primitive object={cube} />
      <mesh geometry={box} quaternion={tilt}>
        <meshBasicMaterial visible={false} />
        <Edges threshold={15} color="#e4f0ff" lineWidth={1.6} transparent opacity={0.6} />
      </mesh>
    </group>
  );
};

// The lights turn with the viewer, so whichever faces are in view are well lit
const Lights = () => {
  const rig = useRef();
  useFrame(({ camera }) => { rig.current.rotation.y = Math.atan2(camera.position.x, camera.position.z); });

  return (
    <group ref={rig}>
      <hemisphereLight intensity={1.25} color="#ffffff" groundColor="#f1ede6" />
      <directionalLight
        position={[-3.5, 5, 6]}
        intensity={0.8}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0004}
        shadow-normalBias={0.02}
        shadow-radius={5}
        shadow-camera-left={-4}
        shadow-camera-right={4}
        shadow-camera-top={4}
        shadow-camera-bottom={-4}
      />
      <directionalLight position={[4, -2, 7]} intensity={1.85} color="#fff6ea" />
      {/* close to the cube, so each face fades from light to deep colour */}
      <pointLight position={[-1.6, 3.4, 3.2]} intensity={12} color="#ffe6dc" />
    </group>
  );
};

// A phone can take the graphics away from a page, for example while it is in the background
const GraphicsWatch = ({ onLost }) => {
  const canvas = useThree((state) => state.gl.domElement);
  useEffect(() => {
    canvas.addEventListener("webglcontextlost", onLost);
    return () => canvas.removeEventListener("webglcontextlost", onLost);
  }, [canvas, onLost]);
  return null;
};

export default function IncCanvas({ onDrawn, onLost }) {
  const wrapper = useRef(null);
  const inView = useInView(wrapper, { margin: "300px" }); // begins a little early, so the cube is there when it scrolls in
  const still = Boolean(useReducedMotion());
  const [sharpness, setSharpness] = useState(2);

  return (
    <div ref={wrapper} className="h-full w-full">
      <Canvas
        shadows
        flat
        dpr={[1, sharpness]}
        // nothing is drawn while the cube is far off screen
        frameloop={inView && !still ? "always" : "demand"}
        camera={{ fov: 45, near: 0.1, far: 200, position: START }}
        className="cursor-grab active:cursor-grabbing [&_canvas]:![touch-action:pan-y]"
      >
        {/* slower devices draw fewer pixels, so the motion stays smooth */}
        <PerformanceMonitor onDecline={() => setSharpness(1)} />
        <GraphicsWatch onLost={onLost} />
        <Suspense fallback={null}>
          <Lights />
          {/* A studio built in the scene, so the reflections need no download */}
          <Environment resolution={256} frames={1}>
            <Lightformer form="rect" intensity={0.35} position={[0, 6, 0]} rotation-x={Math.PI / 2} scale={[8, 3, 1]} />
            <Lightformer form="rect" intensity={1} color="#a9d0ff" position={[-7, 1, 2]} rotation-y={Math.PI / 2} scale={[6, 3, 1]} />
            <Lightformer form="rect" intensity={1.2} color="#ffd9a8" position={[4, 0, 7]} rotation-y={Math.PI} scale={[2, 6, 1]} />
          </Environment>
          <Cube still={still} onDrawn={onDrawn} />
          <OrbitControls autoRotate={!still} autoRotateSpeed={2} enableZoom={false} enablePan={false} minPolarAngle={Math.PI / 2} maxPolarAngle={Math.PI / 2} />
        </Suspense>
      </Canvas>
    </div>
  );
}

// Opens on the side where I, n and C are all in view, as in the logo
const START = [-6.75, 0, 3.9];

useGLTF.preload(MODEL);
