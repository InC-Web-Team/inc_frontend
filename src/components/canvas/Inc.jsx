import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Edges, Environment, Lightformer, OrbitControls, useGLTF } from "@react-three/drei";
import { useInView, useReducedMotion } from "framer-motion";
import { BoxGeometry, MeshStandardMaterial } from "three";

const MODEL = "/inc4.gltf";
const box = new BoxGeometry(2, 2, 2);

// The original InC cube, with satin faces and solid white letters that cast their own shadows
const Cube = () => {
  const { scene } = useGLTF(MODEL);

  const cube = useMemo(() => {
    const copy = scene.clone(true);
    copy.traverse((part) => {
      if (!part.isMesh) return;
      part.castShadow = true;
      part.receiveShadow = true;
      if (part.name.startsWith("Text")) {
        part.material = new MeshStandardMaterial({ color: "#fbf8f1", emissive: "#fbf8f1", emissiveIntensity: 0.16, side: part.material.side, roughness: 0.45 });
      } else {
        part.material = new MeshStandardMaterial({
          color: part.material.color,
          side: part.material.side,
          metalness: 0.2,
          roughness: 0.5,
        });
      }
    });
    return copy;
  }, [scene]);

  // the cube's own tilt inside the model, so that the lit edges sit exactly on it
  const tilt = useMemo(() => scene.getObjectByName("Cube001").quaternion.clone(), [scene]);

  return (
    <group scale={1.5} position={[0, 0.1, 0]} rotation={[Math.PI / 4, 1, 0.4]}>
      <primitive object={cube} />
      <mesh geometry={box} quaternion={tilt}>
        <meshBasicMaterial visible={false} />
        <Edges threshold={15} color="#a9d2ff" lineWidth={1.4} transparent opacity={0.55} />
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
      <hemisphereLight intensity={1.7} color="#ffffff" groundColor="#a9b4cc" />
      <directionalLight
        position={[-3.5, 5, 6]}
        intensity={1.5}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0004}
        shadow-normalBias={0.02}
        shadow-radius={5}
        shadow-camera-left={-4}
        shadow-camera-right={4}
        shadow-camera-top={4}
        shadow-camera-bottom={-4}
      />
      <directionalLight position={[3, -4, 7]} intensity={1.1} color="#ffeedb" />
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
        shadows
        flat
        dpr={[1, 2]}
        // nothing is drawn while the cube is off screen
        frameloop={inView && !still ? "always" : "demand"}
        camera={{ fov: 45, near: 0.1, far: 200, position: [-4, 3, 6] }}
        className="cursor-grab active:cursor-grabbing [&_canvas]:![touch-action:pan-y]"
      >
        <Suspense fallback={null}>
          <Lights />
          {/* A studio built in the scene, so the reflections need no download */}
          <Environment resolution={256} frames={1}>
            <Lightformer form="rect" intensity={0.55} position={[0, 6, 0]} rotation-x={Math.PI / 2} scale={[8, 8, 1]} />
            <Lightformer form="rect" intensity={0.6} color="#a9d0ff" position={[-7, 1, 2]} rotation-y={Math.PI / 2} scale={[6, 3, 1]} />
            <Lightformer form="rect" intensity={0.8} color="#ffd9a8" position={[4, 0, 7]} rotation-y={Math.PI} scale={[4, 6, 1]} />
          </Environment>
          <Cube />
          <OrbitControls autoRotate={!still} autoRotateSpeed={2} enableZoom={false} enablePan={false} minPolarAngle={Math.PI / 2} maxPolarAngle={Math.PI / 2} />
        </Suspense>
      </Canvas>
    </div>
  );
}

useGLTF.preload(MODEL);
