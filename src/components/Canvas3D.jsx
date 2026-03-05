import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

function Box(){
  return(
    <mesh rotation={[10,10,0]}>
      <boxGeometry args={[2,2,2]} />
      <meshStandardMaterial color="blue"/>
    </mesh>
  )
}

export default function Canvas3D(){

  return(
    <Canvas style={{height:"300px", width:"300px"}}>
      <ambientLight/>
      <directionalLight position={[2,2,2]}/>
      <Box/>
      <OrbitControls/>
    </Canvas>
  )
}