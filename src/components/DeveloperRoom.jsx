import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

function Desk() {
  return (
    <mesh position={[0, -1, 0]}>
      <boxGeometry args={[6, 0.3, 3]} />
      <meshStandardMaterial color="#8b5a2b" />
    </mesh>
  );
}

function Laptop() {
  return (
    <>
      {/* Laptop base */}
      <mesh position={[0, -0.8, 0]}>
        <boxGeometry args={[1.5, 0.1, 1]} />
        <meshStandardMaterial color="gray" />
      </mesh>

      {/* Laptop screen */}
      <mesh position={[0, -0.3, -0.45]} rotation={[0.8, 0, 0]}>
        <boxGeometry args={[1.5, 0.8, 0.05]} />
        <meshStandardMaterial color="black" />
      </mesh>
    </>
  );
}

function DeveloperRoom() {
  return (
    <section style={{ height: "500px", background: "#020617" }}>
      <Canvas camera={{ position: [3, 2, 5] }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} />

        <Desk />
        <Laptop />

        <OrbitControls />
      </Canvas>
    </section>
  );
}

export default DeveloperRoom;