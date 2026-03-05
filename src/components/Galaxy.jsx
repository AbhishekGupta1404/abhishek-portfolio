import { Canvas } from "@react-three/fiber";
import { Stars } from "@react-three/drei";

function Galaxy() {
  return (
    <Canvas style={{ position: "fixed", top: 0, left: 0, zIndex: -1 }}>
      <Stars
        radius={100}
        depth={50}
        count={5000}
        factor={4}
        fade
        speed={1}
      />
    </Canvas>
  );
}

export default Galaxy;