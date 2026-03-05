import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

function Laptop(){

return(

<mesh rotation={[0.2,0.5,0]}>
<boxGeometry args={[3,0.3,2]}/>
<meshStandardMaterial color="gray"/>
</mesh>

)

}

function DeveloperScene(){

return(

<section style={{height:"400px"}}>

<Canvas>

<ambientLight intensity={0.5}/>
<directionalLight position={[2,2,2]}/>

<Laptop/>

<OrbitControls/>

</Canvas>

</section>

)

}

export default DeveloperScene