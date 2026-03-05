import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";

function Planet({ color, position }) {

const mesh = useRef();

useFrame(() => {
mesh.current.rotation.y += 0.01;
});

return (
<mesh ref={mesh} position={position}>
<sphereGeometry args={[1, 32, 32]} />
<meshStandardMaterial color={color} />
</mesh>
);

}

function TechPlanets(){

return(

<section style={{height:"400px"}}>

<Canvas>

<ambientLight intensity={0.5}/>
<pointLight position={[10,10,10]}/>

<Planet color="cyan" position={[-3,0,0]}/>
<Planet color="orange" position={[3,0,0]}/>
<Planet color="purple" position={[0,0,-3]}/>

</Canvas>

</section>

)

}

export default TechPlanets