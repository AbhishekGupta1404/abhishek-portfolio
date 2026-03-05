import { motion } from "framer-motion";

function Projects(){

const projects = [
{title:"Dental Clone Website"},
{title:"PG Finder Website"},
{title:"Data Analytics Dashboard"}
]

return(

<section style={{
background:"#111827",
color:"white",
padding:"80px"
}}>

<h2 style={{marginBottom:"40px"}}>
Projects
</h2>

<div style={{
display:"flex",
gap:"20px"
}}>

{projects.map((p,index)=>(

<motion.div
key={index}
initial={{opacity:0, y:50}}
whileInView={{opacity:1, y:0}}
transition={{duration:0.6}}
style={{
background:"#020617",
padding:"20px",
borderRadius:"10px"
}}
>

<h3>{p.title}</h3>

</motion.div>

))}

</div>

</section>

)

}

export default Projects